# README: патч «editfix» — настоящее редактирование веб-радио в Volumio

**Дата:** 2026-12-04
**Область действия:** системный файл ядра Volumio `/volumio/app/playlistManager.js`
**Совместимость:** проверено на текущей установленной версии Volumio (Raspberry Pi).
При обновлении Volumio патч перезаписывается — см. раздел «После обновления Volumio».

---

## 1. Что чинит патч

Штатное «Редактировать» в «Мои веб-радио» работает некорректно: функция
`PlaylistManager.prototype.addToMyWebRadio` ищет существующую запись **только
по имени** станции.

Следствия:

- сменил станции **имя** → ядро не находит совпадение по имени и добавляет
  запись заново → станция дублируется, старая остаётся висеть;
- сменил **URL** при прежнем имени → работает корректно (адрес обновляется).

После патча: если по имени совпадения нет, но совпадение есть **по URI** —
запись обновляется на месте (новое имя), дубль не создаётся.

Матрица поведения «Редактировать» после патча:

| Что меняешь  | Результат                                            |
|--------------|------------------------------------------------------|
| только URL   | URL обновляется (работало и до патча)                |
| только имя   | имя обновляется на месте — починено этим патчем      |
| имя + URL    | обновится имя, URL останется старым (ограничение п.8)|

Патч идемпотентный: повторный запуск ничего не меняет. Если якорь для замены
не найден ровно один раз (другая версия Volumio) — патч отказывается работать
и не трогает файл.

## 2. Перед установкой

1. Убедись, что файл `/data/patch_editfix.py` существует (см. раздел 3).
   Код патча — в приложении А этого README.
2. Патч работает и без остановки сервиса; перезапуск делается после установки.

## 3. Установка

```bash
# 3.1. Разблокировать запись в системный раздел
sudo mount -o remount,rw /

# 3.2. Сохранить патч в /data (этот раздел переживает обновления Volumio)
sudo nano /data/patch_editfix.py     # вставить код из приложения А

# 3.3. Применить
sudo python3 /data/patch_editfix.py
# Ожидаемый вывод: OK: патч применён. Бэкап: /volumio/app/playlistManager.js.pre-editfix

# 3.4. Перезапуск Volumio
sudo systemctl restart volumio
```

Если на шаге 3.3 выведено «ОТКАЗ: якорь найден N раз(а)» — файл не тронут.
Это значит, что версия Volumio другая: не форсировать, прислать вывод
`grep -n "alreadyExists" /volumio/app/playlistManager.js` для разбора.

## 4. Проверка после установки

1. В UI: «Мои веб-радио» → выбрать станцию → «Редактировать» → сменить
   только имя → «Сохранить».
2. Проверить, что дубля нет:

```bash
grep -c '"service"' /data/favourites/my-web-radio
```

Число записей должно остаться прежним (не увеличиться на 1).
Тост в UI по-прежнему говорит «added» — это косметика ядра, текст тоста
патчем не меняется.

3. В логе при операции видна строка вида
   `info: {"name":"<новое имя>","uri":"<тот же uri>"}` — это подтверждение
   сценария «имя + старый uri», который патч обрабатывает.

## 5. Чистка уже накопившихся дублей

Если до патча дубли успели накопиться (проверка: два и более блоков с одним
`"uri"` в `/data/favourites/my-web-radio`), почистить:

```bash
sudo mount -o remount,rw /
cp /data/favourites/my-web-radio /data/favourites/my-web-radio.pre-dedup
python3 - <<'PY'
import json
p = '/data/favourites/my-web-radio'
items = json.load(open(p))
seen, out = set(), []
for e in items:
    if e.get('uri') in seen:
        continue
    seen.add(e.get('uri'))
    out.append(e)
json.dump(out, open(p, 'w'), ensure_ascii=False, indent=2)
print('осталось записей:', len(out))
PY
sudo systemctl restart volumio
```

Выживает первая по порядку запись; имя при желании правится через штатное
«Редактировать» (после патча — без риска нового дубля).

## 6. Откат

```bash
sudo mount -o remount,rw /
sudo cp /volumio/app/playlistManager.js.pre-editfix /volumio/app/playlistManager.js
sudo systemctl restart volumio
```

## 7. После обновления Volumio

Обновление системы перезаписывает `/volumio/app/playlistManager.js` — патч
слетает. Восстановление одной командой (файл патча лежит в `/data` и обновления
не переживает только системный файл, не сам патч):

```bash
sudo python3 /data/patch_editfix.py
```

Маркер в коде отсечёт повторное применение, если патч уже стоит.

## 8. Известные ограничения

- При одновременной смене **имени и URL** обновится имя, URL останется старым.
  Для смены адреса потока: менять только URL при прежнем имени, либо удалить
  станцию и добавить заново.
- После смены URL у станции меняется её ключ-хэш в плагине radio-for-me:
  категорию и логотип нужно назначить заново в настройках плагина
  (планируется автоочистка осиротевших привязок в следующей версии плагина).
- Патч не трогает тексты тостов и UI — только логику дедупликации.

## Приложение А. Код патча patch_editfix.py

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""patch_editfix.py — правка системного /volumio/app/playlistManager.js

Баг: addToMyWebRadio ищет совпадение только по имени, поэтому «Редактировать
веб-радио» при смене имени создаёт новую станцию вместо обновления.
Правка: если по имени не нашли — ищем по uri и обновляем имя существующей
записи (заодно поле title). Дублей по uri больше не будет.

Запуск: sudo python3 patch_editfix.py
Если якорь не найден ровно один раз — файл НЕ перезаписывается.
Повторный запуск после применения — «делать нечего».
"""
import re, shutil, sys

TARGET = '/volumio/app/playlistManager.js'

try:
    src = open(TARGET, encoding='utf-8').read()
except Exception as e:
    print('ОТКАЗ: не удалось прочитать ' + TARGET + ': ' + str(e))
    sys.exit(1)

if 'v-editfix' in src:
    print('Патч уже применён — делать нечего.')
    sys.exit(0)

# Якорь: цикл дедупликации в addToMyWebRadio. Пробельные отступы не важны.
pat = re.compile(
    r"for $var i in data$ \{\s*"
    r"if 
$$
datai\.name == radio_name
$$
 \{\s*"
    r"alreadyExists = true;\s*"
    r"data
$$
i
$$
\.uri = uri;\s*"
    r"\}\s*"
    r"\}")

hits = pat.findall(src)
if len(hits) != 1:
    print('ОТКАЗ: якорь найден %d раз(а) — файл не тронут' % len(hits))
    sys.exit(1)

NEW = (
    "for (var i in data) {\n"
    "            // v-editfix: ищем не только по имени, но и по uri — так смена\n"
    "            // имени станции обновляет запись, а не создаёт дубль\n"
    "            if (data[i].name == radio_name) {\n"
    "              alreadyExists = true;\n"
    "              data[i].uri = uri;\n"
    "            } else if (data[i].uri == uri) {\n"
    "              alreadyExists = true;\n"
    "              data[i].name = radio_name;\n"
    "              if (data[i].title !== undefined) data[i].title = radio_name;\n"
    "            }\n"
    "          }")

src = pat.sub(lambda m: NEW, src)

shutil.copyfile(TARGET, TARGET + '.pre-editfix')
open(TARGET, 'w', encoding='utf-8').write(src)
print('OK: патч применён. Бэкап: ' + TARGET + '.pre-editfix')
```
