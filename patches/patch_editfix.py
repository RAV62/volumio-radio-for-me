#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""patch_editfix.py (rev 2.3) — правки системных файлов Volumio

1) /volumio/app/playlistManager.js
   - v-editfix: «Редактировать веб-радио» ищет совпадение не только по имени,
     но и по uri — смена имени станции обновляет запись, а не создаёт дубль.
   - v-editfix2: тост «Изменено» при обновлении записи, «Добавлено» — при добавлении.
   - v-editfix3 (rev 2.3): ключ тоста запрашивается полным путём
     PLAYLIST.EDITFIX_UPDATED_TITLE (раньше — без секции, getI18nString
     его не находил и возвращал имя ключа).
2) Словари бэкенда и фронтенда (www4 обязателен, www3 опционален):
   - ключ PLAYLIST.EDITFIX_UPDATED_TITLE («Изменено» / "Updated");
   - ru: нейтральный заголовок формы «Наименование веб-радио».

Запуск: sudo python3 patch_editfix.py
Якорь не найден ровно один раз — файл не перезаписывается.
Повторный запуск — «делать нечего» по каждому этапу.
После обновления Volumio — запустить заново (накатит все этапы на свежие файлы).
"""
import re, shutil, sys, os, json

PM = '/volumio/app/playlistManager.js'
I18N_DIRS = ['/volumio/app/i18n',
             '/volumio/http/www4/app/i18n',
             '/volumio/http/www3/app/i18n']

def edit_file(path, label, marker, jobs, optional=False):
    """jobs: список (regex, замена-строка ИЛИ замена-функция).
    Якорь каждого должен совпасть ровно 1 раз. optional: нет файла — не сбой."""
    if not os.path.exists(path):
        if optional:
            print('  [%s] файла нет (%s) — пропускаю.' % (label, path))
            return True
        print('ОТКАЗ [%s]: файла нет: %s' % (label, path))
        return False
    try:
        src = open(path, encoding='utf-8').read()
    except Exception as e:
        print('ОТКАЗ [%s]: не удалось прочитать %s: %s' % (label, path, e))
        return False
    if marker in src:
        print('  [%s] уже применён — делаю нечего.' % label)
        return True
    src2 = src
    for idx, (pat, repl) in enumerate(jobs, 1):
        hits = pat.findall(src2)
        if len(hits) != 1:
            print('ОТКАЗ [%s]: якорь %d найден %d раз(а) — файл не тронут' % (label, idx, len(hits)))
            return False
        src2 = pat.sub(repl, src2, count=1)
    if path.endswith('.json'):
        try:
            json.loads(src2)
        except Exception as e:
            print('ОТКАЗ [%s]: результат не является корректным JSON: %s — файл не тронут' % (label, e))
            return False
    b = path + '.pre-editfix'
    if not os.path.exists(b):
        shutil.copyfile(path, b)
    open(path, 'w', encoding='utf-8').write(src2)
    print('OK  [%s] применён. Бэкап: %s' % (label, b))
    return True

ok = True

# --- Этап A: playlistManager.js, дедуп по uri (rev 1) ---
pat_loop = re.compile(
    r"for \(var i in data\) \{\s*"
    r"if \(data\[i\]\.name == radio_name\) \{\s*"
    r"alreadyExists = true;\s*"
    r"data\[i\]\.uri = uri;\s*"
    r"\}\s*"
    r"\}")

NEW_LOOP = (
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

ok = edit_file(PM, 'v-editfix', 'v-editfix', [(pat_loop, NEW_LOOP)]) and ok

# --- Этап B: playlistManager.js, тост «Изменено/Добавлено» ---
try:
    src_pm = open(PM, encoding='utf-8').read()
except Exception as e:
    print('ОТКАЗ: не удалось перечитать %s: %s' % (PM, e))
    sys.exit(1)

if 'PLAYLIST.EDITFIX_UPDATED_TITLE' in src_pm:
    print('  [v-editfix2 pm] уже применён (rev 2.3) — делаю нечего.')
else:
    # ревизии 2.0–2.2 могли оставить ключ без префикса секции — чиним
    pat_rev2 = re.compile(r"getI18nString\(alreadyExists \? 'EDITFIX_UPDATED_TITLE' : 'PLAYLIST\.ADDED_TITLE'\)")
    pat_orig = re.compile(
        r"self\.commandRouter\.pushToastMessage\('success', self\.commandRouter\.getI18nString\('WEBRADIO\.WEBRADIO'\) \+ ' ' \+ self\.commandRouter\.getI18nString\('PLAYLIST\.ADDED_TITLE'\), radio_name\);")
    if pat_rev2.findall(src_pm):
        src_pm2 = pat_rev2.sub(
            "getI18nString(alreadyExists ? 'PLAYLIST.EDITFIX_UPDATED_TITLE' : 'PLAYLIST.ADDED_TITLE')",
            src_pm, count=1)
        open(PM, 'w', encoding='utf-8').write(src_pm2)
        print('OK  [v-editfix3 pm] ключ тоста исправлен на PLAYLIST.EDITFIX_UPDATED_TITLE.')
    elif pat_orig.findall(src_pm):
        NEW_TOAST = (
            "// v-editfix2: обновление существующей записи — тост «Изменено»,\n"
            "            // добавление новой — «Добавлено»\n"
            "            self.commandRouter.pushToastMessage('success', self.commandRouter.getI18nString('WEBRADIO.WEBRADIO') + ' ' + self.commandRouter.getI18nString(alreadyExists ? 'PLAYLIST.EDITFIX_UPDATED_TITLE' : 'PLAYLIST.ADDED_TITLE'), radio_name);")
        src_pm2 = pat_orig.sub(NEW_TOAST, src_pm, count=1)
        b = PM + '.pre-editfix'
        if not os.path.exists(b):
            shutil.copyfile(PM, b)
        open(PM, 'w', encoding='utf-8').write(src_pm2)
        print('OK  [v-editfix2 pm] применён (rev 2.3). Бэкап: %s' % b)
    else:
        print('ОТКАЗ [v-editfix2 pm]: якорь тоста не найден — файл не тронут')
        ok = False

# --- Словари: бэкенд + фронтенд (www4 обязателен, www3 опционален) ---
pat_ru_title = re.compile(r'"ADD_WEBRADIO_TITLE": "Добавить наименование веб-радио",')
NEW_RU_TITLE = '"ADD_WEBRADIO_TITLE": "Наименование веб-радио",'

pat_ru_added = re.compile(r'(^(\s+)"ADDED_TITLE": "Добавлено",)', re.M)
NEW_RU_ADDED = lambda m: m.group(1) + '\n' + m.group(2) + '"EDITFIX_UPDATED_TITLE": "Изменено",'

pat_en_added = re.compile(r'(^(\s+)"ADDED_TITLE": "Added",)', re.M)
NEW_EN_ADDED = lambda m: m.group(1) + '\n' + m.group(2) + '"EDITFIX_UPDATED_TITLE": "Updated",'

for d in I18N_DIRS:
    ru = d + '/strings_ru.json'
    en = d + '/strings_en.json'
    first = (d == I18N_DIRS[0])  # бэкенд-словарь обязателен, фронтендовые — нет
    ok = edit_file(ru, 'v-editfix2 ru ' + os.path.basename(d), 'EDITFIX_UPDATED_TITLE',
                   [(pat_ru_title, NEW_RU_TITLE), (pat_ru_added, NEW_RU_ADDED)],
                   optional=not first) and ok
    ok = edit_file(en, 'v-editfix2 en ' + os.path.basename(d), 'EDITFIX_UPDATED_TITLE',
                   [(pat_en_added, NEW_EN_ADDED)],
                   optional=not first) and ok

print('---')
if ok:
    print('РЕЗЮМЕ: все применимые этапы выполнены. Перезапусти Volumio:')
    print('  sudo systemctl restart volumio')
else:
    print('РЕЗЮМЕ: часть этапов НЕ применилась — см. ОТКАЗ выше. Файлы не испорчены.')
