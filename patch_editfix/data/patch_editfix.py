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
    r"for \(var i in data\) \{\s*"
    r"if \(data\[i\]\.name == radio_name\) \{\s*"
    r"alreadyExists = true;\s*"
    r"data\[i\]\.uri = uri;\s*"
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
