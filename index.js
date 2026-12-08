'use strict';

// radio-for-me v1.4: РѕР±СЉРµРґРёРЅС‘РЅРЅС‹Р№ РїР»Р°РіРёРЅ В«Р Р°РґРёРѕ РґР»СЏ РјРµРЅСЏВ»
// РЎРѕСЃС‚Р°РІ: radio-importer v3.8 (РёРјРїРѕСЂС‚, РїСЂРѕРІРµСЂРєР° Р¶РёРІРѕСЃС‚Рё, РёР·РѕР»СЏС‚РѕСЂ, СЌРєСЃРїРѕСЂС‚,
// РІРѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ) + СЂР°РґРёРѕ-Р±РёР±Р»РёРѕС‚РµРєР° (РґРµСЂРµРІРѕ РєР°С‚РµРіРѕСЂРёР№ В«РњРѕРё СЂР°РґРёРѕВ»,
// Р»РѕРіРѕС‚РёРїС‹, РєР°СЂС‚РёРЅРєРё РєР°С‚РµРіРѕСЂРёР№, РЅР°СЃС‚СЂРѕР№РєРё РєР°С‚РµРіРѕСЂРёР№).
// Р’СЃРµ РґР°РЅРЅС‹Рµ вЂ” РІ РїР°РїРєРµ РїР»Р°РіРёРЅР°: stations.json, stations-data.json, images/
// РЎРѕСЂС‚РёСЂРѕРІРєР° РєР°С‚РµРіРѕСЂРёР№ вЂ” РїРѕ Р°Р»С„Р°РІРёС‚Сѓ, РР—РћР›РЇРўРћР  РІСЃРµРіРґР° РІ РєРѕРЅС†Рµ СЃРїРёСЃРєР°
// (РїРµСЂРµРґ СЃР»СѓР¶РµР±РЅС‹РјРё В«Р‘РµР· РєР°С‚РµРіРѕСЂРёРёВ» Рё В«Р’СЃРµ СЃС‚Р°РЅС†РёРёВ»).
// РџСЂРѕРІРµСЂРєР° РІРµСЂСЃРёРё: grep -c "radio-for-me v1.4" index.js РґРѕР»Р¶РЅРѕ РґР°РІР°С‚СЊ 2
// v1.6.3: СѓРґР°Р»РµРЅРёРµ РѕС‚РјРµС‡РµРЅРЅС‹С… СЃС‚Р°РЅС†РёР№ (РїСЃРµРІРґРѕРїСѓРЅРєС‚ РІ В«РќР°Р·РЅР°С‡РµРЅРёРё РєР°С‚РµРіРѕСЂРёР№В»),
// СЃРѕСЂС‚РёСЂРѕРІРєР° СЃРїРёСЃРєРѕРІ, РїРµСЂРµРёРјРµРЅРѕРІР°РЅРёСЏ СЃРµРєС†РёР№ СЌРєСЃРїРѕСЂС‚Р°/РІРѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёСЏ (РІ СЂР°РЅС‚Р°Р№РјРµ)
// v1.6.4: СЃРµРєС†РёСЏ В«РЈРґР°Р»РµРЅРёРµ РѕС‚РјРµС‡РµРЅРЅС‹С…В» СѓР±СЂР°РЅР°, РІРјРµСЃС‚Рѕ РЅРµС‘ вЂ” РІС‹РєР»СЋС‡Р°С‚РµР»СЊ
// В«РџРѕРґС‚РІРµСЂР¶РґР°СЋ СѓРґР°Р»РµРЅРёРµВ» РІ В«РќР°Р·РЅР°С‡РµРЅРёРё РєР°С‚РµРіРѕСЂРёР№В» (РґРІСѓС…С€Р°РіРѕРІРѕРµ РїРѕРґС‚РІРµСЂР¶РґРµРЅРёРµ)
// v1.6.5: РёСЃРїСЂР°РІР»РµРЅ РїРѕРёСЃРє РїРѕРјРµС‡РµРЅРЅС‹С… СЃС‚Р°РЅС†РёР№ вЂ” РєР»СЋС‡Рё РјРµС‚РѕРє РїСЂРёРІРµРґРµРЅС‹ Рє РІРёРґСѓ
// В«cat_<hash>В» (encodeId); СЃС‚Р°СЂС‹Рµ РјРµС‚РєРё РјРёРіСЂРёСЂСѓСЋС‚ РїСЂРё РїРµСЂРІРѕРј СЃРѕС…СЂР°РЅРµРЅРёРё
// v1.7.0: С‚СЂРё СЃРµРєС†РёРё РєР°С‚РµРіРѕСЂРёР№ РѕР±СЉРµРґРёРЅРµРЅС‹ РІ РѕРґРЅСѓ В«РљР°С‚РµРіРѕСЂРёРёВ» (СЃРµР»РµРєС‚ + РёРјСЏ +
// РІС‹РєР»СЋС‡Р°С‚РµР»СЊ РїРѕРґС‚РІРµСЂР¶РґРµРЅРёСЏ), СЃРµРєС†РёСЏ В«РЈРґР°Р»РµРЅРёРµ СЃС‚Р°РЅС†РёР№В» СѓР±СЂР°РЅР° (СѓРґР°Р»СЏС‚СЊ СЃС‚Р°РЅС†РёРё
// РјРѕР¶РЅРѕ С‡РµСЂРµР· РїРѕРјРµС‚РєСѓ РІ В«РќР°Р·РЅР°С‡РµРЅРёРё РєР°С‚РµРіРѕСЂРёР№В»), В«Рћ РїР»Р°РіРёРЅРµВ» вЂ” РІ РєРѕРЅС†Рµ СЃРїРёСЃРєР°,
// РІРµСЂСЃРёСЏ Рё РґР°С‚Р° СЂРµР»РёР·Р° вЂ” РєРѕРЅСЃС‚Р°РЅС‚Р°РјРё PLUGIN_VERSION / PLUGIN_RELEASE_DATE
// v1.7.1: СЃРµРєС†РёСЏ В«РќР°Р·РЅР°С‡РµРЅРёРµ РєР°С‚РµРіРѕСЂРёР№В» РїРµСЂРµРёРјРµРЅРѕРІР°РЅР° РІ
// В«РќР°Р·РЅР°С‡РµРЅРёРµ РљР°С‚РµРіРѕСЂРёР№ Рё СѓРґР°Р»РµРЅРёРµ СЃС‚Р°РЅС†РёР№В» (РѕРїРёСЃР°РЅРёРµ РґРѕРїРѕР»РЅРµРЅРѕ РїСЂРѕ СѓРґР°Р»РµРЅРёРµ)
// v1.7.2: СЃРµРєС†РёСЏ В«РђРІС‚РѕРїСЂРѕРІРµСЂРєР° СЃС‚Р°РЅС†РёР№В» вЂ” С€С‚СЂР°С„С‹ СЃС‚Р°РЅС†РёСЏРј, РєРѕС‚РѕСЂС‹Рµ РЅРµ Р·Р°РёРіСЂР°Р»Рё
// (СЃ РїСЂРѕРІРµСЂРєРѕР№ РёРЅС‚РµСЂРЅРµС‚Р°), РїСЂРѕРІРµСЂРєР° РІ РїСЂРѕСЃС‚РѕРµ РїРѕСЃР»Рµ Р·Р°РіСЂСѓР·РєРё, Р°РІС‚РѕРѕС‡РёСЃС‚РєР°
// СЃРёСЂРѕС‚ РІ С‚РѕРј Р¶Рµ РїСЂРѕРіРѕРЅРµ; РЅР°Р±Р»СЋРґРµРЅРёРµ Р·Р° РїР»РµРµСЂРѕРј С‡РµСЂРµР· socket.io pushState
// v1.7.3: С€С‚СЂР°С„С‹ С‚РѕР»СЊРєРѕ РїСЂРё РїРѕРІС‚РѕСЂРЅРѕР№ РЅРµСѓРґР°С‡Рµ С‚РѕР№ Р¶Рµ СЃС‚Р°РЅС†РёРё РІ РїСЂРµРґРµР»Р°С…
// В«РћРєРЅР° РїРѕРІС‚РѕСЂР°В»; Р»РёСЃС‚Р°РЅРёРµ СЃРїРёСЃРєРѕРІ Р±РѕР»СЊС€Рµ РЅРµ СЃРѕР·РґР°С‘С‚ РЅРµСѓРґР°С‡ вЂ” Р»СЋР±РѕРµ РЅР°С‡Р°Р»Рѕ
// v1.7.4: С‚СЂРёРіРіРµСЂ В«РїРѕСЃР»Рµ РѕСЃС‚Р°РЅРѕРІРєРёВ» вЂ” РїСЂРѕРіРѕРЅ С‡РµСЂРµР· РѕРєРЅРѕ С‚РёС€РёРЅС‹ РїРѕСЃР»Рµ
// РЅР°СЃС‚РѕСЏС‰РµРіРѕ РѕСЃС‚Р°РЅРѕРІР° РІРѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёСЏ (РЅРµ РїР°СѓР·С‹); РІРµСЂСЃРёСЏ РІ package.json
// v1.7.5: РїРёРєС‚РѕРіСЂР°РјРјС‹ СЃС‚Р°С‚РёС‡РµСЃРєРёС… СЃРµРєС†РёР№ (РёРјРїРѕСЂС‚, РїСЂРѕРІРµСЂРєР°, СЌРєСЃРїРѕСЂС‚,
// РІРѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ); РѕРїРёСЃР°РЅРёРµ РІРѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёСЏ РґРѕРїРѕР»РЅРµРЅРѕ РїСЂРѕ СЃРІРѕРё Р»РѕРіРѕС‚РёРїС‹
// РІРѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёСЏ СЃРЅРёРјР°РµС‚ РІРёСЃСЏС‰СѓСЋ РїРѕРїС‹С‚РєСѓ
// v1.7.6: РІРѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ вЂ” png РёР· РєРѕСЂРЅСЏ С„Р»РµС€РєРё РєРѕРїРёСЂСѓСЋС‚СЃСЏ РІ images/ (СЃСѓС‰РµСЃС‚РІСѓСЋС‰РёРµ
// РёРјРµРЅР° РЅРµ РїРµСЂРµР·Р°РїРёСЃС‹РІР°СЋС‚СЃСЏ), В«СЃРІРѕР№В» ZIP СѓР·РЅР°С‘С‚СЃСЏ РїРѕ РјР°РЅРёС„РµСЃС‚Сѓ вЂ” РёРјСЏ Р°СЂС…РёРІР° Р»СЋР±РѕРµ
// v1.7.7: РїРµСЂРµРєР»СЋС‡Р°С‚РµР»СЊ РёСЃС‚РѕС‡РЅРёРєР° РІРѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёСЏ (С„Р»РµС€РєР° / Volumio / РІРµР·РґРµ),
// С‡РёС‚Р°С‚РµР»СЊ ZIP РїРѕРЅРёРјР°РµС‚ deflate, РїСЂРё РЅРµСѓРґР°С‡Рµ С‚РѕСЃС‚ РїРµСЂРµС‡РёСЃР»СЏРµС‚ РїСЂРѕРІРµСЂРµРЅРЅС‹Рµ С„Р°Р№Р»С‹
// v1.7.8: СЌРєСЃРїРѕСЂС‚ СЃСЂР°Р·Сѓ РєРѕРїРёСЂСѓРµС‚ СЃРІРµР¶РёР№ Р°СЂС…РёРІ РЅР° РІСЃРµ РїРѕРґРєР»СЋС‡С‘РЅРЅС‹Рµ С„Р»РµС€РєРё вЂ”
// СЃРєР°С‡РёРІР°РЅРёРµ РїРѕ СЃСЃС‹Р»РєРµ Р±РѕР»СЊС€Рµ РЅРµ РЅСѓР¶РЅРѕ
// v1.7.9: РЅРѕСЃРёС‚РµР»Рё вЂ” РїРѕ /proc/mounts (РЅР°СЃС‚РѕСЏС‰РёРµ USB), РѕС‚С‡С‘С‚ РѕРїРµСЂР°С†РёР№ вЂ”
// РІ restore-report.txt, РїРµСЂРµР·Р°РїСѓСЃРє Volumio вЂ” РёР· РЅР°СЃС‚СЂРѕРµРє
// v1.7.10: РєРѕРїРёСЂРѕРІР°РЅРёРµ РЅР° РЅРѕСЃРёС‚РµР»Рё вЂ” С‡РµСЂРµР· С‡С‚РµРЅРёРµ/Р·Р°РїРёСЃСЊ СЃРѕРґРµСЂР¶РёРјРѕРіРѕ:
// copyFileSync РЅР° FAT/exFAT РїР°РґР°РµС‚ СЃ EPERM РїСЂРё РїРѕРїС‹С‚РєРµ СЃРѕС…СЂР°РЅРёС‚СЊ
// РїСЂР°РІР° РґРѕСЃС‚СѓРїР° Рё РІСЂРµРјСЏ РјРѕРґРёС„РёРєР°С†РёРё, РєРѕС‚РѕСЂС‹Рµ С‚Р°Рј РЅРµ РїРѕРґРґРµСЂР¶РёРІР°СЋС‚СЃСЏ
// v1.7.11: СЃРµРєС†РёРё В«Р’РѕСЃСЃС‚Р°РЅРѕРІРёС‚СЊ РёР· Р°СЂС…РёРІР°В» Рё В«РСЃС‚РѕС‡РЅРёРє РІРѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёСЏВ»
// РѕР±СЉРµРґРёРЅРµРЅС‹; РёСЃС‚РѕС‡РЅРёРєРё Р°СЂС…РёРІР° вЂ” РІС‹РїР°РґР°СЋС‰РёР№ СЃРїРёСЃРѕРє СЃ РґР°С‚Р°РјРё, РєРЅРѕРїРєР° В«РџРѕРёСЃРєВ»
// РїРµСЂРµСЃРєР°РЅРёСЂСѓРµС‚; РѕРїРёСЃР°РЅРёСЏ вЂ” Р±РµР· СѓРїРѕРјРёРЅР°РЅРёР№ РїРµСЂРµСѓРїР°РєРѕРІРєРё Рё СЂСѓС‡РЅРѕРіРѕ СЃРєР°С‡РёРІР°РЅРёСЏ
// v1.7.12: В«Р’РѕСЃСЃС‚Р°РЅРѕРІРёС‚СЊВ» вЂ” СЃРµРєС†РёРѕРЅРЅР°СЏ РєРЅРѕРїРєР° РІРЅРёР·Сѓ СЃРµРєС†РёРё; РµС‘ РЅР°Р¶Р°С‚РёРµ
// РїРµСЂРµРґР°С‘С‚ РІС‹Р±СЂР°РЅРЅРѕРµ Р·РЅР°С‡РµРЅРёРµ СЃРїРёСЃРєР° РёСЃС‚РѕС‡РЅРёРєРѕРІ (РєРЅРѕРїРєРё РІРЅСѓС‚СЂРё СЃРѕРґРµСЂР¶РёРјРѕРіРѕ
// Р·РЅР°С‡РµРЅРёР№ РЅРµ РїРµСЂРµРґР°СЋС‚ вЂ” РїРѕС‚РѕРјСѓ Рё РІС‹С…РѕРґРёР» С‚РѕСЃС‚ В«РІС‹Р±РµСЂРёС‚Рµ РёСЃС‚РѕС‡РЅРёРєВ»
// v2.0: РїРѕР»РЅС‹Р№ РїРµСЂРµРІРѕРґ РёРЅС‚РµСЂС„РµР№СЃР°; СЃР»РѕРІР°СЂСЊ вЂ” РІ lang-en.js;
// РїРѕ СѓРјРѕР»С‡Р°РЅРёСЋ English, СЏРІРЅС‹Р№ РІС‹Р±РѕСЂ вЂ” РІ СЃРµРєС†РёРё В«РЇР·С‹Рє РёРЅС‚РµСЂС„РµР№СЃР°В»)
// v2.0.5: СЃРЅРёРјРѕРє РЅР°С‚РёРІРЅРѕРіРѕ СЃРїРёСЃРєР° В«РњРѕРё РІРµР±-СЂР°РґРёРѕВ» (native-my-web-radio.json) Р¶РёРІС‘С‚
// РІ РїР°РїРєРµ РїР»Р°РіРёРЅР° Рё РѕР±РЅРѕРІР»СЏРµС‚СЃСЏ РїРѕСЃР»Рµ РєР°Р¶РґРѕРіРѕ РёР·РјРµРЅРµРЅРёСЏ СЃРїРёСЃРєР°; СЃР°РјРѕР·Р°СЃРµРІ
// РЅР° С‡РёСЃС‚РѕР№ СЃРёСЃС‚РµРјРµ вЂ” СЃРЅР°С‡Р°Р»Р° РёР· СЃРЅРёРјРєР°, Р·Р°С‚РµРј РїРѕСЃРµРІ РёР· Р±РёР±Р»РёРѕС‚РµРєРё stations.json
// v2.0.6: СЃРµРєС†РёСЏ В«РћР±РЅРѕРІР»РµРЅРёСЏВ» вЂ” РїСЂРѕРІРµСЂРєР° РІРµСЂСЃРёРё Рё СѓСЃС‚Р°РЅРѕРІРєР° РѕР±РЅРѕРІР»РµРЅРёСЏ СЃ GitHub;
// РѕР±РЅРѕРІР»СЏСЋС‚СЃСЏ С‚РѕР»СЊРєРѕ С„Р°Р№Р»С‹ РєРѕРґР° (index.js, lang-en.js, package.json, README.md,
// .gitignore), РґР°РЅРЅС‹Рµ РїР»Р°РіРёРЅР° С„РёР·РёС‡РµСЃРєРё РЅРµ СѓС‡Р°СЃС‚РІСѓСЋС‚ РІ РѕРїРµСЂР°С†РёРё
// v2.0.7: С‚РѕСЃС‚ РїСЂРѕРІРµСЂРєРё РѕР±РЅРѕРІР»РµРЅРёР№ РїРѕРєР°Р·С‹РІР°РµС‚ РѕР±Рµ РІРµСЂСЃРёРё (Р»РѕРєР°Р»СЊРЅСѓСЋ Рё GitHub);
// РїРµСЂРµРґ РѕР±РЅРѕРІР»РµРЅРёРµРј С„Р°Р№Р»С‹ РєРѕРґР° СЃРѕС…СЂР°РЅСЏСЋС‚СЃСЏ РІ .bak-РєРѕРїРёРё (РѕС‚РєР°С‚ вЂ” РєРѕРјР°РЅРґРѕР№ cp)
// v2.0.8: РїРѕС‡РёРЅРµРЅР° СЃР»РѕРјР°РЅРЅР°СЏ Р·Р°РїРёСЃСЊ СЃР»РѕРІР°СЂСЏ вЂ” РѕРїРёСЃР°РЅРёРµ СЃРµРєС†РёРё В«РћР±РЅРѕРІР»РµРЅРёСЏВ»
// v2.0.9: СЌРєСЃРїРѕСЂС‚ JSON Рё M3U Р±РµСЂС‘С‚ РєР°С‚РµРіРѕСЂРёСЋ СЃС‚Р°РЅС†РёРё С‚РѕР№ Р¶Рµ С†РµРїРѕС‡РєРѕР№, С‡С‚Рѕ Рё
// РёРЅС‚РµСЂС„РµР№СЃ: categoryOf (РР—РћР›РЇРўРћР , СЂСѓС‡РЅС‹Рµ РЅР°Р·РЅР°С‡РµРЅРёСЏ config.json, РєР°СЂС‚Р° Рё Р·Р°РїРёСЃРё
// Р±РёР±Р»РёРѕС‚РµРєРё stations.json), Р·Р°РїР°СЃРЅРѕР№ РёСЃС‚РѕС‡РЅРёРє вЂ” stations-data.json
// v2.0.11: С‚Р°Рї-РїРµСЂРµРєР»СЋС‡РµРЅРёРµ С‡РµСЂРµР· РїРµСЂРµС…РІР°С‚ commandRouter.play: РїРѕРІС‚РѕСЂРЅС‹Р№ С‚Р°Рї
// РїРѕ РёРіСЂР°СЋС‰РµР№ СЃС‚Р°РЅС†РёРё вЂ” СЃР»РµРґСѓСЋС‰РёР№ РїРѕС‚РѕРє С†РµРїРѕС‡РєРё РїРѕ РєСЂСѓРіСѓ; С‚Р°Рї РїРѕ РЅРµРёРіСЂР°СЋС‰РµР№ вЂ”
// РїРѕСЃР»РµРґРЅРёР№ РІС‹Р±СЂР°РЅРЅС‹Р№ РїРѕС‚РѕРє (СЃРµСЃСЃРёРѕРЅРЅР°СЏ РїР°РјСЏС‚СЊ). РЎСЂР°РІРЅРµРЅРёРµ РІРµСЂСЃРёР№ РІ РјРѕРґСѓР»Рµ
// РѕР±РЅРѕРІР»РµРЅРёР№ РїРѕРЅРёРјР°РµС‚ Р»СЋР±РѕРµ С‡РёСЃР»Рѕ СЃРµРіРјРµРЅС‚РѕРІ (Р±С‹Р»Рѕ вЂ” С‚РѕР»СЊРєРѕ РїРµСЂРІС‹Рµ С‚СЂРё)
// v2.0.12: С‚Р°Рї РЅРµ СЃСЂР°Р±Р°С‚С‹РІР°Р» вЂ” РІС‹Р·РѕРІ РІРѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёСЏ РёР· СЂРµС€С‘С‚РєРё РёРґС‘С‚ С‡РµСЂРµР·
// commandRouter.playerPlay, Р° РЅРµ commandRouter.play (Р¶СѓСЂРЅР°Р»: РѕР±С‘СЂС‚РєР° РЅРµ РІРёРґРµР»Р°
// РІС‹Р·РѕРІРѕРІ). РџРµСЂРµС…РІР°С‚ СѓСЃС‚Р°РЅРѕРІР»РµРЅ РЅР° РѕР±Р° РјРµС‚РѕРґР°; С„РёР»СЊС‚СЂ РїРѕ service СЃРЅСЏС‚ (С‚Р°Рї
// РїСЂРёС…РѕРґРёС‚ СЃРѕ service mywebradio); РІС…РѕРґ РїРµСЂРµС…РІР°С‚Р° Рё С‚РёС…РёРµ РІРµС‚РєРё Р»РѕРіРёСЂСѓСЋС‚СЃСЏ
// (play-РІС…РѕРґ / tap-РїСЂРѕРїСѓСЃРє); РїРµСЂРІР°СЏ РїРѕРґР°С‡Р° РїСЂРё РїРµСЂРµРєР»СЋС‡РµРЅРёРё вЂ” С‚РѕР¶Рµ playerPlay
// v2.0.13: РїСѓС‚СЊ С‚Р°РїР° РЅР°Р№РґРµРЅ РїРѕ Р¶СѓСЂРЅР°Р»Р°Рј Volumio: РІРѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёРµ РёР· СЂРµС€С‘С‚РєРё
// РёРґС‘С‚ С‡РµСЂРµР· volumioReplaceandPlayItems (play/playerPlay С‚Р°РїРѕРј РЅРµ РІС‹Р·С‹РІР°СЋС‚СЃСЏ).
// Р›РѕРіРёРєР° С‚Р°РїР° РґРѕР±Р°РІР»РµРЅР° РІ РѕР±С‘СЂС‚РєСѓ volumioReplaceandPlayItems: Р°РґСЂРµСЃ РїРѕРґРјРµРЅСЏРµС‚СЃСЏ
// РјСѓС‚РёСЂРѕРІР°РЅРёРµРј Р·Р°РїСЂРѕСЃР° вЂ” РїРµСЂРµРєР»СЋС‡РµРЅРёРµ РґРµР»Р°РµС‚ СЃР°РјРѕ СЏРґСЂРѕ (ClearQueue в†’ play)
// v2.0.14: РїРµСЂРµС…РІР°С‚ volumioReplaceandPlayItems РЅРµ РІСЃС‚Р°РІР°Р» вЂ” РІ РјРѕРјРµРЅС‚ Р·Р°РіСЂСѓР·РєРё
// РїР»Р°РіРёРЅР° РјРµС‚РѕРґР° РЅР° commandRouter РµС‰С‘ РЅРµС‚ (СЏРґСЂРѕ РѕРїСЂРµРґРµР»СЏРµС‚ РµРіРѕ РїРѕР·Р¶Рµ). РЈСЃС‚Р°РЅРѕРІРєР°
// РѕС‚Р»РѕР¶РµРЅРЅР°СЏ: РїРѕРїС‹С‚РєР° РєР°Р¶РґС‹Рµ 500 РјСЃ РґРѕ РїРѕСЏРІР»РµРЅРёСЏ РјРµС‚РѕРґР°
// v2.0.15: РјРµС‚РѕРґ РЅРµ РЅР°С…РѕРґРёС‚СЃСЏ РЅР° СЌРєР·РµРјРїР»СЏСЂРµ commandRouter РґР°Р¶Рµ РєРѕРіРґР° СЏРґСЂРѕ
// РµРіРѕ РІС‹Р·С‹РІР°РµС‚. РћР±С‘СЂС‚РєР° СЃС‚Р°РІРёС‚СЃСЏ Рё РЅР° СЌРєР·РµРјРїР»СЏСЂ, Рё РЅР° РїСЂРѕС‚РѕС‚РёРї РєР»Р°СЃСЃР° (РєР»Р°СЃСЃ
// РёС‰РµС‚СЃСЏ РІ require.cache), РёРјРµРЅР° РєР°РЅРґРёРґР°С‚РѕРІ вЂ” РїРѕ РїРѕРґСЃС‚СЂРѕРєР°Рј play/replace Р±РµР·
// СѓС‡С‘С‚Р° СЂРµРіРёСЃС‚СЂР°; diag РїРµС‡Р°С‚Р°РµС‚ РєРѕРЅСЃС‚СЂСѓРєС‚РѕСЂ РѕР±СЉРµРєС‚Р° Рё РЅР°Р№РґРµРЅРЅС‹Рµ РјРµС‚РѕРґС‹
// v2.0.16: РІС…РѕРґ РїРµСЂРµС…РІР°С‚Р° Р»РѕРіРёСЂСѓРµС‚СЃСЏ Р±РµР·СѓСЃР»РѕРІРЅРѕ (СЃС‚СЂРѕРєР° play-РІС…РѕРґ СЂР°РЅСЊС€Рµ
// СЃС‚РѕСЏР»Р° РџРћРЎР›Р• С„РёР»СЊС‚СЂР° http вЂ” С‚РёС…РёР№ РїСЂРѕРїСѓСЃРє РІС‹РіР»СЏРґРµР» РєР°Рє РѕС‚СЃСѓС‚СЃС‚РІРёРµ РІС‹Р·РѕРІР°).
// Р”РѕР±Р°РІР»РµРЅР° СЃРµС‚СЊ РЅР° РјРµС‚РѕРґС‹ РѕС‡РµСЂРµРґРё (addQueueItems / pushQueueItems /
// clearAddPlayItems): СЏРґСЂРѕ Р·РѕРІС‘С‚ РёС… РІРЅСѓС‚СЂРё replaceAndPlay РїРѕ Р¶РёРІРѕР№ СЃСЃС‹Р»РєРµ
// this.*, Рё РѕРЅРё РІСЃРµРіРґР° РїСЂРѕС…РѕРґСЏС‚ С‡РµСЂРµР· РѕР±С‘СЂС‚РєСѓ, РґР°Р¶Рµ РµСЃР»Рё СЃР°Рј replaceAndPlay
// РІС‹Р·РІР°РЅ РїРѕ Р·Р°СЂР°РЅРµРµ Р·Р°С…РІР°С‡РµРЅРЅРѕР№ (bound) СЃСЃС‹Р»РєРµ РјРёРјРѕ РїСЂРѕС‚РѕС‚РёРїР°
// v2.0.17: РїРµСЂРµС…РІР°С‚ СЂР°Р±РѕС‚Р°РµС‚ вЂ” РѕР±С‘СЂС‚РєР° РѕС‡РµСЂРµРґРё РІРёРґРёС‚ РєР°Р¶РґС‹Р№ С‚Р°Рї (4 РїР°СЂС‹
// play-РІС…РѕРґ РЅР° 4 С‚Р°РїР°), РЅРѕ РІ Р»РѕРіРµ uri РїСѓСЃС‚РѕР№: РїРµСЂРІС‹Рј РїРѕ С†РµРїРѕС‡РєРµ РёРґС‘С‚
// clearAddPlayItems (В«Preload queue clearedВ») СЃ РїСѓСЃС‚С‹Рј РѕР±СЉРµРєС‚РѕРј вЂ” РѕРЅ СЃСЉРµРґР°Р»
// 250-РјСЃ РґРµР±Р°СѓРЅСЃ, Рё РЅР°СЃС‚РѕСЏС‰РёР№ addQueueItems РјРѕР»С‡Р° РїСЂРѕРїСѓСЃРєР°Р»СЃСЏ. РўРµРїРµСЂСЊ С‚Р°Рї-
// Р»РѕРіРёРєР° Р¶РёРІС‘С‚ РўРћР›Р¬РљРћ РЅР° addQueueItems (С‚Р°Рј СѓР¶Рµ РіРѕС‚РѕРІС‹Р№ uri РёР· СЂРµС€С‘С‚РєРё),
// РѕСЃС‚Р°Р»СЊРЅС‹Рµ РјРµС‚РѕРґС‹ РѕС‡РµСЂРµРґРё вЂ” РґРёР°РіРЅРѕСЃС‚РёС‡РµСЃРєРёР№ Р»РѕРі Р±РµР· РґРµР±Р°СѓРЅСЃР°; РІ Р»РѕРі РґРѕР±Р°РІР»РµРЅС‹
// РёРјСЏ РјРµС‚РѕРґР° Рё РїСЂРµРґРїСЂРѕСЃРјРѕС‚СЂ Р°СЂРіСѓРјРµРЅС‚Р° РїСЂРё РїСѓСЃС‚РѕРј uri
// v2.0.18: Р°РґСЂРµСЃР°С‚ СЂРµР°Р»СЊРЅС‹С… РґРѕР±Р°РІР»РµРЅРёР№ РЅР°Р№РґРµРЅ вЂ” CoreStateMachine (Р¶РёРІРѕР№
// Р¶СѓСЂРЅР°Р» С‚Р°РїР°: CoreStateMachine::addQueueItems, СЃР»РµРґРѕРј В«Adding Item to
// queue: http://вЂ¦В»). РћР±С‘СЂС‚РєР° РЅР° commandRouter.addQueueItems С‚Р°РїРѕРІ РЅРµ РІРёРґРёС‚ вЂ”
// СЏРґСЂРѕ Р·РѕРІС‘С‚ stateMachine РЅР°РїСЂСЏРјСѓСЋ. РћР±С‘СЂС‚РєР° СЃС‚Р°РІРёС‚СЃСЏ РїСЂСЏРјРѕ РЅР° СЌРєР·РµРјРїР»СЏСЂ
// stateMachine: addQueueItems вЂ” С‚Р°Рї-Р»РѕРіРёРєР°, clearAddPlayItems вЂ” РЅР°Р±Р»СЋРґРµРЅРёРµ;
// РµСЃР»Рё stateMachine РІ РјРѕРјРµРЅС‚ Р·Р°РіСЂСѓР·РєРё РµС‰С‘ РЅРµ СЃРѕР·РґР°РЅ вЂ” РїРѕРїС‹С‚РєРё РєР°Р¶РґС‹Рµ 500 РјСЃ
// v2.0.19: С†РёРєР» С‚Р°РїР° Р·Р°РјРёСЂР°Р» РЅР° СЂРµР·РµСЂРІРµ вЂ” РїРѕСЃР»Рµ РїРµСЂРµРєР»СЋС‡РµРЅРёСЏ СЃР»РµРґСѓСЋС‰РёР№
// С‚Р°Рї РїРѕРІС‚РѕСЂСЏР» РїРѕСЃР»РµРґРЅРёР№ РІС‹Р±РѕСЂ РІРјРµСЃС‚Рѕ СЃР»РµРґСѓСЋС‰РµРіРѕ РїРѕС‚РѕРєР°. РџСЂРёС‡РёРЅР°: sameStation
// СЃСЂР°РІРЅРёРІР°Р» Р·Р°РїРёСЃРё РїРѕ СЃСЃС‹Р»РєРµ, Р° findRecordByUri РєР°Р¶РґС‹Р№ СЂР°Р· РїР°СЂСЃРёС‚ С„Р°Р№Р» Рё
// РІРѕР·РІСЂР°С‰Р°РµС‚ РќРћР’Р«Р™ РѕР±СЉРµРєС‚ вЂ” СЃСЂР°РІРЅРµРЅРёРµ СЃСЃС‹Р»РѕРє РІСЃРµРіРґР° Р»РѕР¶РЅРѕ (РЅР° РѕСЃРЅРѕРІРЅРѕРј
// РїРѕС‚РѕРєРµ СЃРїР°СЃР°Р»Рѕ РїСЂСЏРјРѕРµ СЃСЂР°РІРЅРµРЅРёРµ Р°РґСЂРµСЃРѕРІ, РЅР° СЂРµР·РµСЂРІРµ РµРіРѕ РЅРµС‚). РўРµРїРµСЂСЊ
// Р·Р°РїРёСЃРё СЃСЂР°РІРЅРёРІР°СЋС‚СЃСЏ РїРѕ РїРµСЂРІРёС‡РЅРѕРјСѓ Р°РґСЂРµСЃСѓ; РІ РІРµС‚РєРµ В«РЅРµ С‚Р° СЃС‚Р°РЅС†РёСЏВ» вЂ”
// РґРёР°РіРЅРѕСЃС‚РёРєР°: СЃС‚Р°С‚СѓСЃ Рё uri РёРіСЂР°СЋС‰РµРіРѕ
// v2.0.20: С†РёРєР» С‚Р°РїР° С€Р°РіР°Р» С‡РµСЂРµР· РѕРґРёРЅ вЂ” РєР°Р¶РґРѕРµ РїРµСЂРµРєР»СЋС‡РµРЅРёРµ СЃС‚Р°РІРёР»Рѕ Р·Р°РјРѕРє
// _tapBusy РЅР° 5 СЃРµРєСѓРЅРґ, Р° С‚Р°Рї РІРЅСѓС‚СЂРё Р·Р°РјРєР° РіР»РѕС‚Р°Р»СЃСЏ РјРѕР»С‡Р° (РЅР°СЃР»РµРґРёРµ РІСЂРµРјС‘РЅ,
// РєРѕРіРґР° Р»РѕРіРёРєР° Р¶РёР»Р° РЅР° РЅРµСЃРєРѕР»СЊРєРёС… РѕР±С‘СЂС‚РєР°С…; С‚РµРїРµСЂСЊ РѕРЅР° РІ РѕРґРЅРѕРј РјРµСЃС‚Рµ).
// Р—Р°РјРѕРє СЃРѕРєСЂР°С‰С‘РЅ РґРѕ 400 РјСЃ вЂ” РіР»РѕС‚Р°РµС‚ С‚РѕР»СЊРєРѕ РґСѓР±Р»Рё РѕРґРЅРѕРіРѕ С‚Р°РїР°; РїСЂРѕРїСѓСЃРє
// Р·Р°РјРєР° Р»РѕРіРёСЂСѓРµС‚СЃСЏ
// v2.0.21: РјС‘СЂС‚РІС‹Р№ РїРѕС‚РѕРє РєР»РёРЅРёР» РїСЂРѕС†РµСЃСЃ вЂ” РєСЂР°СЃРЅС‹Р№ С‚РѕСЃС‚ СЏРґСЂР° Рё С‚РёС€РёРЅР°.
// РЎС‚РѕСЂРѕР¶ markPlayAttempt: РµСЃР»Рё Р·Р° 10 СЃРµРєСѓРЅРґ РїРѕСЃР»Рµ РґРѕР±Р°РІР»РµРЅРёСЏ РІ РѕС‡РµСЂРµРґСЊ
// СЃС‚Р°РЅС†РёСЏ РЅРµ Р·Р°РёРіСЂР°Р»Р° (С‡СѓР¶Р°СЏ РёРіСЂР° РїРѕРїС‹С‚РєСѓ РЅРµ СЃРЅРёРјР°РµС‚), РїРѕС‚РѕРє СЃС‡РёС‚Р°РµС‚СЃСЏ
// РјС‘СЂС‚РІС‹Рј вЂ” Р°РІС‚Рѕ-РїРµСЂРµС…РѕРґ РЅР° СЃР»РµРґСѓСЋС‰РёР№ РїРѕС‚РѕРє С†РµРїРѕС‡РєРё, РєР°Рє Сѓ С‚Р°РїР°. РџРѕРіРёР±С€РёРµ
// Р°РґСЂРµСЃР° РґРµСЂР¶Р°С‚СЃСЏ РІ СЃРµСЃСЃРёРѕРЅРЅРѕРј РЅР°Р±РѕСЂРµ Рё РїРѕРІС‚РѕСЂРЅРѕ РЅРµ РїСЂРѕР±СѓСЋС‚СЃСЏ; РјРµСЂС‚РІР° РІСЃСЏ
// С†РµРїРѕС‡РєР° вЂ” СѓС‡С‘С‚ РЅРµСѓРґР°С‡Рё С€С‚Р°С‚РЅС‹Рј РјРµС…Р°РЅРёР·РјРѕРј (РѕРєРЅРѕ РїРѕРІС‚РѕСЂР°, С€С‚СЂР°С„, РР—РћР›РЇРўРћР ).
// Р’Рѕ РІСЂРµРјСЏ РїСЂРѕРіРѕРЅР° Р°РІС‚РѕРїСЂРѕРІРµСЂРєРё СЃС‚РѕСЂРѕР¶ РЅРµ СЂР°Р±РѕС‚Р°РµС‚ вЂ” Сѓ РїСЂРѕРіРѕРЅР° СЃРІРѕСЏ РїСЂРѕРІРµСЂРєР°

'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const libQ = require('/volumio/node_modules/kew');
const zlib = require('zlib');

const ROOT = 'my-stations';
const STATIONS_FILE = path.join(__dirname, 'stations.json');
const IMAGES_DIR = path.join(__dirname, 'images');
const LOGO_EXTS = ['png', 'ico', 'svg', 'jpg', 'gif'];

// v1.7.0: РІРµСЂСЃРёСЏ Рё РґР°С‚Р° СЂРµР»РёР·Р° вЂ” РїРѕРєР°Р·С‹РІР°СЋС‚СЃСЏ РІ СЃРµРєС†РёРё В«Рћ РїР»Р°РіРёРЅРµВ»
const PLUGIN_VERSION = 'v2.0.32'; // v2.0.21: Р·Р°РјРѕРє С‚Р°РїР° 400 РјСЃ; СЃС‚РѕСЂРѕР¶ РјС‘СЂС‚РІРѕРіРѕ РїРѕС‚РѕРєР° вЂ” Р°РІС‚Рѕ-РїРµСЂРµС…РѕРґ РЅР° СЃР»РµРґСѓСЋС‰РёР№ РїРѕС‚РѕРє С†РµРїРѕС‡РєРё
const PLUGIN_RELEASE_DATE = '2026-12-08';
// ---------- i18n (v2.0): СЂСѓСЃСЃРєРёР№ Рё Р°РЅРіР»РёР№СЃРєРёР№ ----------
// РЎР»РѕРІР°СЂСЊ вЂ” РІ lang-en.js; РїРµСЂРµРІРѕРґСЏС‚СЃСЏ С‚РѕР»СЊРєРѕ С‚РѕС‡РЅС‹Рµ СЃРѕРІРїР°РґРµРЅРёСЏ СЃС‚СЂРѕРє,
// РёРјРµРЅР° СЃС‚Р°РЅС†РёР№ Рё РєР°С‚РµРіРѕСЂРёРё РїРѕР»СЊР·РѕРІР°С‚РµР»СЏ РЅРµ Р·Р°С‚СЂР°РіРёРІР°СЋС‚СЃСЏ.
// РџСЂР°РІРёР»Рѕ СЏР·С‹РєР°: РЅРµС‚ РІС‹Р±РѕСЂР° вЂ” English; РІС‹Р±СЂР°Р» РІ РЅР°СЃС‚СЂРѕР№РєР°С… вЂ” С‚РѕС‚ Рё СЂР°Р±РѕС‚Р°РµС‚.
let CURRENT_LANG = 'en';
let R_EN = {};
try { R_EN = require('./lang-en'); } catch (e) { R_EN = {}; }
const R_EN_PREFIX = [['РћС€РёР±РєР°: ', 'Error: '], ['Р¤Р°Р№Р» РЅРµ С‡РёС‚Р°РµС‚СЃСЏ: ', 'Cannot read the file: '], ['РЇР·С‹Рє СЃРѕС…СЂР°РЅС‘РЅ: ', 'Language saved: '], ['РљР°С‚РµРіРѕСЂРёРё СЃРѕС…СЂР°РЅРµРЅС‹. Рљ СѓРґР°Р»РµРЅРёСЋ РїРѕРјРµС‡РµРЅРѕ: ', 'Categories saved. Marked for deletion: '], ['Рћ РїР»Р°РіРёРЅРµ вЂ” ', 'About the plugin вЂ” '],
	['РџРµСЂРµРєР»СЋС‡РµРЅРѕ РЅР° СЂРµР·РµСЂРІ: ', 'Switched to backup: '],
	['Р’РѕР·РІСЂР°С‚ РЅР° РѕСЃРЅРѕРІРЅРѕР№ РїРѕС‚РѕРє: ', 'Back to primary stream: '],
	['РџРѕС‚РѕРє РЅРµ РѕС‚РІРµС‡Р°РµС‚ вЂ” РїРµСЂРµС…РѕР¶Сѓ РЅР° СЂРµР·РµСЂРІ: ', 'Stream not responding вЂ” switching to backup: '],
	['РџРѕС‚РѕРє РЅРµ РѕС‚РІРµС‡Р°РµС‚ вЂ” СЂРµР·РµСЂРІРѕРІ Р±РѕР»СЊС€Рµ РЅРµС‚: ', 'Stream not responding вЂ” no more backups: ']];
const SUM_RULES = [
	['РџСЂРѕРІРµСЂРєР° РїСЂРµСЂРІР°РЅР° вЂ” РёРіСЂР°РµС‚ РјСѓР·С‹РєР° (РѕР±СЂР°Р±РѕС‚Р°РЅРѕ ', 'Check aborted вЂ” music is playing (processed '],
	['РђРІС‚РѕРїСЂРѕРІРµСЂРєР° (', 'Auto check ('],
	['РїСЂРѕСЃС‚РѕРµ РїРѕСЃР»Рµ Р·Р°РіСЂСѓР·РєРё', 'idle after boot'],
	['С‚РёС€РёРЅР° РїРѕСЃР»Рµ РѕСЃС‚Р°РЅРѕРІР°', 'silence after stop'],
	['): Р¶РёРІС‹С… ', '): alive '],
	[', С€С‚СЂР°С„РѕРІ ', ', penalties '],
	[', РІРµСЂРЅСѓР»РѕСЃСЊ РёР· РР—РћР›РЇРўРћР Рђ ', ', returned from QUARANTINE '],
	[', РїРµСЂРµРєР»СЋС‡РµРЅРѕ РЅР° СЂРµР·РµСЂРІ ', ', switched to backup: '],
	[', РїРµСЂРµРІРµРґРµРЅРѕ РІ РР—РћР›РЇРўРћР  ', ', moved to QUARANTINE '],
	['. Р’ РР—РћР›РЇРўРћР  РїРµСЂРµРІРµРґРµРЅРѕ: ', '. Moved to QUARANTINE: '],
	['Р РµР·РµСЂРІРѕРІ Р·Р°РґРµР№СЃС‚РІРѕРІР°РЅРѕ: ', 'Backups used: '],
	['Р—Р°РіСЂСѓР¶РµРЅРѕ СЃС‚Р°РЅС†РёР№: ', 'Stations loaded: '],
	['Р”СѓР±Р»РёРєР°С‚РѕРІ РІ СЃРїРёСЃРєРµ РїСЂРѕРїСѓС‰РµРЅРѕ: ', 'Duplicates skipped in the list: '],
	['Р”РѕР±Р°РІР»РµРЅРѕ СЃС‚Р°РЅС†РёР№: ', 'Stations added: '],
	['. Р’СЃРµРіРѕ РІ СЃРїРёСЃРєРµ: ', '. Total in the list: '],
	['РРјРїРѕСЂС‚ РѕС‚РјРµРЅС‘РЅ: РЅРё РѕРґРЅР° СЃС‚Р°РЅС†РёСЏ РЅРµ РѕС‚РІРµС‡Р°РµС‚ вЂ” РїРѕС…РѕР¶Рµ, РїСЂРѕР±Р»РµРјР° СЃ РёРЅС‚РµСЂРЅРµС‚РѕРј (', 'Import cancelled: no station responds вЂ” it looks like an internet problem ('],
	['РР—РћР›РЇРўРћР ', 'QUARANTINE'],
	[' РёР· ', ' of ']
];
// v2.0.3: СЃС‚Р°СЂС‹Рµ СЂСѓСЃСЃРєРёРµ СЃРІРѕРґРєРё (РґРѕ v2.0.3) РїРµСЂРµРІРѕРґСЏС‚СЃСЏ РЅР° РїРѕРєР°Р·Рµ;
// РїСЂР°РІРёР»Рѕ РїСЂРёРјРµРЅСЏРµС‚СЃСЏ, С‚РѕР»СЊРєРѕ РµСЃР»Рё СЃС‚СЂРѕРєР° РЅР°С‡РёРЅР°РµС‚СЃСЏ РєР°Рє СЃРІРѕРґРєР° РѕРїРµСЂР°С†РёРё
const SUM_HEADS = /^(РђРІС‚РѕРїСЂРѕРІРµСЂРєР° \(|Р РµР·РµСЂРІРѕРІ Р·Р°РґРµР№СЃС‚РІРѕРІР°РЅРѕ|РџСЂРѕРІРµСЂРєР° РїСЂРµСЂРІР°РЅР°|РРјРїРѕСЂС‚ РѕС‚РјРµРЅС‘РЅ|РРјРїРѕСЂС‚ \()/;
function tStr(s) {
	const k = String(s == null ? '' : s);
	if (CURRENT_LANG !== 'en') return k;
	if (R_EN[k] !== undefined) return R_EN[k];
	for (let i = 0; i < R_EN_PREFIX.length; i++) {
		if (k.indexOf(R_EN_PREFIX[i][0]) === 0) return R_EN_PREFIX[i][1] + k.slice(R_EN_PREFIX[i][0].length);
	}
	if (CURRENT_LANG === 'en' && SUM_HEADS.test(k)) {
		let s2 = k;
		for (let i = 0; i < SUM_RULES.length; i++) s2 = s2.split(SUM_RULES[i][0]).join(SUM_RULES[i][1]);
		if (s2 !== k) return s2;
	}
	// v2.0.4: РІ Р¶СѓСЂРЅР°Р» РЅРµ РїРѕРїР°РґР°СЋС‚ РёРјРµРЅР° СЃС‚Р°РЅС†РёР№ Рё РєР°С‚РµРіРѕСЂРёР№ (РёР· stations.json
	// Рё РЅР°С‚РёРІРЅРѕРіРѕ СЃРїРёСЃРєР° В«РњРѕРё РІРµР±-СЂР°РґРёРѕВ») вЂ” С‚РѕР»СЊРєРѕ РЅР°СЃС‚РѕСЏС‰РёРµ РЅРµРїРµСЂРµРІРµРґС‘РЅРЅС‹Рµ СЃС‚СЂРѕРєРё
	if (k && !tStr._miss[k] && /[\u0400-\u04FF]/.test(k)) {
		tStr.refreshKnownNames();
		if (tStr._knownOk !== false && !tStr._knownNames.has(k) && !tStr._learnedNames.has(k)) {
			tStr._miss[k] = 1;
			try { fs.appendFileSync(path.join(__dirname, 'untranslated.txt'), k + '\n'); } catch (e) {}
		}
	}
	return k;
}
tStr._miss = {};
// v2.0.4: РёР·РІРµСЃС‚РЅС‹Рµ РёРјРµРЅР° (СЃС‚Р°РЅС†РёРё Рё РєР°С‚РµРіРѕСЂРёРё) вЂ” С„РёР»СЊС‚СЂ Р¶СѓСЂРЅР°Р»Р° untranslated.txt.
// Р”РІР° РЅР°Р±РѕСЂР°: _knownNames вЂ” РёР· stations.json (РѕР±РЅРѕРІР»СЏРµС‚СЃСЏ РїРѕ РІСЂРµРјРµРЅРё С„Р°Р№Р»Р°),
// _learnedNames вЂ” РІС‹СѓС‡РµРЅРЅС‹Рµ РёР· РЅР°С‚РёРІРЅРѕРіРѕ СЃРїРёСЃРєР° В«РњРѕРё РІРµР±-СЂР°РґРёРѕВ» (Р¶РёРІСѓС‚ РїРѕСЃС‚РѕСЏРЅРЅРѕ,
// РїРµСЂРµС‡РёС‚С‹РІР°РЅРёРµ stations.json РёС… РЅРµ Р·Р°С‚РёСЂР°РµС‚).
tStr._knownNames = new Set();
tStr._learnedNames = new Set();
tStr._knownOk = null;
tStr._knownMtime = 0;
tStr.refreshKnownNames = function () {
	try {
		const st = fs.statSync(STATIONS_FILE);
		if (st.mtimeMs === tStr._knownMtime) return;
		const data = JSON.parse(fs.readFileSync(STATIONS_FILE, 'utf8') || '{}');
		const names = new Set();
		(data.categories || []).forEach(function (c) { if (c && c.label) names.add(String(c.label)); if (c && c.name) names.add(String(c.name)); });
		(data.stations || []).forEach(function (s) { if (s && s.name) names.add(String(s.name)); });
		['РР—РћР›РЇРўРћР ', 'Р‘РµР· РєР°С‚РµРіРѕСЂРёРё', 'Р’СЃРµ СЃС‚Р°РЅС†РёРё'].forEach(function (n) { names.add(n); });
		tStr._knownNames = names;
		tStr._knownMtime = st.mtimeMs;
		tStr._knownOk = true;
	} catch (e) {
		tStr._knownOk = false;
	}
};
tStr.learnKnownNames = function (items) {
	try {
		(Array.isArray(items) ? items : []).forEach(function (s) {
			if (s && s.name) tStr._learnedNames.add(String(s.name));
		});
	} catch (e) {}
};
RadioForMe.prototype.applyLanguage = function () {
	// v2.0: Р°РІС‚РѕРјР°С‚РёРєРё РЅРµС‚ вЂ” РїРѕ СѓРјРѕР»С‡Р°РЅРёСЋ English, СЏРІРЅС‹Р№ РІС‹Р±РѕСЂ РёР· РЅР°СЃС‚СЂРѕРµРє
	CURRENT_LANG = (this.config && String(this.config.ui_lang || '').toLowerCase() === 'ru') ? 'ru' : 'en';
	// v2.0.3: Р¶СѓСЂРЅР°Р» lang-debug.txt Р±РѕР»СЊС€Рµ РЅРµ РІРµРґС‘С‚СЃСЏ
};
function trUiconf(uiconf) {
	if (!uiconf || CURRENT_LANG !== 'en') return uiconf;
	const trItem = function (f) {
		if (!f || typeof f !== 'object') return;
		if (f.label) f.label = tStr(f.label);
		if (f.description) f.description = tStr(f.description);
		if (f.doc) f.doc = tStr(f.doc);
		if (f.saveButton && f.saveButton.label) f.saveButton.label = tStr(f.saveButton.label);
		if (Array.isArray(f.options)) f.options.forEach(function (o) { if (o && o.label) o.label = tStr(o.label); });
		if (f.value && f.value.label) f.value.label = tStr(f.value.label);
		if (Array.isArray(f.content)) f.content.forEach(trItem);
	};
	if (uiconf.name) uiconf.name = tStr(uiconf.name);
	if (uiconf.page && uiconf.page.label) uiconf.page.label = tStr(uiconf.page.label);
	if (uiconf.description) uiconf.description = tStr(uiconf.description);
	if (Array.isArray(uiconf.sections)) uiconf.sections.forEach(trItem);
	return uiconf;
}


module.exports = RadioForMe;

function RadioForMe(context) {
	this.context = context;
	this.commandRouter = context.coreCommand;
	this.logger = context.logger;
	this.config = {};
	try {
		fs.mkdirSync(IMAGES_DIR, { recursive: true });
	} catch (e) {}
}

RadioForMe.prototype.onVolumioStart = function () {
	try {
		const f = this.commandRouter.pluginManager.getConfigurationFile(this.context, 'config.json');
		this.config = JSON.parse(fs.readFileSync(f, 'utf8') || '{}');
	} catch (e) {
		this.config = {};
	}
	// v2.0: РїСЂРёРјРµРЅСЏРµРј СЏР·С‹Рє РґРѕ РїРµСЂРІС‹С… С‚РѕСЃС‚РѕРІ
	this.applyLanguage();
	return libQ.resolve();
};

RadioForMe.prototype.onStart = function () {
	this.commandRouter.volumioAddToBrowseSources(this.defineBrowseSources());
	// v1.7.2: РЅР°Р±Р»СЋРґРµРЅРёРµ Р·Р° РїР»РµРµСЂРѕРј (С€С‚СЂР°С„С‹ СЃС‚Р°РЅС†РёСЏРј) Рё РѕРєРЅРѕ РїСЂРѕСЃС‚РѕСЏ
	this.initPlayWatch();
	// v2.0.11: РїРµСЂРµС…РІР°С‚ РІРѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёСЏ вЂ” СЂР°СЃРїРѕР·РЅР°РІР°РЅРёРµ С‚Р°РїР° РїРѕ СЃС‚Р°РЅС†РёРё
	this.installPlayInterceptor();
	this.scheduleIdleCheck();
	return this.migrateSeed();
};

RadioForMe.prototype.onStop = function () {
	try {
		this.commandRouter.volumioRemoveToBrowseSources(ROOT);
	} catch (e) {}
	// v1.7.2: СЃРЅРёРјР°РµРј С‚Р°Р№РјРµСЂС‹ Рё РѕС‚РєР»СЋС‡Р°РµРј СЃР»РµР¶РµРЅРёРµ Р·Р° РїР»РµРµСЂРѕРј
	if (this._idleTimer) { try { clearTimeout(this._idleTimer); } catch (e) {} this._idleTimer = null; }
	if (this._stopTimer) { try { clearTimeout(this._stopTimer); } catch (e) {} this._stopTimer = null; }
	if (this._pendingFail) { try { clearTimeout(this._pendingFail.timer); } catch (e) {} this._pendingFail = null; }
	if (this._deadTimer) { try { clearTimeout(this._deadTimer); } catch (e) {} this._deadTimer = null; }
	this._playAttempt = null;
	if (this._sock) {
		try { this._sock.off('pushState', this._stateHandler); this._sock.close(); } catch (e) {}
		this._sock = null;
	}
	return libQ.resolve();
};

RadioForMe.prototype.getConfigurationFiles = function () {
	return ['config.json', 'UIConfig.json'];
};

// РЎРІРµР¶РёР№ РєРѕРЅС„РёРі СЃ РґРёСЃРєР°: РїРѕСЃР»Рµ В«РЎРѕС…СЂР°РЅРёС‚СЊВ» С„Р°Р№Р» РїРµСЂРµР·Р°РїРёСЃС‹РІР°РµС‚СЃСЏ
RadioForMe.prototype.readConfig = function () {
	try {
		const f = this.commandRouter.pluginManager.getConfigurationFile(this.context, 'config.json');
		return JSON.parse(fs.readFileSync(f, 'utf8') || '{}');
	} catch (e) {
		return {};
	}
};

// РЎС‚Р°Р±РёР»СЊРЅС‹Р№ id РїРѕР»СЏ РЅР°СЃС‚СЂРѕРµРє РґР»СЏ uri СЃС‚Р°РЅС†РёРё (Р±РµР· РєРѕР»Р»РёР·РёР№)
RadioForMe.prototype.encodeId = function (uri) {
	return 'cat_' + crypto.createHash('md5').update(String(uri)).digest('hex');
};

// РР· payload Р·РЅР°С‡РµРЅРёРµ РјРѕР¶РµС‚ РїСЂРёР№С‚Рё СЃС‚СЂРѕРєРѕР№ РёР»Рё РѕР±СЉРµРєС‚РѕРј {value, label}
RadioForMe.prototype.plainValue = function (v) {
	if (v && typeof v === 'object' && v.value !== undefined) return v.value;
	return v;
};

RadioForMe.prototype.toast = function (kind, msg) {
	try {
		this.commandRouter.pushToastMessage(kind, tStr('РњРѕРё СЂР°РґРёРѕ'), tStr(msg));
	} catch (e) {}
};

// РџСЂР°РІРёР»СЊРЅС‹Рµ РѕРєРѕРЅС‡Р°РЅРёСЏ: 1 СЃС‚Р°РЅС†РёСЏ, 2 СЃС‚Р°РЅС†РёРё, 5 СЃС‚Р°РЅС†РёР№
RadioForMe.prototype.stationWord = function (n) {
	const a = n % 10;
	const b = Math.floor((n % 100) / 10);
	if (a === 1 && b !== 1) return tStr('СЃС‚Р°РЅС†РёСЏ');
	if (a >= 2 && a <= 4 && b !== 1) return tStr('СЃС‚Р°РЅС†РёРё');
	return tStr('СЃС‚Р°РЅС†РёР№');
};

// РЎСЂР°РІРЅРµРЅРёРµ СЃС‚СЂРѕРє РїРѕ Р°Р»С„Р°РІРёС‚Сѓ (СЂСѓСЃСЃРєРёР№, Р±РµР· СѓС‡С‘С‚Р° СЂРµРіРёСЃС‚СЂР°)
RadioForMe.prototype.cmpRu = function (a, b) {
	const x = String(a || '').toLowerCase();
	const y = String(b || '').toLowerCase();
	if (x === y) return 0;
	try {
		const r = x.localeCompare(y, 'ru');
		if (r !== 0) return r;
	} catch (e) {}
	return x < y ? -1 : 1;
};

// ---------- Р›РѕРіРѕС‚РёРїС‹ ----------

// РРјСЏ С„Р°Р№Р»Р° Р»РѕРіРѕС‚РёРїР° Р±РµР· СЂР°СЃС€РёСЂРµРЅРёСЏ: С…СЌС€ РѕС‚ uri СЃС‚Р°РЅС†РёРё
RadioForMe.prototype.logoFileBase = function (uri) {
	return 'logo_' + crypto.createHash('md5').update(String(uri)).digest('hex');
};

// Р›РѕРєР°Р»СЊРЅС‹Р№ С„Р°Р№Р» Р»РѕРіРѕС‚РёРїР° (РїРµСЂРµР±РёСЂР°РµРј СЂР°СЃС€РёСЂРµРЅРёСЏ) РёР»Рё null
RadioForMe.prototype.localLogoFile = function (uri) {
	const base = this.logoFileBase(uri);
	for (let i = 0; i < LOGO_EXTS.length; i++) {
		const full = path.join(IMAGES_DIR, base + '.' + LOGO_EXTS[i]);
		try {
			if (fs.existsSync(full)) return full;
		} catch (e) {}
	}
	return null;
};

// РЎСЃС‹Р»РєР° РґР»СЏ albumart РІ СЌР»РµРјРµРЅС‚Р°С… СЃРїРёСЃРєР° РёР»Рё null
RadioForMe.prototype.volumioLogoUrl = function (uri) {
	const f = this.localLogoFile(uri);
	return f ? '/albumart?sourceicon=music_service/radio-for-me/images/' + path.basename(f) : null;
};

// ---------- Р СѓС‡РЅС‹Рµ Р»РѕРіРѕС‚РёРїС‹ ----------

// РЎРїРёСЃРѕРє С„Р°Р№Р»РѕРІ РєР°СЂС‚РёРЅРѕРє РІ РїР°РїРєРµ images (РїРѕ СЂР°СЃС€РёСЂРµРЅРёСЋ)
RadioForMe.prototype.imageFiles = function () {
	try {
		const exts = ['.png', '.ico', '.svg', '.jpg', '.jpeg', '.gif'];
		return fs.readdirSync(IMAGES_DIR)
			.filter(function (f) {
				const e = String(f).toLowerCase();
				return exts.some(function (x) { return e.slice(-x.length) === x; });
			})
			.sort();
	} catch (e) {
		return [];
	}
};

// Р›РѕРіРѕС‚РёРї РїРѕ РєРѕРґСѓ СЃС‚Р°РЅС†РёРё (РєР»СЋС‡ = encodeId(uri)) РёР»Рё null
RadioForMe.prototype.logoByEnc = function (enc) {
	const sd = this.loadData();
	const logos = (sd.logos && typeof sd.logos === 'object') ? sd.logos : {};
	const file = logos[String(enc || '')];
	if (!file) return null;
	const clean = String(file).trim().replace(/[^a-zA-Z0-9._-]/g, '');
	if (!clean || clean.indexOf('.') === -1) return null;
	try {
		if (!fs.existsSync(path.join(IMAGES_DIR, clean))) return null;
	} catch (e) {
		return null;
	}
	return '/albumart?sourceicon=music_service/radio-for-me/images/' + clean;
};

// РЎРѕС…СЂР°РЅРµРЅРёРµ Р»РѕРіРѕС‚РёРїРѕРІ РёР· РЅР°СЃС‚СЂРѕРµРє: payload { rl_logo_<РєРѕРґ>: "РёРјСЏ_С„Р°Р№Р»Р°.png" }
RadioForMe.prototype.saveLogos = function (payload) {
	const self = this;
	const defer = libQ.defer();
	try {
		const sd = self.loadData();
		sd.logos = (sd.logos && typeof sd.logos === 'object') ? sd.logos : {};
		let changed = 0;
		Object.keys(payload || {}).forEach(function (k) {
			if (String(k).indexOf('rl_logo_') !== 0) return;
			const enc = String(k).slice(8);
			if (!enc) return;
			const val = String(self.plainValue(payload[k]) || '').trim();
			const clean = val.replace(/[^a-zA-Z0-9._-]/g, '');
			if (!clean) {
				if (sd.logos[enc]) {
					delete sd.logos[enc];
					changed++;
				}
				return;
			}
			if (sd.logos[enc] !== clean) {
				sd.logos[enc] = clean;
				changed++;
			}
		});
		fs.writeFileSync(STATIONS_FILE, JSON.stringify(sd, null, 2));
		self.logger.info('[radio-for-me] СЃРѕС…СЂР°РЅРµРЅРѕ РїСЂРёРІСЏР·РѕРє Р»РѕРіРѕС‚РёРїРѕРІ: ' + changed);
		self.toast('success', tStr('Р›РѕРіРѕС‚РёРїС‹ СЃРѕС…СЂР°РЅРµРЅС‹. РћР±РЅРѕРІРёС‚Рµ СЃРїРёСЃРѕРє СЃС‚Р°РЅС†РёР№ (F5)'));
		defer.resolve({});
	} catch (e) {
		self.logger.error('[radio-for-me] saveLogos: ' + e.stack);
		self.toast('error', tStr('РћС€РёР±РєР° СЃРѕС…СЂР°РЅРµРЅРёСЏ Р»РѕРіРѕС‚РёРїРѕРІ'));
		defer.reject(e);
	}
	return defer.promise;
};


// РљР°СЂС‚РёРЅРєР° РєР°С‚РµРіРѕСЂРёРё: С„Р°Р№Р» РёР· РЅР°СЃС‚СЂРѕРµРє (catImages) РёР»Рё null
RadioForMe.prototype.catImageUrl = function (catId) {
	const sd = this.loadData();
	const imgs = (sd.catImages && typeof sd.catImages === 'object') ? sd.catImages : {};
	const file = imgs[String(catId || '')];
	if (!file) return null;
	const clean = String(file).trim().replace(/[^a-zA-Z0-9._-]/g, '');
	if (!clean || clean.indexOf('.') === -1) return null;
	try {
		if (!fs.existsSync(path.join(IMAGES_DIR, clean))) return null;
	} catch (e) {
		return null;
	}
	return '/albumart?sourceicon=music_service/radio-for-me/images/' + clean;
};

// РЎРѕС…СЂР°РЅРµРЅРёРµ РєР°СЂС‚РёРЅРѕРє РєР°С‚РµРіРѕСЂРёР№ РёР· РЅР°СЃС‚СЂРѕРµРє: payload { rl_catimg_<id>: "РёРјСЏ_С„Р°Р№Р»Р°.png" }
RadioForMe.prototype.saveCatImages = function (payload) {
	const self = this;
	const defer = libQ.defer();
	try {
		const sd = self.loadData();
		sd.catImages = (sd.catImages && typeof sd.catImages === 'object') ? sd.catImages : {};
		let changed = 0;
		Object.keys(payload || {}).forEach(function (k) {
			if (String(k).indexOf('rl_catimg_') !== 0) return;
			const cid = String(k).slice(10);
			if (!cid) return;
			const val = String(self.plainValue(payload[k]) || '').trim();
			const clean = val.replace(/[^a-zA-Z0-9._-]/g, '');
			if (!clean) {
				if (sd.catImages[cid]) {
					delete sd.catImages[cid];
					changed++;
				}
				return;
			}
			if (sd.catImages[cid] !== clean) {
				sd.catImages[cid] = clean;
				changed++;
			}
		});
		fs.writeFileSync(STATIONS_FILE, JSON.stringify(sd, null, 2));
		self.logger.info('[radio-for-me] СЃРѕС…СЂР°РЅРµРЅРѕ РєР°СЂС‚РёРЅРѕРє РєР°С‚РµРіРѕСЂРёР№: ' + changed);
		self.toast('success', tStr('РљР°СЂС‚РёРЅРєРё РєР°С‚РµРіРѕСЂРёР№ СЃРѕС…СЂР°РЅРµРЅС‹. РћР±РЅРѕРІРёС‚Рµ СЃРїРёСЃРѕРє (F5)'));
		defer.resolve({});
	} catch (e) {
		self.logger.error('[radio-for-me] saveCatImages: ' + e.stack);
		self.toast('error', tStr('РћС€РёР±РєР° СЃРѕС…СЂР°РЅРµРЅРёСЏ РєР°СЂС‚РёРЅРѕРє РєР°С‚РµРіРѕСЂРёР№'));
		defer.reject(e);
	}
	return defer.promise;
};

// v2.0: СЃРѕС…СЂР°РЅРµРЅРёРµ СЏР·С‹РєР° РёРЅС‚РµСЂС„РµР№СЃР° {ui_lang: ru|en}
RadioForMe.prototype.saveLanguage = function (payload) {
	const self = this;
	const defer = libQ.defer();
	try {
		let val = String(self.plainValue(payload.ui_lang) || '').toLowerCase();
		if (val !== 'ru' && val !== 'en') val = '';
		if (!val) {
			self.toast('info', tStr('Р’С‹Р±РµСЂРёС‚Рµ СЏР·С‹Рє: Р СѓСЃСЃРєРёР№ РёР»Рё English'));
			defer.resolve({});
			return defer.promise;
		}
		CURRENT_LANG = val;
		try {
			const f = self.commandRouter.pluginManager.getConfigurationFile(self.context, 'config.json');
			let cfg = {};
			try { cfg = JSON.parse(fs.readFileSync(f, 'utf8') || '{}'); } catch (e) {}
			cfg.ui_lang = val;
			fs.writeFileSync(f, JSON.stringify(cfg, null, 2) + '\n');
		} catch (e) {}
		self.config = self.config || {};
		self.config.ui_lang = val;
		self.toast('success', tStr('РЇР·С‹Рє СЃРѕС…СЂР°РЅС‘РЅ: ') + (val === 'en' ? 'English' : 'Р СѓСЃСЃРєРёР№') + tStr('. РћР±РЅРѕРІРёС‚Рµ СЃС‚СЂР°РЅРёС†Сѓ (F5), С‡С‚РѕР±С‹ РїРµСЂРµРІРµСЃС‚Рё РІСЃРµ СЃРµРєС†РёРё'));
		self.logger.info('[radio-for-me] СЏР·С‹Рє РёРЅС‚РµСЂС„РµР№СЃР°: ' + val);
		defer.resolve({});
	} catch (e) {
		self.logger.error('[radio-for-me] saveLanguage: ' + e.stack);
		self.toast('error', tStr('РћС€РёР±РєР° СЃРѕС…СЂР°РЅРµРЅРёСЏ СЏР·С‹РєР°'));
		defer.reject(e);
	}
	return defer.promise;
};
// v1.7.9: РїРµСЂРµР·Р°РїСѓСЃРє Volumio РёР· РЅР°СЃС‚СЂРѕРµРє (РґРІСѓС…С€Р°РіРѕРІРѕРµ РїРѕРґС‚РІРµСЂР¶РґРµРЅРёРµ)
RadioForMe.prototype.saveRestartCheck = function (payload) {
	const self = this;
	const defer = libQ.defer();
	try {
		const confirmOn = (payload && payload.rstart_confirm !== undefined) ? !!self.plainValue(payload.rstart_confirm) : false;
		if (!confirmOn) {
			self.toast('info', tStr('Р”Р»СЏ РїРµСЂРµР·Р°РїСѓСЃРєР° РІРєР»СЋС‡РёС‚Рµ РІС‹РєР»СЋС‡Р°С‚РµР»СЊ В«РџРѕРґС‚РІРµСЂР¶РґР°СЋ РїРµСЂРµР·Р°РїСѓСЃРєВ» Рё РЅР°Р¶РјРёС‚Рµ В«РЎРѕС…СЂР°РЅРёС‚СЊВ»'));
			defer.resolve({});
			return defer.promise;
		}
		self.toast('info', tStr('РџРµСЂРµР·Р°РїСѓСЃРє Volumio С‡РµСЂРµР· РЅРµСЃРєРѕР»СЊРєРѕ СЃРµРєСѓРЅРґ. Р’РѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёРµ Р±СѓРґРµС‚ РїСЂРµСЂРІР°РЅРѕ'));
		self.logger.info('[radio-for-me] РїРµСЂРµР·Р°РїСѓСЃРє Volumio Р·Р°РїСЂРѕС€РµРЅ РёР· РЅР°СЃС‚СЂРѕРµРє');
		setTimeout(function () {
			try {
				require('child_process').exec('sudo systemctl restart volumio');
			} catch (eE) {
				self.logger.error('[radio-for-me] РїРµСЂРµР·Р°РїСѓСЃРє РЅРµ СѓРґР°Р»СЃСЏ: ' + eE.message);
			}
		}, 5000);
		defer.resolve({});
	} catch (e) {
		self.logger.error('[radio-for-me] saveRestartCheck: ' + e.stack);
		self.toast('error', tStr('РћС€РёР±РєР° РїРµСЂРµР·Р°РїСѓСЃРєР°'));
		defer.reject(e);
	}
	return defer.promise;
};

// ---------- РљРѕРЅС„РёРіСѓСЂР°С†РёСЏ ----------
// ---------- РљРѕРЅС„РёРіСѓСЂР°С†РёСЏ ----------

RadioForMe.prototype.getUIConfig = function () {
	const self = this;
	const defer = libQ.defer();

	// v2.0: Р°РєС‚СѓР°Р»РёР·РёСЂСѓРµРј СЏР·С‹Рє РїРµСЂРµРґ РїРѕСЃС‚СЂРѕРµРЅРёРµРј СЃС‚СЂР°РЅРёС†С‹
	self.applyLanguage();

	let uiconf;
	try {
		uiconf = JSON.parse(fs.readFileSync(path.join(__dirname, 'UIConfig.json'), 'utf8'));
	} catch (e) {
		uiconf = {
			id: 'radio-for-me',
			name: 'РњРѕРё СЂР°РґРёРѕ',
			description: 'РљР°С‚РµРіРѕСЂРёРё СЂР°РґРёРѕСЃС‚Р°РЅС†РёР№ РїРѕРІРµСЂС… В«РњРѕРё РІРµР±-СЂР°РґРёРѕВ»',
			sections: []
		};
	}

	// Р—РЅР°С‡РµРЅРёСЏ РїРѕР»РµР№ СЃС‚Р°С‚РёС‡РµСЃРєРёС… СЃРµРєС†РёР№ РёРјРїРѕСЂС‚РµСЂР°
	if (uiconf.sections && uiconf.sections.length >= 4) {
		uiconf.sections[0].content[0].value = '';
		uiconf.sections[0].content[1].value = this.config.merge_mode === true;
		uiconf.sections[2].content[0].value = this.config.export_url || EXPORT_URL;
		uiconf.sections[2].content[1].value = this.config.archive_url || ARCHIVE_URL;
		// v1.6: СЃСЃС‹Р»РєР° РЅР° РїР»РµР№Р»РёСЃС‚ M3U вЂ” С‚РѕР»СЊРєРѕ РґР»СЏ С‡С‚РµРЅРёСЏ
		uiconf.sections[2].content.push({
			id: 'export_m3u_url',
			type: 'text',
			element: 'text',
			label: tStr('РџР»РµР№Р»РёСЃС‚ M3U (СЃС‚Р°РЅРґР°СЂС‚РЅС‹Р№ С„РѕСЂРјР°С‚ СЃ РєР°С‚РµРіРѕСЂРёСЏРјРё)'),
			description: M3U_URL
		});
	}

	// v1.7.11: СЃРµРєС†РёСЏ В«РСЃС‚РѕС‡РЅРёРє РІРѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёСЏВ» СѓРїСЂР°Р·РґРЅРµРЅР° вЂ” РІС‹Р±РѕСЂ РёСЃС‚РѕС‡РЅРёРєР°
	// С‚РµРїРµСЂСЊ РІ РІС‹РїР°РґР°СЋС‰РµРј СЃРїРёСЃРєРµ СЃРµРєС†РёРё В«Р’РѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ РёР· Р°СЂС…РёРІР°В»


	const data = this.loadData();

	// Р РµР·СѓР»СЊС‚Р°С‚С‹ РїРѕСЃР»РµРґРЅРёС… РѕРїРµСЂР°С†РёР№ вЂ” РёР· СЂР°СЃС€РёСЂРµРЅРЅС‹С… РґР°РЅРЅС‹С… (stations-data.json)
	let lastCheckInfo = tStr('РїСЂРѕРІРµСЂРѕРє РµС‰С‘ РЅРµ Р±С‹Р»Рѕ');
	let lastImportInfo = tStr('РёРјРїРѕСЂС‚РѕРІ РµС‰С‘ РЅРµ Р±С‹Р»Рѕ');
	try {
		const dd = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
		if (dd && dd.lastCheck) lastCheckInfo = String(dd.lastCheck);
		if (dd && dd.lastImport) lastImportInfo = String(dd.lastImport);
	} catch (e) {}

	this.getNativeStations().then(function (stations) {
		// РЎС‡С‘С‚С‡РёРєРё СЃС‚Р°РЅС†РёР№ РїРѕ РєР°С‚РµРіРѕСЂРёСЏРј вЂ” РµРґРёРЅС‹Р№ РёСЃС‚РѕС‡РЅРёРє РґР»СЏ РІСЃРµС… СЃРµРєС†РёР№
		const counts = {};
		stations.forEach(function (s) {
			const c = self.categoryOf(s.uri, data) || 'unsorted';
			counts[c] = (counts[c] || 0) + 1;
		});

				// СЃС‚Р°С‚РёС‡РµСЃРєРёРµ СЃРµРєС†РёРё РёРјРїРѕСЂС‚РµСЂР° РѕСЃС‚Р°СЋС‚СЃСЏ, Р±РёР±Р»РёРѕС‚РµС‡РЅС‹Рµ РґРѕРїРёСЃС‹РІР°СЋС‚СЃСЏ РїРѕСЃР»Рµ РЅРёС…

		// v1.7.0: РµРґРёРЅР°СЏ СЃРµРєС†РёСЏ В«РљР°С‚РµРіРѕСЂРёРёВ» вЂ” РґРѕР±Р°РІР»РµРЅРёРµ, РїРµСЂРµРёРјРµРЅРѕРІР°РЅРёРµ, СѓРґР°Р»РµРЅРёРµ
		const pcat = (data.pendingCatDelete && typeof data.pendingCatDelete === 'object') ? data.pendingCatDelete : {};
		const catOptions = [{ value: '', label: tStr('вЂ” РІС‹Р±РµСЂРёС‚Рµ вЂ”') }].concat(
			data.categories.slice().sort(function (a, b) { return self.cmpRu(a.label, b.label); }).map(function (c) {
				const n = counts[c.id] || 0;
				const mark = pcat[c.id] ? 'рџ—‘ ' : '';
				return { value: String(c.id || ''), label: mark + c.label + ' вЂ” ' + n + ' ' + self.stationWord(n) };
			})
		);
		catOptions.push({ value: '__new_cat__', label: tStr('вћ• РќРѕРІР°СЏ РєР°С‚РµРіРѕСЂРёСЏ') });
		uiconf.sections.push({
			id: 'radio_library_section_cats',
			element: 'section',
			label: tStr('РљР°С‚РµРіРѕСЂРёРё'),
			icon: 'fa fa-tags',
			description: tStr('Р”РѕР±Р°РІРёС‚СЊ: В«вћ• РќРѕРІР°СЏ РєР°С‚РµРіРѕСЂРёСЏВ» + РёРјСЏ. РџРµСЂРµРёРјРµРЅРѕРІР°С‚СЊ: РєР°С‚РµРіРѕСЂРёСЏ + РЅРѕРІРѕРµ РёРјСЏ. РЈРґР°Р»РёС‚СЊ: РєР°С‚РµРіРѕСЂРёСЏ + РїСѓСЃС‚РѕРµ РёРјСЏ + В«РџРѕРґС‚РІРµСЂР¶РґР°СЋ СѓРґР°Р»РµРЅРёРµВ», Р·Р°С‚РµРј В«РЎРѕС…СЂР°РЅРёС‚СЊВ» РµС‰С‘ СЂР°Р· РІ С‚РµС‡РµРЅРёРµ РјРёРЅСѓС‚С‹. РР—РћР›РЇРўРћР  СѓРґР°Р»РёС‚СЊ Рё РїРµСЂРµРёРјРµРЅРѕРІР°С‚СЊ РЅРµР»СЊР·СЏ; РєР°С‚РµРіРѕСЂРёРё СЃ РїСЂРёРІСЏР·Р°РЅРЅС‹РјРё СЃС‚Р°РЅС†РёСЏРјРё РЅРµ СѓРґР°Р»СЏСЋС‚СЃСЏ. РџРѕСЃР»Рµ РѕРїРµСЂР°С†РёРё РѕС‚РєСЂРѕР№С‚Рµ РЅР°СЃС‚СЂРѕР№РєРё Р·Р°РЅРѕРІРѕ (F5).'),
			content: [
				{
					id: 'combo_sel',
					type: 'select',
					element: 'select',
					label: tStr('РљР°С‚РµРіРѕСЂРёСЏ РёР»Рё РґРµР№СЃС‚РІРёРµ'),
					value: { value: '', label: tStr('вЂ” РІС‹Р±РµСЂРёС‚Рµ вЂ”') },
					options: catOptions
				},
				{
					id: 'combo_name',
					type: 'text',
					element: 'input',
					label: tStr('РќР°Р·РІР°РЅРёРµ (РЅРѕРІРѕРµ РёРјСЏ РёР»Рё РёРјСЏ РЅРѕРІРѕР№ РєР°С‚РµРіРѕСЂРёРё)'),
					value: ''
				},
				{
					id: 'combo_confirm',
					type: 'switch',
					element: 'switch',
					label: tStr('РџРѕРґС‚РІРµСЂР¶РґР°СЋ СѓРґР°Р»РµРЅРёРµ'),
					description: tStr('РўРѕР»СЊРєРѕ РґР»СЏ СѓРґР°Р»РµРЅРёСЏ РєР°С‚РµРіРѕСЂРёРё: РІС‹Р±РµСЂРёС‚Рµ РµС‘ РІ СЃРїРёСЃРєРµ РІС‹С€Рµ, РѕСЃС‚Р°РІСЊС‚Рµ В«РќР°Р·РІР°РЅРёРµВ» РїСѓСЃС‚С‹Рј Рё РЅР°Р¶РјРёС‚Рµ В«РЎРѕС…СЂР°РЅРёС‚СЊВ». Р—Р°С‚РµРј, РЅРµ РІС‹РєР»СЋС‡Р°СЏ РІС‹РєР»СЋС‡Р°С‚РµР»СЊ, РЅР°Р¶РјРёС‚Рµ В«РЎРѕС…СЂР°РЅРёС‚СЊВ» РµС‰С‘ СЂР°Р· РІ С‚РµС‡РµРЅРёРµ РјРёРЅСѓС‚С‹.'),
					value: false
				}
			],
			onSave: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'categoryComboSave' },
			saveButton: { label: tStr('РЎРѕС…СЂР°РЅРёС‚СЊ'), data: ['combo_sel', 'combo_name', 'combo_confirm'] }
		});

		// РЎРµРєС†РёСЏ РЅР°Р·РЅР°С‡РµРЅРёСЏ РєР°С‚РµРіРѕСЂРёР№
		const sec = {
			id: 'radio_library_section_assign',
			element: 'section',
			label: tStr('РќР°Р·РЅР°С‡РµРЅРёРµ РљР°С‚РµРіРѕСЂРёР№ Рё СѓРґР°Р»РµРЅРёРµ СЃС‚Р°РЅС†РёР№'),
			icon: 'fa fa-microphone',
			description: tStr('Р”Р»СЏ РєР°Р¶РґРѕР№ СЃС‚Р°РЅС†РёРё РІС‹Р±РµСЂРёС‚Рµ РєР°С‚РµРіРѕСЂРёСЋ Рё РЅР°Р¶РјРёС‚Рµ В«РЎРѕС…СЂР°РЅРёС‚СЊВ». Р”Р»СЏ СѓРґР°Р»РµРЅРёСЏ РїРѕРјРµС‚СЊС‚Рµ СЃС‚Р°РЅС†РёСЋ РїСѓРЅРєС‚РѕРј В«рџ—‘ РЈРґР°Р»РёС‚СЊ СЃС‚Р°РЅС†РёСЋВ» Рё РЅР°Р¶РјРёС‚Рµ В«РЎРѕС…СЂР°РЅРёС‚СЊВ», Р·Р°С‚РµРј РІРєР»СЋС‡РёС‚Рµ В«РџРѕРґС‚РІРµСЂР¶РґР°СЋ СѓРґР°Р»РµРЅРёРµВ» Рё РЅР°Р¶РјРёС‚Рµ В«РЎРѕС…СЂР°РЅРёС‚СЊВ» РµС‰С‘ СЂР°Р· РІ С‚РµС‡РµРЅРёРµ РјРёРЅСѓС‚С‹.'),
			content: [],
			onSave: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'saveCategories' },
			saveButton: { label: tStr('РЎРѕС…СЂР°РЅРёС‚СЊ'), data: [] }
		};

		if (!stations.length) {
			sec.content.push({
				id: 'rl_no_stations',
				type: 'text',
				element: 'text',
				label: 'Р’РЅРёРјР°РЅРёРµ',
				description: tStr('РЎС‚Р°РЅС†РёР№ РїРѕРєР° РЅРµС‚. Р”РѕР±Р°РІСЊС‚Рµ РёС… РІ СЂР°Р·РґРµР»Рµ В«РњРѕРё РІРµР±-СЂР°РґРёРѕВ» С‡РµСЂРµР· В«+В».')
			});
		} else {
			// v1.6.3: СЃРѕСЂС‚РёСЂРѕРІРєР° СЃС‚СЂРѕРє вЂ” РїРѕ РєР°С‚РµРіРѕСЂРёРё (Р°Р»С„Р°РІРёС‚), РІРЅСѓС‚СЂРё РєР°С‚РµРіРѕСЂРёРё вЂ” РїРѕ РЅР°Р·РІР°РЅРёСЋ;
			// В«Р‘РµР· РєР°С‚РµРіРѕСЂРёРёВ» вЂ” РІ РєРѕРЅС†Рµ СЃРїРёСЃРєР°
			const catLabelOf = function (st) {
				const c = self.categoryOf(st.uri, data) || 'unsorted';
				if (c === 'unsorted') return tStr('Р‘РµР· РєР°С‚РµРіРѕСЂРёРё');
				if (c === QUARANTINE_CAT_ID) return QUARANTINE_CAT;
				const cat = data.categories.filter(function (x) { return x.id === c; })[0];
				return cat ? cat.label : c;
			};
			stations.slice().sort(function (a, b) {
				const ca = catLabelOf(a);
				const cb = catLabelOf(b);
				const ga = (self.categoryOf(a.uri, data) || 'unsorted') === 'unsorted' ? 1 : 0;
				const gb = (self.categoryOf(b.uri, data) || 'unsorted') === 'unsorted' ? 1 : 0;
				if (ga !== gb) return ga - gb;
				const cc = self.cmpRu(ca, cb);
				if (cc !== 0) return cc;
				return self.cmpRu(a.name, b.name);
			}).forEach(function (s) {
				const options = [{ value: 'unsorted', label: 'Р‘РµР· РєР°С‚РµРіРѕСЂРёРё' }];
				data.categories.forEach(function (c) {
					options.push({ value: c.id, label: c.label });
				});
				// v1.6.3: РєР°С‚РµРіРѕСЂРёРё РІ РІС‹РїР°РґР°СЋС‰РµРј СЃРїРёСЃРєРµ вЂ” РїРѕ Р°Р»С„Р°РІРёС‚Сѓ (РР—РћР›РЇРўРћР  РІ РєРѕРЅС†Рµ)
				const rest = options.splice(1, options.length - 1);
				rest.sort(function (a, b) { return self.cmpRu(a.label, b.label); });
				options.push.apply(options, rest);
				// v1.6.3: РїСЃРµРІРґРѕРїСѓРЅРєС‚ СѓРґР°Р»РµРЅРёСЏ вЂ” РїРѕРјРµС‚РєР° СЃС‚Р°РЅС†РёРё, СѓРґР°Р»СЏРµС‚ РєРЅРѕРїРєР° СЃРµРєС†РёРё РЅРёР¶Рµ
				options.push({ value: '__delete__', label: tStr('рџ—‘ РЈРґР°Р»РёС‚СЊ СЃС‚Р°РЅС†РёСЋ') });

				let current = self.categoryOf(s.uri, data) || 'unsorted';
				let knownLabel = 'Р‘РµР· РєР°С‚РµРіРѕСЂРёРё';
				options.forEach(function (o) { if (o.value === current) knownLabel = o.label; });
				if (current !== 'unsorted' && knownLabel === 'Р‘РµР· РєР°С‚РµРіРѕСЂРёРё') current = 'unsorted';

				const fid = self.encodeId(s.uri);
				// v1.6.3: РїРѕРјРµС‡РµРЅРЅР°СЏ Рє СѓРґР°Р»РµРЅРёСЋ СЃС‚Р°РЅС†РёСЏ РїРѕРєР°Р·С‹РІР°РµС‚ РїСЃРµРІРґРѕРїСѓРЅРєС‚
				if (data.pendingDelete && data.pendingDelete[fid]) {
					current = '__delete__';
					knownLabel = tStr('рџ—‘ РЈРґР°Р»РёС‚СЊ СЃС‚Р°РЅС†РёСЋ');
				}
				sec.content.push({
					id: fid,
					type: 'select',
					element: 'select',
					label: s.name,
					value: { value: current, label: knownLabel },
					options: options
				});
				sec.saveButton.data.push(fid);
			});
		}

		// v1.6.4: РІС‹РєР»СЋС‡Р°С‚РµР»СЊ РїРѕРґС‚РІРµСЂР¶РґРµРЅРёСЏ СѓРґР°Р»РµРЅРёСЏ вЂ” РІРёРґРµРЅ РІСЃРµРіРґР°, РїРѕ СѓРјРѕР»С‡Р°РЅРёСЋ РІС‹РєР»СЋС‡РµРЅ
		sec.content.push({
			id: 'rl_del_confirm',
			type: 'switch',
			element: 'switch',
			label: tStr('РџРѕРґС‚РІРµСЂР¶РґР°СЋ СѓРґР°Р»РµРЅРёРµ'),
			description: tStr('РџРѕРјРµС‚РёС‚Рµ СЃС‚Р°РЅС†РёРё РїСѓРЅРєС‚РѕРј В«рџ—‘ РЈРґР°Р»РёС‚СЊ СЃС‚Р°РЅС†РёСЋВ» Рё РЅР°Р¶РјРёС‚Рµ В«РЎРѕС…СЂР°РЅРёС‚СЊВ». Р—Р°С‚РµРј РІРєР»СЋС‡РёС‚Рµ СЌС‚РѕС‚ РІС‹РєР»СЋС‡Р°С‚РµР»СЊ Рё РЅР°Р¶РјРёС‚Рµ В«РЎРѕС…СЂР°РЅРёС‚СЊВ» РµС‰С‘ СЂР°Р· РІ С‚РµС‡РµРЅРёРµ РјРёРЅСѓС‚С‹ вЂ” РїРѕРјРµС‡РµРЅРЅС‹Рµ СЃС‚Р°РЅС†РёРё Р±СѓРґСѓС‚ СѓРґР°Р»РµРЅС‹. РџРѕСЃР»Рµ СѓРґР°Р»РµРЅРёСЏ РІС‹РєР»СЋС‡РёС‚Рµ РµРіРѕ.'),
			value: false
		});
		sec.saveButton.data.push('rl_del_confirm');

		uiconf.sections.push(sec);

		// РЎРµРєС†РёСЏ В«Р›РѕРіРѕС‚РёРїС‹ СЃС‚Р°РЅС†РёР№В» вЂ” РІС‹Р±РѕСЂ С„Р°Р№Р»Р° РёР· РїР°РїРєРё images
		if (stations.length) {
			const files = self.imageFiles();
			const logoOptions = [{ value: '', label: tStr('вЂ” Р±РµР· Р»РѕРіРѕС‚РёРїР° вЂ”') }].concat(
				files.map(function (f) { return { value: f, label: f }; })
			);
			const logsec = {
				id: 'radio_library_section_logos',
				element: 'section',
				label: tStr('Р›РѕРіРѕС‚РёРїС‹ СЃС‚Р°РЅС†РёР№'),
				icon: 'fa fa-image',
				description: files.length
					? tStr('Р§С‚РѕР±С‹ РґРѕР±Р°РІРёС‚СЊ РЅРѕРІС‹Рµ Р»РѕРіРѕС‚РёРїС‹ СЃС‚Р°РЅС†РёР№, РїРѕР»РѕР¶РёС‚Рµ С„Р°Р№Р»С‹ PNG 1000Г—1000 РїРёРєСЃРµР»РµР№ РІ РєРѕСЂРµРЅСЊ USB-РЅРѕСЃРёС‚РµР»СЏ Рё РЅР°Р¶РјРёС‚Рµ В«Р’РѕСЃСЃС‚Р°РЅРѕРІРёС‚СЊВ»: РѕРЅРё РїРѕРїР°РґСѓС‚ РІ РїР°РїРєСѓ images РїР»Р°РіРёРЅР° (С„Р°Р№Р»С‹ СЃ СЃСѓС‰РµСЃС‚РІСѓСЋС‰РёРјРё РёРјРµРЅР°РјРё РЅРµ Р·Р°РјРµРЅСЏСЋС‚СЃСЏ). Р—Р°С‚РµРј РїСЂРёРІСЏР¶РёС‚Рµ С„Р°Р№Р»С‹ Рє СЃС‚Р°РЅС†РёСЏРј РІ СЃРїРёСЃРєР°С… РЅРёР¶Рµ Рё РЅР°Р¶РјРёС‚Рµ В«РЎРѕС…СЂР°РЅРёС‚СЊВ». В«Р‘РµР· Р»РѕРіРѕС‚РёРїР°В» вЂ” СѓР±СЂР°С‚СЊ СЂСѓС‡РЅРѕР№ Р»РѕРіРѕС‚РёРї.')
					: tStr('Р’ РїР°РїРєРµ images РїРѕРєР° РЅРµС‚ РєР°СЂС‚РёРЅРѕРє. Р§С‚РѕР±С‹ РґРѕР±Р°РІРёС‚СЊ РЅРѕРІС‹Рµ, РїРѕР»РѕР¶РёС‚Рµ С„Р°Р№Р»С‹ PNG 1000Г—1000 РїРёРєСЃРµР»РµР№ РІ РєРѕСЂРµРЅСЊ USB-РЅРѕСЃРёС‚РµР»СЏ Рё РЅР°Р¶РјРёС‚Рµ В«Р’РѕСЃСЃС‚Р°РЅРѕРІРёС‚СЊВ» РІ СЃРµРєС†РёРё В«Р’РѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ РёР· Р°СЂС…РёРІР°В».'),
				content: [],
				onSave: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'saveLogos' },
				saveButton: { label: tStr('РЎРѕС…СЂР°РЅРёС‚СЊ'), data: [] }
			};
			// v1.6.3: СЃРїРёСЃРѕРє Р»РѕРіРѕС‚РёРїРѕРІ РѕС‚СЃРѕСЂС‚РёСЂРѕРІР°РЅ РїРѕ РЅР°Р·РІР°РЅРёСЋ СЃС‚Р°РЅС†РёРё
			stations.slice().sort(function (a, b) { return self.cmpRu(a.name, b.name); }).forEach(function (s) {
				const fid = 'rl_logo_' + self.encodeId(s.uri);
				const cur = String((data.logos && data.logos[fid.slice(8)]) || '');
				let curLabel = tStr('вЂ” Р±РµР· Р»РѕРіРѕС‚РёРїР° вЂ”');
				if (cur) {
					const known = files.filter(function (f) { return f === cur; })[0];
					if (known) {
						curLabel = known;
					} else {
						logoOptions.push({ value: cur, label: cur + tStr(' (С„Р°Р№Р»Р° РЅРµС‚)') });
						curLabel = cur + tStr(' (С„Р°Р№Р»Р° РЅРµС‚)');
					}
				}
				logsec.content.push({
					id: fid,
					type: 'text',
					element: 'select',
					label: s.name,
					value: { value: cur, label: curLabel },
					options: logoOptions
				});
				logsec.saveButton.data.push(fid);
			});
			uiconf.sections.push(logsec);
		}

		// РЎРµРєС†РёСЏ В«РљР°СЂС‚РёРЅРєРё РєР°С‚РµРіРѕСЂРёР№В» вЂ” РІС‹Р±РѕСЂ С„Р°Р№Р»Р° РёР· РїР°РїРєРё images РґР»СЏ РїР»РёС‚РѕРє РІ СЃРµС‚РєРµ
		if (data.categories.length) {
			const files = self.imageFiles();
			const catOptions = [{ value: '', label: tStr('вЂ” Р±РµР· РєР°СЂС‚РёРЅРєРё вЂ”') }].concat(
				files.map(function (f) { return { value: f, label: f }; })
			);
			const cimg = (data.catImages && typeof data.catImages === 'object') ? data.catImages : {};
			const cimgsec = {
				id: 'radio_library_section_catimages',
				element: 'section',
				label: tStr('РљР°СЂС‚РёРЅРєРё РєР°С‚РµРіРѕСЂРёР№'),
				icon: 'fa fa-picture-o',
				description: files.length
					? tStr('Р’С‹Р±РµСЂРёС‚Рµ РєР°СЂС‚РёРЅРєСѓ РґР»СЏ РїР»РёС‚РєРё РєР°С‚РµРіРѕСЂРёРё РІ РІРёРґРµ В«РЎРµС‚РєР°В». В«Р‘РµР· РєР°СЂС‚РёРЅРєРёВ» вЂ” РІРµСЂРЅС‘С‚ РёРєРѕРЅРєСѓ РјРёРєСЂРѕС„РѕРЅР°. РР· РёРЅС‚РµСЂРЅРµС‚Р° РЅРёС‡РµРіРѕ РЅРµ СЃРєР°С‡РёРІР°РµС‚СЃСЏ.')
					: tStr('Р’ РїР°РїРєРµ images РїРѕРєР° РЅРµС‚ РєР°СЂС‚РёРЅРѕРє. РџРѕР»РѕР¶РёС‚Рµ С‚СѓРґР° С„Р°Р№Р»С‹ (png, ico, svg, jpg, gif) Рё Р·Р°Р№РґРёС‚Рµ РІ РЅР°СЃС‚СЂРѕР№РєРё РїР»Р°РіРёРЅР° Р·Р°РЅРѕРІРѕ.'),
				content: [],
				onSave: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'saveCatImages' },
				saveButton: { label: tStr('РЎРѕС…СЂР°РЅРёС‚СЊ'), data: [] }
			};
			const catsSorted = data.categories.slice().sort(function (a, b) {
				return self.cmpRu(a.label, b.label);
			});
			catsSorted.forEach(function (cat) {
				const fid = 'rl_catimg_' + cat.id;
				const cur = String(cimg[cat.id] || '');
				let curLabel = tStr('вЂ” Р±РµР· РєР°СЂС‚РёРЅРєРё вЂ”');
				if (cur) {
					const known = files.filter(function (f) { return f === cur; })[0];
					if (known) {
						curLabel = known;
					} else {
						catOptions.push({ value: cur, label: cur + tStr(' (С„Р°Р№Р»Р° РЅРµС‚)') });
						curLabel = cur + tStr(' (С„Р°Р№Р»Р° РЅРµС‚)');
					}
				}
				cimgsec.content.push({
					id: fid,
					type: 'text',
					element: 'select',
					label: cat.label,
					value: { value: cur, label: curLabel },
					options: catOptions
				});
				cimgsec.saveButton.data.push(fid);
			});
			uiconf.sections.push(cimgsec);
		}
		// v1.7.2: СЃРµРєС†РёСЏ В«РђРІС‚РѕРїСЂРѕРІРµСЂРєР° СЃС‚Р°РЅС†РёР№В» вЂ” РјРµС‚РѕРґС‹ Рё С‡РёСЃР»РѕРІС‹Рµ СѓСЃР»РѕРІРёСЏ
		const chk = self.readCheckCfg();
		const mkSel = function (id, label, desc, vals, cur, allLabel) {
			const options = vals.map(function (v) {
				return { value: String(v), label: (v === 0 && allLabel) ? allLabel : String(v) };
			});
			let curLabel = String(cur);
			options.forEach(function (o) { if (o.value === String(cur)) curLabel = o.label; });
			return {
				id: id,
				type: 'select',
				element: 'select',
				label: label,
				description: desc,
				value: { value: String(cur), label: curLabel },
				options: options
			};
		};
		uiconf.sections.push({
			id: 'radio_library_section_autocheck',
			element: 'section',
			label: tStr('РђРІС‚РѕРїСЂРѕРІРµСЂРєР° СЃС‚Р°РЅС†РёР№'),
			icon: 'fa fa-heartbeat',
			description: tStr('РџСЂРѕРІРµСЂРєР° Р¶РёРІРѕСЃС‚Рё Р±РµР· РЅР°РіСЂСѓР·РєРё РЅР° РїР»РµРµСЂ: РїРѕРІС‚РѕСЂРЅР°СЏ РЅРµСѓРґР°С‡Р° СЃС‚Р°РЅС†РёРё (СЃ РїСЂРѕРІРµСЂРєРѕР№ РёРЅС‚РµСЂРЅРµС‚Р°) РІРµРґС‘С‚ РІ РР—РћР›РЇРўРћР , РїСЂРѕРіРѕРЅ РїРѕ СЃРїРёСЃРєСѓ РїРѕСЃР»Рµ Р·Р°РіСЂСѓР·РєРё РёР»Рё РїРѕСЃР»Рµ РѕСЃС‚Р°РЅРѕРІР° РјСѓР·С‹РєРё (РѕРєРЅРѕ С‚РёС€РёРЅС‹), Р°РІС‚РѕРѕС‡РёСЃС‚РєР° РѕСЃРёСЂРѕС‚РµРІС€РёС… РїСЂРёРІСЏР·РѕРє. Р›РёСЃС‚Р°РЅРёРµ СЃРїРёСЃРєРѕРІ С€С‚СЂР°С„РѕРІ РЅРµ СЃРѕР·РґР°С‘С‚. РџСЂРѕРІРµСЂРєР° РѕР±СЂС‹РІР°РµС‚ СЃРѕРµРґРёРЅРµРЅРёРµ СЃСЂР°Р·Сѓ РїРѕСЃР»Рµ Р·Р°РіРѕР»РѕРІРєРѕРІ РѕС‚РІРµС‚Р° вЂ” СЌС„РёСЂ РЅРµ С‡РёС‚Р°РµС‚СЃСЏ.'),
			content: [
				{ id: 'chk_enabled', type: 'switch', element: 'switch', label: tStr('РђРІС‚РѕРїСЂРѕРІРµСЂРєР° РІРєР»СЋС‡РµРЅР°'), description: tStr('Р’С‹РєР»СЋС‡Р°С‚РµР»СЊ РІСЃРµР№ Р°РІС‚РѕРјР°С‚РёРєРё. Р СѓС‡РЅР°СЏ РєРЅРѕРїРєР° РїСЂРѕРІРµСЂРєРё РІ СЂР°Р·РґРµР»Рµ РёРјРїРѕСЂС‚Р° СЂР°Р±РѕС‚Р°РµС‚ РЅРµР·Р°РІРёСЃРёРјРѕ.'), value: !!chk.chk_enabled },
				{ id: 'chk_on_play', type: 'switch', element: 'switch', label: tStr('РќРµСѓРґР°С‡РЅС‹Рµ РІРєР»СЋС‡РµРЅРёСЏ СЃС‚Р°РЅС†РёР№'), description: tStr('РўРєРЅСѓР»Рё вЂ” РЅРµ Р·Р°РёРіСЂР°Р»Р°: РїСЂРѕР±СѓРµС‚СЃСЏ РёРЅС‚РµСЂРЅРµС‚. Р•СЃС‚СЊ СЃРµС‚СЊ вЂ” РїРѕРїС‹С‚РєР° С„РёРєСЃРёСЂСѓРµС‚СЃСЏ С‚РёС…Рѕ. РЎРЅРѕРІР° С‚РєРЅСѓР»Рё РІ С‚Сѓ Р¶Рµ СЃС‚Р°РЅС†РёСЋ РІ РїСЂРµРґРµР»Р°С… РѕРєРЅР° РїРѕРІС‚РѕСЂР° Рё РѕРїСЏС‚СЊ РЅРµ Р·Р°РёРіСЂР°Р»Р° вЂ” С€С‚СЂР°С„; РЅР°Р±СЂР°РЅ РїРѕСЂРѕРі вЂ” РР—РћР›РЇРўРћР . Р›РёСЃС‚Р°РЅРёРµ СЃРїРёСЃРєРѕРІ С€С‚СЂР°С„РѕРІ РЅРµ СЃРѕР·РґР°С‘С‚. Р—Р°РёРіСЂР°Р»Р° вЂ” С€С‚СЂР°С„С‹ РѕР±РЅСѓР»СЏСЋС‚СЃСЏ, РёР· РР—РћР›РЇРўРћР Рђ СЃС‚Р°РЅС†РёСЏ РІРѕР·РІСЂР°С‰Р°РµС‚СЃСЏ СЃСЂР°Р·Сѓ.'), value: !!chk.chk_on_play },
				{ id: 'chk_idle', type: 'switch', element: 'switch', label: tStr('РџСЂРѕРІРµСЂРєР° РІ РїСЂРѕСЃС‚РѕРµ РїРѕСЃР»Рµ Р·Р°РіСЂСѓР·РєРё'), description: tStr('Р•СЃР»Рё РїРѕСЃР»Рµ Р·Р°РіСЂСѓР·РєРё СЃРёСЃС‚РµРјС‹ РјСѓР·С‹РєСѓ РЅРµ РІРєР»СЋС‡РёР»Рё, РїР»Р°РіРёРЅ РїСЂРѕРіРѕРЅРёС‚ РїСЂРѕРІРµСЂРєСѓ РїРѕ СЃРїРёСЃРєСѓ: СЃРЅР°С‡Р°Р»Р° РР—РћР›РЇРўРћР , Р·Р°С‚РµРј РѕСЃС‚Р°Р»СЊРЅС‹Рµ. Р’РєР»СЋС‡РµРЅРёРµ РјСѓР·С‹РєРё РјРіРЅРѕРІРµРЅРЅРѕ РѕСЃС‚Р°РЅР°РІР»РёРІР°РµС‚ РїСЂРѕРіРѕРЅ.'), value: !!chk.chk_idle },
				{ id: 'chk_orphans', type: 'switch', element: 'switch', label: tStr('РђРІС‚РѕРѕС‡РёСЃС‚РєР° РѕСЃРёСЂРѕС‚РµРІС€РёС… РїСЂРёРІСЏР·РѕРє'), description: tStr('Р’ РєРѕРЅС†Рµ РїСЂРѕРіРѕРЅР° СѓРґР°Р»СЏСЋС‚СЃСЏ РїСЂРёРІСЏР·РєРё РєР°С‚РµРіРѕСЂРёР№ Рё Р»РѕРіРѕС‚РёРїРѕРІ, С‡СЊРёС… СЃС‚Р°РЅС†РёР№ Р±РѕР»СЊС€Рµ РЅРµС‚ РІ В«РњРѕРё РІРµР±-СЂР°РґРёРѕВ».'), value: !!chk.chk_orphans },
				mkSel('chk_strikes', tStr('РџРѕСЂРѕРі Р°СЂРµСЃС‚Р° (РЅРµСѓРґР°С‡ РґРѕ РР—РћР›РЇРўРћР Рђ)'), tStr('РЎРєРѕР»СЊРєРѕ РЅРµСѓРґР°С‡ РЅР°РєР°РїР»РёРІР°РµС‚СЃСЏ РґРѕ РїРµСЂРµРІРѕРґР° СЃС‚Р°РЅС†РёРё РІ РР—РћР›РЇРўРћР . Р‘РѕР»СЊС€Рµ вЂ” Р±РѕР»СЊС€Рµ РїСЂРѕС‰РµРЅРёСЏ С‚РѕРЅРЅРµР»СЏРј Рё РїР°СЂРєРёРЅРіР°Рј.'), [2, 3, 4, 5], chk.chk_strikes),
				mkSel('chk_idle_wait', tStr('РћРєРЅРѕ РїСЂРѕСЃС‚РѕСЏ РїРѕСЃР»Рµ Р·Р°РіСЂСѓР·РєРё (РјРёРЅСѓС‚)'), tStr('РЎРєРѕР»СЊРєРѕ РјРёРЅСѓС‚ С‚РёС€РёРЅС‹ РїРѕСЃР»Рµ СЃС‚Р°СЂС‚Р° СЃРёСЃС‚РµРјС‹ Р¶РґР°С‚СЊ РїРµСЂРµРґ С„РѕРЅРѕРІС‹Рј РїСЂРѕРіРѕРЅРѕРј. Р’РєР»СЋС‡РёС‚Рµ РјСѓР·С‹РєСѓ СЂР°РЅСЊС€Рµ вЂ” РѕРєРЅРѕ Р·Р°С…Р»РѕРїРЅРµС‚СЃСЏ Р±РµР· РїСЂРѕРіРѕРЅР°.'), [2, 3, 5, 10], chk.chk_idle_wait),
				mkSel('chk_timeout', tStr('РўР°Р№РјР°СѓС‚ РѕС‚РІРµС‚Р° РїРѕС‚РѕРєР° (СЃРµРєСѓРЅРґ)'), tStr('РЎРєРѕР»СЊРєРѕ Р¶РґР°С‚СЊ РѕС‚РІРµС‚Р° СЃРµСЂРІРµСЂР° СЃС‚Р°РЅС†РёРё РїСЂРё РїСЂРѕРІРµСЂРєРµ.'), [5, 8, 12], chk.chk_timeout),
				mkSel('chk_pause', tStr('РџР°СѓР·Р° РјРµР¶РґСѓ СЃС‚Р°РЅС†РёСЏРјРё (СЃРµРєСѓРЅРґ)'), tStr('РџР°СѓР·Р° РјРµР¶РґСѓ РїРѕСЃР»РµРґРѕРІР°С‚РµР»СЊРЅС‹РјРё РїСЂРѕРІРµСЂРєР°РјРё РІ РїСЂРѕРіРѕРЅРµ.'), [1, 2, 5], chk.chk_pause),
				mkSel('chk_limit', tStr('РњР°РєСЃРёРјСѓРј СЃС‚Р°РЅС†РёР№ Р·Р° РїСЂРѕРіРѕРЅ'), tStr('Р§С‚РѕР±С‹ РЅРµ СЂР°СЃС…РѕРґРѕРІР°С‚СЊ РјРѕР±РёР»СЊРЅС‹Р№ С‚СЂР°С„РёРє. 0 вЂ” РїСЂРѕРІРµСЂСЏС‚СЊ РІСЃРµ СЃС‚Р°РЅС†РёРё.'), [10, 25, 50, 0], chk.chk_limit, tStr('РІСЃРµ СЃС‚Р°РЅС†РёРё')),
				mkSel('chk_retap', tStr('РћРєРЅРѕ РїРѕРІС‚РѕСЂР° (РјРёРЅСѓС‚)'), tStr('РЎРєРѕР»СЊРєРѕ РјРёРЅСѓС‚ С‚Р°Рї РїРѕ С‚РѕР№ Р¶Рµ СЃС‚Р°РЅС†РёРё РїРѕСЃР»Рµ РµС‘ РЅРµСѓРґР°С‡Рё СЃС‡РёС‚Р°РµС‚СЃСЏ РїРѕРІС‚РѕСЂРЅС‹Рј: С‚РѕР»СЊРєРѕ РїРѕРІС‚РѕСЂРЅР°СЏ РЅРµСѓРґР°С‡Р° РґР°С‘С‚ С€С‚СЂР°С„. РџРµСЂРІР°СЏ вЂ” С‚РёС…Р°СЏ РїРѕРјРµС‚РєР° Р±РµР· С€С‚СЂР°С„Р°.'), [5, 15, 30, 60], chk.chk_retap),
				{ id: 'chk_after_stop', type: 'switch', element: 'switch', label: tStr('РџСЂРѕРІРµСЂРєР° РїРѕСЃР»Рµ РѕСЃС‚Р°РЅРѕРІРєРё РјСѓР·С‹РєРё'), description: tStr('РџР»Р°РіРёРЅ СѓСЃР»С‹С€Р°Р» РЅР°СЃС‚РѕСЏС‰РёР№ РѕСЃС‚Р°РЅРѕРІ РІРѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёСЏ (РЅРµ РїР°СѓР·Сѓ) вЂ” С‡РµСЂРµР· РѕРєРЅРѕ С‚РёС€РёРЅС‹ Р·Р°РїСѓСЃРєР°РµС‚СЃСЏ РїСЂРѕРіРѕРЅ РїРѕ СЃРїРёСЃРєСѓ: СѓРґРѕР±РЅРѕ, РєРѕРіРґР° РјСѓР·С‹РєР° РІС‹РєР»СЋС‡РµРЅР° РЅР° РІСЂРµРјСЏ СЂР°Р·РіРѕРІРѕСЂР° РёР»Рё СЃС‚РѕСЏРЅРєРё. Р’РєР»СЋС‡РµРЅРёРµ РјСѓР·С‹РєРё СЂР°РЅСЊС€Рµ РѕРєРЅР° РіР°СЃРёС‚ С‚Р°Р№РјРµСЂ Р±РµР· РїСЂРѕРіРѕРЅР°.'), value: !!chk.chk_after_stop },
				mkSel('chk_stop_wait', tStr('РћРєРЅРѕ С‚РёС€РёРЅС‹ РїРѕСЃР»Рµ РѕСЃС‚Р°РЅРѕРІР° (РјРёРЅСѓС‚)'), tStr('РЎРєРѕР»СЊРєРѕ РјРёРЅСѓС‚ С‚РёС€РёРЅС‹ РїРѕСЃР»Рµ РѕСЃС‚Р°РЅРѕРІР° РјСѓР·С‹РєРё Р¶РґР°С‚СЊ РїРµСЂРµРґ РїСЂРѕРіРѕРЅРѕРј. РџР°СѓР·Р° РѕСЃС‚Р°РЅРѕРІРѕРј РЅРµ СЃС‡РёС‚Р°РµС‚СЃСЏ вЂ” С‚РѕР»СЊРєРѕ РЅР°СЃС‚РѕСЏС‰РёР№ РѕСЃС‚Р°РЅРѕРІ РїРѕС‚РѕРєР°.'), [5, 10, 15, 30], chk.chk_stop_wait),
				{ id: 'chk_probe_url', type: 'text', element: 'input', label: tStr('РџСЂРѕР±РЅС‹Р№ Р°РґСЂРµСЃ РґР»СЏ РїСЂРѕРІРµСЂРєРё РёРЅС‚РµСЂРЅРµС‚Р°'), description: tStr('Р›СЋР±РѕР№ URL, РєРѕС‚РѕСЂС‹Р№ РѕС‚РІРµС‡Р°РµС‚ Р±С‹СЃС‚СЂРѕ. РњРµРЅСЏС‚СЊ СЃС‚РѕРёС‚, С‚РѕР»СЊРєРѕ РµСЃР»Рё СЃРµС‚СЊ Р±Р»РѕРєРёСЂСѓРµС‚ РґРµС„РѕР»С‚РЅС‹Р№ Р°РґСЂРµСЃ.'), value: String(chk.chk_probe_url || '') }
			],
			onSave: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'autoCheckSave' },
			saveButton: { label: tStr('РЎРѕС…СЂР°РЅРёС‚СЊ'), data: ['chk_enabled', 'chk_on_play', 'chk_idle', 'chk_orphans', 'chk_strikes', 'chk_idle_wait', 'chk_timeout', 'chk_pause', 'chk_limit', 'chk_retap', 'chk_stop_wait', 'chk_after_stop', 'chk_probe_url'] }
		});

		// v1.7.9: СЃРµРєС†РёСЏ В«РћР±СЃР»СѓР¶РёРІР°РЅРёРµВ» вЂ” РїРµСЂРµР·Р°РїСѓСЃРє Volumio СЃ РїРѕРґС‚РІРµСЂР¶РґРµРЅРёРµРј
		uiconf.sections.push({
			id: 'radio_library_section_maint',
			element: 'section',
			label: 'РћР±СЃР»СѓР¶РёРІР°РЅРёРµ',
			icon: 'fa fa-power-off',
			description: tStr('РџРµСЂРµР·Р°РїСѓСЃРє СЃР»СѓР¶Р±С‹ Volumio Р±РµР· С‚РµСЂРјРёРЅР°Р»Р°: РІРєР»СЋС‡РёС‚Рµ РІС‹РєР»СЋС‡Р°С‚РµР»СЊ Рё РЅР°Р¶РјРёС‚Рµ В«РЎРѕС…СЂР°РЅРёС‚СЊВ». Р РµСЃС‚Р°СЂС‚ РїСЂРµСЂРІС‘С‚ РІРѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёРµ; РёРЅС‚РµСЂС„РµР№СЃ РѕР¶РёРІС‘С‚ СЃР°Рј С‡РµСЂРµР· 20вЂ“40 СЃРµРєСѓРЅРґ.'),
			content: [
				{ id: 'rstart_confirm', type: 'switch', element: 'switch', label: tStr('РџРѕРґС‚РІРµСЂР¶РґР°СЋ РїРµСЂРµР·Р°РїСѓСЃРє'), description: tStr('РџРѕСЃР»Рµ СЃРѕС…СЂР°РЅРµРЅРёСЏ СЂРµСЃС‚Р°СЂС‚ РїСЂРѕРёР·РѕР№РґС‘С‚ С‡РµСЂРµР· 5 СЃРµРєСѓРЅРґ. РџСЂРё СЃР»РµРґСѓСЋС‰РµРј РѕС‚РєСЂС‹С‚РёРё РЅР°СЃС‚СЂРѕРµРє РІС‹РєР»СЋС‡Р°С‚РµР»СЊ РІРµСЂРЅРёС‚Рµ РІ РІС‹РєР»СЋС‡РµРЅРЅРѕРµ СЃРѕСЃС‚РѕСЏРЅРёРµ.'), value: false }
			],
			onSave: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'saveRestartCheck' },
			saveButton: { label: tStr('РЎРѕС…СЂР°РЅРёС‚СЊ'), data: ['rstart_confirm'] }
		});

		// v2.0: СЃРµРєС†РёСЏ В«РЇР·С‹Рє РёРЅС‚РµСЂС„РµР№СЃР°В» вЂ” РїРѕ СѓРјРѕР»С‡Р°РЅРёСЋ English, РІС‹Р±РѕСЂ СЃРѕС…СЂР°РЅСЏРµС‚СЃСЏ
		uiconf.sections.push({
			id: 'radio_library_section_lang',
			element: 'section',
			label: tStr('РЇР·С‹Рє РёРЅС‚РµСЂС„РµР№СЃР°'),
			icon: 'fa fa-language',
			description: tStr('РџРѕ СѓРјРѕР»С‡Р°РЅРёСЋ вЂ” English. Р’С‹Р±РµСЂРёС‚Рµ СЏР·С‹Рє Рё РЅР°Р¶РјРёС‚Рµ В«РЎРѕС…СЂР°РЅРёС‚СЊВ», Р·Р°С‚РµРј РѕР±РЅРѕРІРёС‚Рµ СЃС‚СЂР°РЅРёС†Сѓ (F5).'),
			content: [
				{
					id: 'ui_lang',
					type: 'select',
					element: 'select',
					label: tStr('РЇР·С‹Рє РёРЅС‚РµСЂС„РµР№СЃР°'),
					value: { value: CURRENT_LANG, label: CURRENT_LANG === 'en' ? 'English' : 'Р СѓСЃСЃРєРёР№' },
					options: [
						{ value: 'ru', label: 'Р СѓСЃСЃРєРёР№' },
						{ value: 'en', label: 'English' }
					]
				}
			],
			onSave: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'saveLanguage' },
			saveButton: { label: 'РЎРѕС…СЂР°РЅРёС‚СЊ', data: ['ui_lang'] }
		});

		// v1.7.0: В«Рћ РїР»Р°РіРёРЅРµВ» вЂ” РІ СЃР°РјРѕРј РєРѕРЅС†Рµ СЃРїРёСЃРєР° СЃРµРєС†РёР№, СЃ РІРµСЂСЃРёРµР№ Рё РґР°С‚РѕР№ СЂРµР»РёР·Р°
		const relDate = PLUGIN_RELEASE_DATE.split('-').reverse().join('.');

		// v2.0.6: СЃРµРєС†РёСЏ В«РћР±РЅРѕРІР»РµРЅРёСЏВ» вЂ” РїРµСЂРµРґ В«Рћ РїР»Р°РіРёРЅРµВ»
		const upInfo = (function () {
			try {
				const f = self.commandRouter.pluginManager.getConfigurationFile(self.context, 'config.json');
				const cfg = JSON.parse(fs.readFileSync(f, 'utf8') || '{}');
				return (cfg && cfg.upd_github && cfg.upd_github.version) ? cfg.upd_github : null;
			} catch (e) { return null; }
		})();
		const upNote = upInfo
			? tStr('РќР° GitHub: ') + upInfo.version + (upInfo.date ? tStr(' РѕС‚ ') + upInfo.date.split('-').reverse().join('.') : '')
			: tStr('РµС‰С‘ РЅРµ РїСЂРѕРІРµСЂСЏР»Рё');
		uiconf.sections.push({
			id: 'radio_library_section_updates',
			element: 'section',
			label: tStr('РћР±РЅРѕРІР»РµРЅРёСЏ'),
			icon: 'fa fa-refresh',
			description: tStr('РћР±РЅРѕРІР»РµРЅРёРµ РёР· GitHub Р·Р°РјРµРЅСЏРµС‚ С‚РѕР»СЊРєРѕ С„Р°Р№Р»С‹ РєРѕРґР°: СЃС‚Р°РЅС†РёРё, РєР°С‚РµРіРѕСЂРёРё, Р»РѕРіРѕС‚РёРїС‹ Рё РЅР°СЃС‚СЂРѕР№РєРё РЅРµ Р·Р°С‚СЂР°РіРёРІР°СЋС‚СЃСЏ. В«РџСЂРѕРІРµСЂРёС‚СЊ РѕР±РЅРѕРІР»РµРЅРёСЏВ» РїРѕРєР°Р·С‹РІР°РµС‚ РѕР±Рµ РІРµСЂСЃРёРё вЂ” Р»РѕРєР°Р»СЊРЅСѓСЋ Рё РЅР° GitHub СЃ РґР°С‚РѕР№ СЂРµР»РёР·Р°, В«РћР±РЅРѕРІРёС‚СЊВ» вЂ” СЃРѕС…СЂР°РЅСЏРµС‚ РїСЂРµР¶РЅРёРµ С„Р°Р№Р»С‹ РєРѕРґР° РІ .bak-РєРѕРїРёРё Рё Р·Р°РјРµРЅСЏРµС‚ С„Р°Р№Р»С‹ РєРѕРґР°; Р·Р°С‚РµРј РїРµСЂРµР·Р°РїСѓСЃС‚РёС‚Рµ Volumio РІ СЃРµРєС†РёРё В«РћР±СЃР»СѓР¶РёРІР°РЅРёРµВ».'),
			content: [
				{ id: 'upd_local_ver', type: 'text', element: 'text', label: tStr('РЈСЃС‚Р°РЅРѕРІР»РµРЅР°'), description: PLUGIN_VERSION + tStr(' РѕС‚ ') + relDate },
				{ id: 'upd_github_ver', type: 'text', element: 'text', label: tStr('РќР° GitHub'), description: upNote },
				{ id: 'upd_check_btn', type: 'button', element: 'button', label: tStr('РџСЂРѕРІРµСЂРёС‚СЊ РѕР±РЅРѕРІР»РµРЅРёСЏ'), value: tStr('РџСЂРѕРІРµСЂРёС‚СЊ РѕР±РЅРѕРІР»РµРЅРёСЏ'), onClick: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'checkUpdates' } },
				{ id: 'upd_install_btn', type: 'button', element: 'button', label: tStr('РћР±РЅРѕРІРёС‚СЊ'), value: tStr('РћР±РЅРѕРІРёС‚СЊ'), onClick: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'updateNow' } }
			]
		});
		uiconf.sections.push({
			id: 'radio_library_section_info',
			element: 'section',
			label: 'Рћ РїР»Р°РіРёРЅРµ вЂ” ' + PLUGIN_VERSION + ' (' + relDate + ')',
			icon: 'fa fa-info-circle',
			description: tStr('РЎС‚Р°РЅС†РёРё С…СЂР°РЅСЏС‚СЃСЏ РІ РЅР°С‚РёРІРЅС‹С… В«РњРѕРё РІРµР±-СЂР°РґРёРѕВ». РЈРїСЂР°РІР»РµРЅРёРµ РєР°С‚РµРіРѕСЂРёСЏРјРё вЂ” СЃРµРєС†РёСЏ В«РљР°С‚РµРіРѕСЂРёРёВ», РЅР°Р·РЅР°С‡РµРЅРёСЏ Рё СѓРґР°Р»РµРЅРёРµ СЃС‚Р°РЅС†РёР№ вЂ” СЃРµРєС†РёСЏ В«РќР°Р·РЅР°С‡РµРЅРёРµ РљР°С‚РµРіРѕСЂРёР№ Рё СѓРґР°Р»РµРЅРёРµ СЃС‚Р°РЅС†РёР№В». РџРѕСЃР»Рµ РєР°Р¶РґРѕР№ РѕРїРµСЂР°С†РёРё Р·Р°Р№РґРёС‚Рµ РІ РЅР°СЃС‚СЂРѕР№РєРё Р·Р°РЅРѕРІРѕ (F5), С‡С‚РѕР±С‹ СѓРІРёРґРµС‚СЊ СЃРІРµР¶РёРµ СЃРїРёСЃРєРё.'),
			content: [
				{ id: 'radio_library_info_0', type: 'text', element: 'text', label: 'Р’РµСЂСЃРёСЏ', description: PLUGIN_VERSION + tStr(' РѕС‚ ') + relDate },
				{ id: 'radio_library_info_1', type: 'text', element: 'text', label: tStr('РЎС‚Р°РЅС†РёР№ РІ Р±Р°Р·Рµ'), description: String(stations.length) },
				{ id: 'radio_library_info_2', type: 'text', element: 'text', label: 'РљР°С‚РµРіРѕСЂРёР№', description: String(data.categories.length) },
				{ id: 'radio_library_info_3', type: 'text', element: 'text', label: tStr('РЎРїРёСЃРѕРє РєР°С‚РµРіРѕСЂРёР№'), description: data.categories.map(function (c) { return c.label; }).join(', ') || tStr('РЅРµС‚') },
				{ id: 'radio_library_info_4', type: 'text', element: 'text', label: tStr('РџРѕСЃР»РµРґРЅСЏСЏ РїСЂРѕРІРµСЂРєР°'), description: lastCheckInfo },
				{ id: 'radio_library_info_5', type: 'text', element: 'text', label: tStr('РџРѕСЃР»РµРґРЅРёР№ РёРјРїРѕСЂС‚'), description: lastImportInfo }
			]
		});

		// v1.6.3: РЅР°Р·РІР°РЅРёСЏ СЃРµРєС†РёР№ Рё РєРЅРѕРїРѕРє Р·Р°РґР°С‘Рј РІ СЂР°РЅС‚Р°Р№РјРµ вЂ” UIConfig.json РЅРµ С‚СЂРѕРіР°РµРј
		try {
			uiconf.sections.forEach(function (secR) {
				if (!secR) return;
				let blob = '';
				try { blob = JSON.stringify(secR); } catch (e) {}
				// v1.7.5: РїРёРєС‚РѕРіСЂР°РјРјС‹ СЃС‚Р°С‚РёС‡РµСЃРєРёС… СЃРµРєС†РёР№ вЂ” РІ UIConfig.json РёС… РЅРµ Р±С‹Р»Рѕ;
				// РїРѕРґР±РёСЂР°РµРј РїРѕ РјРµС‚РѕРґСѓ СЃРµРєС†РёРё, РѕСЃС‚Р°Р»СЊРЅС‹Рј вЂ” РЅРµР№С‚СЂР°Р»СЊРЅР°СЏ С€РµСЃС‚РµСЂС‘РЅРєР°
				// v1.7.5b: РёРєРѕРЅРєР° РІ UIConfig.json РјРѕРіР»Р° РїСЂРёР№С‚Рё Р±РµР· РїСЂРµС„РёРєСЃР° В«fa В» вЂ”
				// С‚Р°РєРѕР№ РєР»Р°СЃСЃ РЅРµ РѕС‚СЂРёСЃРѕРІС‹РІР°РµС‚СЃСЏ; РґРѕРїРѕР»РЅСЏРµРј РїСЂРµС„РёРєСЃ, РµСЃР»Рё РµРіРѕ РЅРµС‚
				if (secR.icon && String(secR.icon).indexOf('fa ') !== 0) { secR.icon = 'fa ' + secR.icon; }
				else if (!secR.icon) {
					if (blob.indexOf('savePlaylist') !== -1) secR.icon = 'fa fa-download';
					else if (blob.indexOf('checkExisting') !== -1) secR.icon = 'fa fa-check-circle-o';
					else if (blob.indexOf('exportList') !== -1) secR.icon = 'fa fa-upload';
					else if (blob.indexOf('restoreLibrary') !== -1) secR.icon = 'fa fa-undo';
					else secR.icon = 'fa fa-cog';
				}
				if (blob.indexOf('exportList') !== -1) {
					secR.label = tStr('Р­РєСЃРїРѕСЂС‚РёСЂРѕРІР°С‚СЊ Play-List Рё Backup');
					secR.description = tStr('РЎРѕР·РґР°С‘С‚ РїР»РµР№Р»РёСЃС‚ M3U, JSON-РІС‹РіСЂСѓР·РєСѓ Рё ZIP-Р°СЂС…РёРІ: СЃС‚Р°РЅС†РёРё В«РњРћР Р РђР”РРћВ», РєР°С‚РµРіРѕСЂРёРё, Р»РѕРіРѕС‚РёРїС‹, СЂРµР·РµСЂРІС‹ Рё РЅР°СЃС‚СЂРѕР№РєРё. РЎСЃС‹Р»РєРё РЅР° С„Р°Р№Р»С‹ вЂ” РІ РїРѕР»СЏС… РЅРёР¶Рµ, РёС… РјРѕР¶РЅРѕ РѕС‚РєСЂС‹С‚СЊ Рё СЃРѕС…СЂР°РЅРёС‚СЊ.');
					(secR.content || []).forEach(function (it) {
						if (it && it.element === 'button') {
							it.value = tStr('Р­РєСЃРїРѕСЂС‚');
							if ('label' in it) it.label = tStr('Р­РєСЃРїРѕСЂС‚');
						}
					});
				}
				if (blob.indexOf('restoreLibrary') !== -1) {
					secR.label = tStr('Р’РѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ РёР· Р°СЂС…РёРІР°');
					secR.description = tStr('Р’РѕР·РІСЂР°С‰Р°РµС‚ СЃРЅРёРјРѕРє Р±РёР±Р»РёРѕС‚РµРєРё РёР· ZIP-Р°СЂС…РёРІР° СЌРєСЃРїРѕСЂС‚Р°: СЃС‚Р°РЅС†РёРё В«РњРћР Р РђР”РРћВ», РєР°С‚РµРіРѕСЂРёРё, Р»РѕРіРѕС‚РёРїС‹, СЂРµР·РµСЂРІС‹ Рё РЅР°СЃС‚СЂРѕР№РєРё. Р’СЃС‚Р°РІСЊС‚Рµ USB-РЅРѕСЃРёС‚РµР»СЊ СЃ Р°СЂС…РёРІРѕРј вЂ” РѕРЅ РїРѕСЏРІРёС‚СЃСЏ РІ СЃРїРёСЃРєРµ РёСЃС‚РѕС‡РЅРёРєРѕРІ (РёР»Рё РЅР°Р¶РјРёС‚Рµ В«РџРѕРёСЃРєВ»), РІС‹Р±РµСЂРёС‚Рµ РёСЃС‚РѕС‡РЅРёРє Рё РЅР°Р¶РјРёС‚Рµ В«Р’РѕСЃСЃС‚Р°РЅРѕРІРёС‚СЊВ». РђСЂС…РёРІ СЃРѕР·РґР°С‘С‚СЃСЏ РєРЅРѕРїРєРѕР№ В«Р­РєСЃРїРѕСЂС‚В» Рё СЃР°Рј Р·Р°РїРёСЃС‹РІР°РµС‚СЃСЏ РЅР° РІСЃРµ РїРѕРґРєР»СЋС‡С‘РЅРЅС‹Рµ РЅРѕСЃРёС‚РµР»Рё (radio-images-backup.zip РІ РєРѕСЂРЅРµ). РўРµРєСѓС‰РµРµ СЃРѕСЃС‚РѕСЏРЅРёРµ Р±РёР±Р»РёРѕС‚РµРєРё РїРµСЂРµРґ РІРѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµРј СЃРѕС…СЂР°РЅСЏРµС‚СЃСЏ РІ СЂРµР·РµСЂРІРЅС‹Рµ РєРѕРїРёРё .bak. РџРѕРґСЂРѕР±РЅРѕСЃС‚Рё РѕРїРµСЂР°С†РёР№ вЂ” РІ С„Р°Р№Р»Рµ restore-report.txt РІ РїР°РїРєРµ РїР»Р°РіРёРЅР°. РџРѕСЃР»Рµ В«РџРѕРёСЃРєВ» РѕР±РЅРѕРІРёС‚Рµ СЃС‚СЂР°РЅРёС†Сѓ (F5), С‡С‚РѕР±С‹ РЅРѕРІС‹Рµ РёСЃС‚РѕС‡РЅРёРєРё РїРѕСЏРІРёР»РёСЃСЊ РІ СЃРїРёСЃРєРµ.');
					(secR.content || []).forEach(function (it) {
						if (it && it.element === 'button') {
							it.value = tStr('Р’РѕСЃСЃС‚Р°РЅРѕРІРёС‚СЊ');
							if ('label' in it) it.label = tStr('Р’РѕСЃСЃС‚Р°РЅРѕРІРёС‚СЊ');
						}
					});
					// v1.7.12: РєРЅРѕРїРєР° В«Р’РѕСЃСЃС‚Р°РЅРѕРІРёС‚СЊВ» вЂ” СЃРµРєС†РёРѕРЅРЅР°СЏ (РІРЅРёР·Сѓ СЃРµРєС†РёРё),
					// РµС‘ РЅР°Р¶Р°С‚РёРµ РѕС‚РїСЂР°РІР»СЏРµС‚ Рё РІС‹Р±СЂР°РЅРЅРѕРµ Р·РЅР°С‡РµРЅРёРµ СЃРїРёСЃРєР° РёСЃС‚РѕС‡РЅРёРєРѕРІ
					for (let bi = secR.content.length - 1; bi >= 0; bi--) {
						if (secR.content[bi] && secR.content[bi].element === 'button') secR.content.splice(bi, 1);
					}
					const srcs = self.scanArchiveSources();
					let savedId = '';
					try { savedId = String(self.readConfig().restore_source_id || ''); } catch (eS2) {}
					const srcOpts = [];
					let curOpt = { value: '', label: srcs.length ? tStr('вЂ” РІС‹Р±РµСЂРёС‚Рµ РёСЃС‚РѕС‡РЅРёРє вЂ”') : tStr('вЂ” Р°СЂС…РёРІРѕРІ РЅРµС‚: РІСЃС‚Р°РІСЊС‚Рµ РЅРѕСЃРёС‚РµР»СЊ Рё РЅР°Р¶РјРёС‚Рµ В«РџРѕРёСЃРєВ» вЂ”') };
					for (let si = 0; si < srcs.length; si++) {
						srcOpts.push({ value: srcs[si].id, label: srcs[si].label });
						if (srcs[si].id === savedId) curOpt = { value: srcs[si].id, label: srcs[si].label };
					}
					secR.content.push({
						id: 'rl_restore_source',
						type: 'select',
						element: 'select',
						label: tStr('РСЃС‚РѕС‡РЅРёРє Р°СЂС…РёРІР°'),
						value: curOpt,
						options: [curOpt].concat(srcOpts.filter(function (o) { return o.value !== curOpt.value; }))
					});
					secR.onSave = { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'restoreLibrary' };
					secR.saveButton = { label: tStr('Р’РѕСЃСЃС‚Р°РЅРѕРІРёС‚СЊ'), data: ['rl_restore_source'] };
					secR.content.push({
						id: 'rl_rescan_btn',
						type: 'button',
						element: 'button',
						label: tStr('РџРѕРёСЃРє'),
						value: tStr('РџРѕРёСЃРє'),
						onClick: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'rescanArchiveSources' }
					});
				}
			});
		} catch (eRen) {}
		defer.resolve(trUiconf(uiconf));
	}).fail(function () {
		defer.resolve(trUiconf(uiconf));
	});

	return defer.promise;
};

// ---------- РњРµС‚РѕРґС‹ СЃРѕС…СЂР°РЅРµРЅРёСЏ ----------

// v1.7.0: РµРґРёРЅРѕРµ СЃРѕС…СЂР°РЅРµРЅРёРµ СЃРµРєС†РёРё В«РљР°С‚РµРіРѕСЂРёРёВ» (РґРѕР±Р°РІР»РµРЅРёРµ / РїРµСЂРµРёРјРµРЅРѕРІР°РЅРёРµ / СѓРґР°Р»РµРЅРёРµ)
// payload: {combo_sel, combo_name, combo_confirm}
// РџСЂР°РІРёР»Р°: РР—РћР›РЇРўРћР  РЅРµР»СЊР·СЏ СѓРґР°Р»РёС‚СЊ Рё РїРµСЂРµРёРјРµРЅРѕРІР°С‚СЊ; РєР°С‚РµРіРѕСЂРёСЋ СЃ РїСЂРёРІСЏР·Р°РЅРЅС‹РјРё
// СЃС‚Р°РЅС†РёСЏРјРё СѓРґР°Р»РёС‚СЊ РЅРµР»СЊР·СЏ вЂ” РїСЂРѕРІРµСЂРєР° РІС‹РїРѕР»РЅСЏРµС‚СЃСЏ РЅР° РѕР±РѕРёС… С€Р°РіР°С… РїРѕРґС‚РІРµСЂР¶РґРµРЅРёСЏ.
RadioForMe.prototype.categoryComboSave = function (payload) {
	const self = this;
	const defer = libQ.defer();
	try {
		const sel = String(self.plainValue(payload.combo_sel) || '').trim();
		const name = String(self.plainValue(payload.combo_name) || '').trim();
		const confirmOn = (payload && payload.combo_confirm !== undefined) ? !!self.plainValue(payload.combo_confirm) : false;
		const nowTs = Date.now();

		if (!sel) {
			self.toast('info', tStr('Р’С‹Р±РµСЂРёС‚Рµ РєР°С‚РµРіРѕСЂРёСЋ РёР»Рё В«вћ• РќРѕРІР°СЏ РєР°С‚РµРіРѕСЂРёСЏВ»'));
			defer.resolve({});
			return defer.promise;
		}

		const sd = self.loadData();
		sd.pendingCatDelete = (sd.pendingCatDelete && typeof sd.pendingCatDelete === 'object') ? sd.pendingCatDelete : {};

		// РќРѕРІР°СЏ РєР°С‚РµРіРѕСЂРёСЏ
		if (sel === '__new_cat__') {
			if (!name) {
				self.toast('info', tStr('Р’РїРёС€РёС‚Рµ РёРјСЏ РЅРѕРІРѕР№ РєР°С‚РµРіРѕСЂРёРё Рё РЅР°Р¶РјРёС‚Рµ В«РЎРѕС…СЂР°РЅРёС‚СЊВ»'));
				defer.resolve({});
				return defer.promise;
			}
			if (sd.categories.some(function (c) { return c.label === name; })) {
				self.toast('error', tStr('РљР°С‚РµРіРѕСЂРёСЏ В«') + name + tStr('В» СѓР¶Рµ РµСЃС‚СЊ'));
				defer.resolve({});
				return defer.promise;
			}
			if (confirmOn) {
				self.toast('info', tStr('Р’С‹РєР»СЋС‡Р°С‚РµР»СЊ В«РџРѕРґС‚РІРµСЂР¶РґР°СЋ СѓРґР°Р»РµРЅРёРµВ» РІРєР»СЋС‡С‘РЅ, Р° СЃРѕР·РґР°С‘С‚СЃСЏ РєР°С‚РµРіРѕСЂРёСЏ вЂ” РІС‹РєР»СЋС‡РёС‚Рµ РµРіРѕ'));
			}
			const id = 'c' + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
			sd.categories.push({ id: id, label: name });
			fs.writeFileSync(STATIONS_FILE, JSON.stringify(sd, null, 2) + '\n');
			self.logger.info('[radio-for-me] РєР°С‚РµРіРѕСЂРёСЏ РґРѕР±Р°РІР»РµРЅР°: ' + name);
			self.toast('success', tStr('РљР°С‚РµРіРѕСЂРёСЏ В«') + name + tStr('В» РґРѕР±Р°РІР»РµРЅР°. РћС‚РєСЂРѕР№С‚Рµ РЅР°СЃС‚СЂРѕР№РєРё РїР»Р°РіРёРЅР° Р·Р°РЅРѕРІРѕ (F5)'));
			defer.resolve({});
			return defer.promise;
		}

		const cat = sd.categories.filter(function (c) { return String(c.id) === sel; })[0];
		if (!cat) {
			self.toast('error', tStr('РљР°С‚РµРіРѕСЂРёСЏ РЅРµ РЅР°Р№РґРµРЅР°. РћР±РЅРѕРІРёС‚Рµ СЃС‚СЂР°РЅРёС†Сѓ РЅР°СЃС‚СЂРѕРµРє'));
			defer.resolve({});
			return defer.promise;
		}

		const isQuarantine = (cat.id === QUARANTINE_CAT_ID) || (cat.label === QUARANTINE_CAT);

		// РЈРґР°Р»РµРЅРёРµ: РІС‹РєР»СЋС‡Р°С‚РµР»СЊ РІРєР»СЋС‡С‘РЅ, РЅР°Р·РІР°РЅРёРµ РїСѓСЃС‚РѕРµ
		if (confirmOn && !name) {
			if (isQuarantine) {
				self.toast('error', tStr('РљР°С‚РµРіРѕСЂРёСЋ РР—РћР›РЇРўРћР  СѓРґР°Р»РёС‚СЊ РЅРµР»СЊР·СЏ'));
				defer.resolve({});
				return defer.promise;
			}
			self.getNativeStations().then(function (stations) {
				try {
					const used = {};
					stations.forEach(function (s) {
						const c = self.categoryOf(s.uri, sd) || 'unsorted';
						used[c] = (used[c] || 0) + 1;
					});
					if (used[cat.id]) {
						delete sd.pendingCatDelete[cat.id];
						fs.writeFileSync(STATIONS_FILE, JSON.stringify(sd, null, 2) + '\n');
						self.toast('info', tStr('В«') + cat.label + tStr('В» РЅРµ СѓРґР°Р»РµРЅР°: РІ РЅРµР№ ') + used[cat.id] + ' ' + self.stationWord(used[cat.id]) + tStr('. РЎРЅР°С‡Р°Р»Р° РїРµСЂРµРІРµРґРёС‚Рµ ') + (used[cat.id] === 1 ? tStr('РµС‘') : tStr('РёС…')) + tStr(' РІ РґСЂСѓРіСѓСЋ РєР°С‚РµРіРѕСЂРёСЋ'));
						defer.resolve({});
						return;
					}
					const pend = sd.pendingCatDelete;
					const ts = pend[cat.id];
					if (typeof ts === 'number' && nowTs - ts <= 60000) {
						// РїРѕРґС‚РІРµСЂР¶РґРµРЅРёРµ вЂ” СѓРґР°Р»СЏРµРј (РїРѕ РѕР±СЂР°Р·С†Сѓ РїСЂРµР¶РЅРµРіРѕ deleteCategorySave)
						const f = self.commandRouter.pluginManager.getConfigurationFile(self.context, 'config.json');
						let cfg = {};
						try { cfg = JSON.parse(fs.readFileSync(f, 'utf8') || '{}'); } catch (e) {}
						let cfgChanged = false;
						Object.keys(cfg).forEach(function (k) {
							if (cfg[k] === cat.id) { cfg[k] = 'unsorted'; cfgChanged = true; }
						});
						if (cfgChanged) fs.writeFileSync(f, JSON.stringify(cfg, null, 2));
						if (sd.map) {
							Object.keys(sd.map).forEach(function (k) {
								if (sd.map[k] === cat.id) delete sd.map[k];
							});
						}
						(sd.stations || []).forEach(function (s) {
							if (s.category === cat.id) s.category = '';
						});
						delete pend[cat.id];
						sd.categories = sd.categories.filter(function (c) { return String(c.id) !== cat.id; });
						fs.writeFileSync(STATIONS_FILE, JSON.stringify(sd, null, 2) + '\n');
						self.logger.info('[radio-for-me] РєР°С‚РµРіРѕСЂРёСЏ СѓРґР°Р»РµРЅР°: ' + cat.label);
						self.toast('success', tStr('РљР°С‚РµРіРѕСЂРёСЏ В«') + cat.label + tStr('В» СѓРґР°Р»РµРЅР°. РћС‚РєСЂРѕР№С‚Рµ РЅР°СЃС‚СЂРѕР№РєРё РїР»Р°РіРёРЅР° Р·Р°РЅРѕРІРѕ (F5)'));
						defer.resolve({});
						return;
					}
					// РїРµСЂРІР°СЏ С„Р°Р·Р°: РїРѕРјРµС‚РєР° (РёР»Рё РѕР±РЅРѕРІР»РµРЅРёРµ СѓСЃС‚Р°СЂРµРІС€РµР№ РїРѕРјРµС‚РєРё)
					pend[cat.id] = nowTs;
					fs.writeFileSync(STATIONS_FILE, JSON.stringify(sd, null, 2) + '\n');
					self.toast('info', tStr('РљР°С‚РµРіРѕСЂРёСЏ В«') + cat.label + tStr('В» РїРѕРјРµС‡РµРЅР° Рє СѓРґР°Р»РµРЅРёСЋ. РќР°Р¶РјРёС‚Рµ В«РЎРѕС…СЂР°РЅРёС‚СЊВ» РµС‰С‘ СЂР°Р· РІ С‚РµС‡РµРЅРёРµ РјРёРЅСѓС‚С‹ РґР»СЏ РїРѕРґС‚РІРµСЂР¶РґРµРЅРёСЏ'));
					defer.resolve({});
				} catch (e) {
					self.logger.error('[radio-for-me] categoryComboSave: ' + e.stack);
					self.toast('error', tStr('РћС€РёР±РєР° СѓРґР°Р»РµРЅРёСЏ РєР°С‚РµРіРѕСЂРёРё'));
					defer.resolve({});
				}
			}).fail(function () {
				self.toast('error', tStr('РќРµ СѓРґР°Р»РѕСЃСЊ РїРѕР»СѓС‡РёС‚СЊ СЃРїРёСЃРѕРє СЃС‚Р°РЅС†РёР№'));
				defer.resolve({});
			});
			return defer.promise;
		}

		// РџРµСЂРµРёРјРµРЅРѕРІР°РЅРёРµ
		if (isQuarantine && name && name !== cat.label) {
			self.toast('error', tStr('РљР°С‚РµРіРѕСЂРёСЋ РР—РћР›РЇРўРћР  РїРµСЂРµРёРјРµРЅРѕРІС‹РІР°С‚СЊ РЅРµР»СЊР·СЏ'));
			defer.resolve({});
			return defer.promise;
		}
		if (!name || name === cat.label) {
			if (confirmOn) {
				self.toast('info', tStr('Р’С‹РєР»СЋС‡Р°С‚РµР»СЊ В«РџРѕРґС‚РІРµСЂР¶РґР°СЋ СѓРґР°Р»РµРЅРёРµВ» РІРєР»СЋС‡С‘РЅ: РІС‹Р±РµСЂРёС‚Рµ РєР°С‚РµРіРѕСЂРёСЋ Рё РѕСЃС‚Р°РІСЊС‚Рµ В«РќР°Р·РІР°РЅРёРµВ» РїСѓСЃС‚С‹Рј, С‡С‚РѕР±С‹ РїРѕРјРµС‚РёС‚СЊ РµС‘ Рє СѓРґР°Р»РµРЅРёСЋ. Р•СЃР»Рё СѓРґР°Р»СЏС‚СЊ РЅРµС‡РµРіРѕ вЂ” РІС‹РєР»СЋС‡РёС‚Рµ РІС‹РєР»СЋС‡Р°С‚РµР»СЊ'));
			} else {
				self.toast('info', tStr('РР·РјРµРЅРµРЅРёР№ РЅРµС‚. РќРѕРІР°СЏ РєР°С‚РµРіРѕСЂРёСЏ вЂ” В«вћ• РќРѕРІР°СЏ РєР°С‚РµРіРѕСЂРёСЏВ» + РёРјСЏ; РїРµСЂРµРёРјРµРЅРѕРІР°РЅРёРµ вЂ” РєР°С‚РµРіРѕСЂРёСЏ + РЅРѕРІРѕРµ РёРјСЏ; СѓРґР°Р»РµРЅРёРµ вЂ” РєР°С‚РµРіРѕСЂРёСЏ + РїСѓСЃС‚РѕРµ РёРјСЏ + В«РџРѕРґС‚РІРµСЂР¶РґР°СЋ СѓРґР°Р»РµРЅРёРµВ»'));
			}
			defer.resolve({});
			return defer.promise;
		}
		if (sd.categories.some(function (c) { return String(c.id) !== cat.id && c.label === name; })) {
			self.toast('error', tStr('РРјСЏ В«') + name + tStr('В» СѓР¶Рµ Р·Р°РЅСЏС‚Рѕ'));
			defer.resolve({});
			return defer.promise;
		}
		const oldLabel = cat.label;
		cat.label = name;
		delete sd.pendingCatDelete[cat.id];
		fs.writeFileSync(STATIONS_FILE, JSON.stringify(sd, null, 2) + '\n');
		self.logger.info('[radio-for-me] РєР°С‚РµРіРѕСЂРёСЏ РїРµСЂРµРёРјРµРЅРѕРІР°РЅР°: ' + oldLabel + ' -> ' + name);
		self.toast('success', tStr('РљР°С‚РµРіРѕСЂРёСЏ В«') + oldLabel + tStr('В» РїРµСЂРµРёРјРµРЅРѕРІР°РЅР° РІ В«') + name + tStr('В». РћС‚РєСЂРѕР№С‚Рµ РЅР°СЃС‚СЂРѕР№РєРё РїР»Р°РіРёРЅР° Р·Р°РЅРѕРІРѕ (F5)'));
		defer.resolve({});
	} catch (e) {
		this.logger.error('[radio-for-me] categoryComboSave: ' + e.stack);
		this.toast('error', tStr('РћС€РёР±РєР° СЃРѕС…СЂР°РЅРµРЅРёСЏ РєР°С‚РµРіРѕСЂРёРё'));
		defer.reject(e);
	}
	return defer.promise;
};

// РЎРѕС…СЂР°РЅРµРЅРёРµ РЅР°Р·РЅР°С‡РµРЅРёР№ РєР°С‚РµРіРѕСЂРёР№: payload РІРёРґР° {cat_<hash>: 'categoryId', ...}
RadioForMe.prototype.saveCategories = function (data) {
	const self = this;
	const defer = libQ.defer();

	try {
		const f = this.commandRouter.pluginManager.getConfigurationFile(this.context, 'config.json');
		let cfg = {};
		try {
			cfg = JSON.parse(fs.readFileSync(f, 'utf8') || '{}');
		} catch (e) {}

		let applied = 0;
		let marked = 0;
		let unmarked = 0;
		// v1.6.4: РјРµС‚РєРё В«рџ—‘ РЈРґР°Р»РёС‚СЊ СЃС‚Р°РЅС†РёСЋВ» РёРґСѓС‚ РІ stations.json (pendingDelete,
		// СЃРѕ РІСЂРµРјРµРЅРµРј РїРµСЂРІРѕР№ РїРѕРјРµС‚РєРё); РІ config.json РѕРЅРё РЅРµ РїРѕРїР°РґР°СЋС‚
		const sd = self.loadData();
		sd.pendingDelete = (sd.pendingDelete && typeof sd.pendingDelete === 'object') ? sd.pendingDelete : {};
		// v1.6.5: СЃС‚Р°СЂС‹Рµ РјРµС‚РєРё РјРѕРіР»Рё С…СЂР°РЅРёС‚СЊСЃСЏ РїРѕРґ В«РіРѕР»С‹РјВ» С…СЌС€РµРј (Р±РµР· cat_) вЂ”
		// РїРµСЂРµРІРѕРґРёРј РёС… РЅР° РїРѕР»РЅС‹Р№ РєР»СЋС‡, С‡С‚РѕР±С‹ СЃРѕРІРїР°РґР°Р»Рё СЃ encodeId(uri)
		Object.keys(sd.pendingDelete).forEach(function (pk) {
			if (String(pk).indexOf('cat_') !== 0) {
				sd.pendingDelete['cat_' + pk] = sd.pendingDelete[pk];
				delete sd.pendingDelete[pk];
			}
		});
		const confirmOn = (data && data.rl_del_confirm !== undefined) ? !!self.plainValue(data.rl_del_confirm) : false;
		const nowTs = Date.now();
		Object.keys(data).forEach(function (k) {
			if (String(k).indexOf('cat_') !== 0) return;
			const enc = String(k); // v1.6.5: РїРѕР»РЅС‹Р№ РєР»СЋС‡ В«cat_<hash>В» вЂ” СЃРѕРІРїР°РґР°РµС‚ СЃ encodeId(uri)
			const val = String(self.plainValue(data[k]) || '').trim();
			if (val === '__delete__') {
				if (typeof sd.pendingDelete[enc] !== 'number') sd.pendingDelete[enc] = nowTs;
				marked++;
				return;
			}
			if (sd.pendingDelete[enc]) { delete sd.pendingDelete[enc]; unmarked++; }
			cfg[k] = self.plainValue(data[k]);
			applied++;
		});
		if (marked || unmarked) {
			fs.writeFileSync(STATIONS_FILE, JSON.stringify(sd, null, 2) + '\n');
		}

		fs.writeFileSync(f, JSON.stringify(cfg, null, 2));
		self.logger.info('[radio-for-me] СЃРѕС…СЂР°РЅРµРЅРѕ РЅР°Р·РЅР°С‡РµРЅРёР№: ' + applied + ', РїРѕРјРµС‡РµРЅРѕ Рє СѓРґР°Р»РµРЅРёСЋ: ' + marked + ', СЃРЅСЏС‚Рѕ РјРµС‚РѕРє: ' + unmarked + ', РїРѕРґС‚РІРµСЂР¶РґРµРЅРёРµ: ' + (confirmOn ? 'РІРєР»' : 'РІС‹РєР»'));
		if (confirmOn) {
			// v1.6.4: РІС‹РєР»СЋС‡Р°С‚РµР»СЊ РІРєР»СЋС‡С‘РЅ вЂ” СЂР°Р±РѕС‚Р°РµС‚ РїРѕРґС‚РІРµСЂР¶РґРµРЅРёРµ СѓРґР°Р»РµРЅРёСЏ
			const pend = sd.pendingDelete;
			const encs = Object.keys(pend);
			if (!encs.length) {
				self.toast('info', tStr('Р’С‹РєР»СЋС‡Р°С‚РµР»СЊ В«РџРѕРґС‚РІРµСЂР¶РґР°СЋ СѓРґР°Р»РµРЅРёРµВ» РІРєР»СЋС‡С‘РЅ, РЅРѕ РїРѕРјРµС‡РµРЅРЅС‹С… СЃС‚Р°РЅС†РёР№ РЅРµС‚ вЂ” РІС‹РєР»СЋС‡РёС‚Рµ РµРіРѕ'));
			} else {
				const stale = encs.filter(function (e) {
					return typeof pend[e] !== 'number' || nowTs - pend[e] > 60000;
				});
				if (stale.length === encs.length) {
					// РїРѕРјРµС‚РєРё СЃС‚Р°СЂС€Рµ РјРёРЅСѓС‚С‹: РїРµСЂРµР·Р°РїРѕРјРёРЅР°РµРј, СѓРґР°Р»РµРЅРёРµ вЂ” РЅР° СЃР»РµРґСѓСЋС‰РµРј РЅР°Р¶Р°С‚РёРё
					encs.forEach(function (e) { pend[e] = nowTs; });
					fs.writeFileSync(STATIONS_FILE, JSON.stringify(sd, null, 2) + '\n');
					self.toast('info', tStr('РџРѕРјРµС‚РєРё СЃРґРµР»Р°РЅС‹ Р±РѕР»СЊС€Рµ РјРёРЅСѓС‚С‹ РЅР°Р·Р°Рґ. РќР°Р¶РјРёС‚Рµ В«РЎРѕС…СЂР°РЅРёС‚СЊВ» РµС‰С‘ СЂР°Р· РґР»СЏ РїРѕРґС‚РІРµСЂР¶РґРµРЅРёСЏ СѓРґР°Р»РµРЅРёСЏ'));
				} else {
					self.deleteMarkedSave({ encs: encs });
				}
			}
		} else if (marked) {
			self.toast('info', tStr('РљР°С‚РµРіРѕСЂРёРё СЃРѕС…СЂР°РЅРµРЅС‹. Рљ СѓРґР°Р»РµРЅРёСЋ РїРѕРјРµС‡РµРЅРѕ: ') + marked + ' ' + self.stationWord(marked) + tStr(' вЂ” РІРєР»СЋС‡РёС‚Рµ В«РџРѕРґС‚РІРµСЂР¶РґР°СЋ СѓРґР°Р»РµРЅРёРµВ» Рё РЅР°Р¶РјРёС‚Рµ В«РЎРѕС…СЂР°РЅРёС‚СЊВ»'));
		} else if (unmarked) {
			self.toast('success', tStr('РљР°С‚РµРіРѕСЂРёРё СЃРѕС…СЂР°РЅРµРЅС‹. РЎРЅСЏС‚С‹ РїРѕРјРµС‚РєРё Рє СѓРґР°Р»РµРЅРёСЋ: ') + unmarked);
		} else {
			self.toast('success', tStr('РљР°С‚РµРіРѕСЂРёРё СЃРѕС…СЂР°РЅРµРЅС‹. РћС‚РєСЂРѕР№С‚Рµ РЅР°СЃС‚СЂРѕР№РєРё РїР»Р°РіРёРЅР° Р·Р°РЅРѕРІРѕ, С‡С‚РѕР±С‹ СѓРІРёРґРµС‚СЊ СЃС‡С‘С‚С‡РёРєРё'));
		}
		defer.resolve({});
	} catch (e) {
		this.logger.error('[radio-for-me] saveCategories: ' + e.stack);
		this.toast('error', tStr('РќРµ СѓРґР°Р»РѕСЃСЊ СЃРѕС…СЂР°РЅРёС‚СЊ РєР°С‚РµРіРѕСЂРёРё'));
		defer.reject(e);
	}
	return defer.promise;
};

// ---------- РЈРґР°Р»РµРЅРёРµ СЃС‚Р°РЅС†РёР№ ----------

// РџРѕР»РЅР°СЏ Р·Р°С‡РёСЃС‚РєР° СЃР»РµРґРѕРІ СЃС‚Р°РЅС†РёРё РїРѕ РµС‘ uri: РЅР°Р·РЅР°С‡РµРЅРёРµ РєР°С‚РµРіРѕСЂРёРё РІ
// СЃРёСЃС‚РµРјРЅРѕРј РєРѕРЅС„РёРіРµ, Р·Р°РїРёСЃСЊ РІ Р±РёР±Р»РёРѕС‚РµРєРµ, Р»РѕРіРѕС‚РёРї, Р·Р°РїРёСЃСЊ СЂР°СЃС€РёСЂРµРЅРЅС‹С…
// РґР°РЅРЅС‹С… (СЂРµР·РµСЂРІС‹, РёСЃС‚РѕСЂРёСЏ РёР·РѕР»СЏС‚РѕСЂР°). Р’С‹Р·С‹РІР°РµС‚СЃСЏ РїРѕСЃР»Рµ С€С‚Р°С‚РЅРѕРіРѕ СѓРґР°Р»РµРЅРёСЏ
RadioForMe.prototype.purgeStationData = function (uris) {
	const self = this;
	const set = {};
	(Array.isArray(uris) ? uris : []).forEach(function (u) {
		const t = String(u).trim();
		if (t) set[t] = true;
	});
	if (!Object.keys(set).length) return;
	try {
		const f = self.commandRouter.pluginManager.getConfigurationFile(self.context, 'config.json');
		let cfg = {};
		try { cfg = JSON.parse(fs.readFileSync(f, 'utf8') || '{}'); } catch (e) {}
		let cfgChanged = false;
		Object.keys(set).forEach(function (u) {
			const k = self.encodeId(u);
			if (cfg[k] !== undefined) { delete cfg[k]; cfgChanged = true; }
		});
		if (cfgChanged) fs.writeFileSync(f, JSON.stringify(cfg, null, 2));
	} catch (e) {
		self.logger.error('[radio-for-me] purgeStationData config: ' + e.message);
	}
	try {
		let lab = null;
		try { lab = JSON.parse(fs.readFileSync(STATIONS_FILE, 'utf8')); } catch (e) {}
		if (lab && Array.isArray(lab.stations)) {
			const before = lab.stations.length;
			lab.stations = lab.stations.filter(function (s) {
				return !(s && s.uri && set[String(s.uri).trim()]);
			});
			if (lab.logos && typeof lab.logos === 'object') {
				Object.keys(set).forEach(function (u) {
					delete lab.logos[self.encodeId(u)];
				});
			}
			if (lab.stations.length !== before) {
				fs.writeFileSync(STATIONS_FILE, JSON.stringify(lab, null, 2) + '\n');
				self.logger.info('[radio-for-me] СѓР±СЂР°РЅР° Р·Р°РїРёСЃСЊ СЃС‚Р°РЅС†РёРё РёР· Р±РёР±Р»РёРѕС‚РµРєРё');
			}
		}
	} catch (e) {
		self.logger.error('[radio-for-me] purgeStationData lab: ' + e.message);
	}
	try {
		let data = null;
		try { data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch (e) {}
		if (data && Array.isArray(data.stations)) {
			const before = data.stations.length;
			data.stations = data.stations.filter(function (s) {
				return !(s && s.uri && set[String(s.uri).trim()]);
			});
			if (data.stations.length !== before) {
				fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n');
				self.logger.info('[radio-for-me] СѓР±СЂР°РЅР° Р·Р°РїРёСЃСЊ СЃС‚Р°РЅС†РёРё РёР· СЂР°СЃС€РёСЂРµРЅРЅС‹С… РґР°РЅРЅС‹С…');
			}
		}
	} catch (e) {
		self.logger.error('[radio-for-me] purgeStationData data: ' + e.message);
	}
};

// РЈРґР°Р»РµРЅРёРµ РѕС‚РјРµС‡РµРЅРЅС‹С… СЃС‚Р°РЅС†РёР№ (v1.6.4): РІС‹Р·С‹РІР°РµС‚СЃСЏ РёР· saveCategories,
// РєРѕРіРґР° РІРєР»СЋС‡С‘РЅ РІС‹РєР»СЋС‡Р°С‚РµР»СЊ В«РџРѕРґС‚РІРµСЂР¶РґР°СЋ СѓРґР°Р»РµРЅРёРµВ» Рё РїРѕРјРµС‚РєРё СЃРІРµР¶РёРµ.
// payload {encs: [РєРѕРґ uri, ...]}. РЈРґР°Р»РµРЅРёРµ С€С‚Р°С‚РЅРѕРµ: removeMyWebRadio +
// purgeStationData, РјРµС‚РєРё РїРѕСЃР»Рµ СѓРґР°Р»РµРЅРёСЏ СЃРЅРёРјР°СЋС‚СЃСЏ.
RadioForMe.prototype.deleteMarkedSave = function (payload) {
	const self = this;
	const defer = libQ.defer();
	try {
		const want = {};
		let count = 0;
		if (payload && payload.encs && typeof payload.encs.forEach === 'function') {
			payload.encs.forEach(function (e) {
				const enc = String(e || '').trim();
				if (enc) { want[enc] = true; count++; }
			});
		}
		if (!count) { defer.resolve({}); return defer.promise; }
		self.getNativeStations().then(function (stations) {
			try {
				const targets = [];
				(stations || []).forEach(function (s) {
					if (!s) return;
					if (want[self.encodeId(s.uri)] || want[self.encodeId(s.uri).slice(4)]) targets.push(s); // v1.6.5
				});
				if (!targets.length) {
					// РїРѕРґС‡РёСЃС‚РєР° Р·Р°РІРёСЃС€РёС… РјРµС‚РѕРє: СЃС‚Р°РЅС†РёСЏ СѓР¶Рµ СѓРґР°Р»РµРЅР° РІРЅРµ РЅР°СЃС‚СЂРѕРµРє
					try {
						const sd2 = self.loadData();
						if (sd2.pendingDelete && typeof sd2.pendingDelete === 'object') {
							const live = {};
							(stations || []).forEach(function (s) { live[self.encodeId(s.uri)] = true; });
							let pruned = 0;
							Object.keys(sd2.pendingDelete).forEach(function (enc) {
								if (!live[enc] && !live['cat_' + enc]) { delete sd2.pendingDelete[enc]; pruned++; } // v1.6.5
							});
							if (pruned) fs.writeFileSync(STATIONS_FILE, JSON.stringify(sd2, null, 2) + '\n');
						}
					} catch (e) {}
					self.toast('info', 'РџРѕРјРµС‡РµРЅРЅС‹Рµ СЃС‚Р°РЅС†РёРё РЅРµ РЅР°Р№РґРµРЅС‹ вЂ” РјРµС‚РєРё СЃРЅСЏС‚С‹');
					defer.resolve({});
					return;
				}
				let i = 0;
				const next = function () {
					if (i >= targets.length) {
						try {
							const sd2 = self.loadData();
							if (sd2.pendingDelete && typeof sd2.pendingDelete === 'object') {
								sd2.pendingDelete = {};
								fs.writeFileSync(STATIONS_FILE, JSON.stringify(sd2, null, 2) + '\n');
							}
						} catch (e) {}
						self.toast('success', tStr('РЈРґР°Р»РµРЅРѕ СЃС‚Р°РЅС†РёР№: ') + targets.length + tStr('. Р’С‹РєР»СЋС‡РёС‚Рµ В«РџРѕРґС‚РІРµСЂР¶РґР°СЋ СѓРґР°Р»РµРЅРёРµВ» Рё РїРµСЂРµРѕС‚РєСЂРѕР№С‚Рµ РЅР°СЃС‚СЂРѕР№РєРё (F5)'));
						defer.resolve({});
						return;
					}
					const st = targets[i++];
					let p = null;
					try {
						p = self.commandRouter.executeOnPlugin('music_service', 'webradio', 'removeMyWebRadio', { name: st.name });
					} catch (e) {
						self.logger.error('[radio-for-me] removeMyWebRadio: ' + e.message);
					}
					const doneOne = function () {
						try { self.purgeStationData([String(st.uri).trim()]); } catch (e) {
							self.logger.error('[radio-for-me] purgeStationData: ' + e.message);
						}
						self.logger.info('[radio-for-me] РѕС‚РјРµС‡РµРЅРЅР°СЏ СЃС‚Р°РЅС†РёСЏ СѓРґР°Р»РµРЅР°: ' + st.name);
						next();
					};
					if (p && typeof p.then === 'function') p.then(doneOne).fail(doneOne);
					else doneOne();
				};
				next();
			} catch (e) {
				self.logger.error('[radio-for-me] deleteMarkedSave: ' + e.stack);
				self.toast('error', tStr('РћС€РёР±РєР° СѓРґР°Р»РµРЅРёСЏ РѕС‚РјРµС‡РµРЅРЅС‹С…'));
				defer.resolve({});
			}
		}).fail(function () {
			defer.resolve({});
		});
	} catch (e) {
		self.logger.error('[radio-for-me] deleteMarkedSave: ' + e.stack);
		self.toast('error', tStr('РћС€РёР±РєР° СѓРґР°Р»РµРЅРёСЏ РѕС‚РјРµС‡РµРЅРЅС‹С…'));
		defer.reject(e);
	}
	return defer.promise;
};

// РђРІС‚РѕРїРѕРґС‡РёСЃС‚РєР° С…РІРѕСЃС‚РѕРІ: РµСЃР»Рё СЃС‚Р°РЅС†РёСЋ СѓРґР°Р»РёР»Рё РІ В«РњРѕРё РІРµР±-СЂР°РґРёРѕВ», РїСЂРё
// СЃР»РµРґСѓСЋС‰РµРј РѕС‚РєСЂС‹С‚РёРё РґРµСЂРµРІР° РІС‹РјРµС‚Р°СЋС‚СЃСЏ РµС‘ СЃР»РµРґС‹ вЂ” Р·Р°РїРёСЃРё Р±РµР· Р¶РёРІС‹С… uri,
// Р»РѕРіРѕС‚РёРїС‹, РЅР°Р·РЅР°С‡РµРЅРёСЏ РєР°С‚РµРіРѕСЂРёР№. РР·РѕР»РёСЂРѕРІР°РЅРЅС‹Рµ СЃС‚Р°РЅС†РёРё РЅРµ С‚СЂРѕРіР°СЋС‚СЃСЏ: РёС…
// Р·Р°РїРёСЃРё РѕСЃРѕР·РЅР°РЅРЅРѕ Р¶РёРІСѓС‚ РІРЅРµ РЅР°С‚РёРІРЅРѕРіРѕ СЃРїРёСЃРєР° (РєР°СЂР°РЅС‚РёРЅ РёРјРїРѕСЂС‚Р°).
// Р РµР·РµСЂРІС‹ Р¶РёРІС‹С… СЃС‚Р°РЅС†РёР№ Р·Р°С‰РёС‰РµРЅС‹ вЂ” uri РёР· РёС… СЃРїРёСЃРєРѕРІ alternates СЃРѕС…СЂР°РЅСЏСЋС‚СЃСЏ.
// РћС‡РёСЃС‚РєР° РЅРµ С‡Р°С‰Рµ СЂР°Р·Р° РІ РјРёРЅСѓС‚Сѓ
RadioForMe.prototype.sweepOrphans = function (stations) {
	const self = this;
	// v1.7.2: РїРѕРґС‡РёСЃС‚РєР° СЃРёСЂРѕС‚ РїРѕРґ СѓРїСЂР°РІР»РµРЅРёРµРј РЅР°СЃС‚СЂРѕР№РєРё В«РђРІС‚РѕРѕС‡РёСЃС‚РєР° СЃРёСЂРѕС‚В»
	if (!self.readCheckCfg().chk_orphans) return;
	const now = Date.now();
	if (self._lastSweep && now - self._lastSweep < 60000) return;
	if (!Array.isArray(stations) || !stations.length) {
		self.logger.warn('[radio-for-me] sweepOrphans: РЅР°С‚РёРІРЅС‹Р№ СЃРїРёСЃРѕРє РЅРµРґРѕСЃС‚СѓРїРµРЅ вЂ” РїРѕРґС‡РёСЃС‚РєР° РїСЂРѕРїСѓС‰РµРЅР°');
		return;
	}
	self._lastSweep = now;
	try {
		const native = {};
		(Array.isArray(stations) ? stations : []).forEach(function (s) {
			if (s && s.uri) native[String(s.uri).trim()] = true;
		});
		let lab = null;
		let data = null;
		try { lab = JSON.parse(fs.readFileSync(STATIONS_FILE, 'utf8')); } catch (e) {}
		try { data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch (e) {}
		if (!lab && !data) return;

		// uri, Р¶РёРІСѓС‰РёРµ РєР°Рє СЂРµР·РµСЂРІС‹ Р¶РёРІС‹С… СЃС‚Р°РЅС†РёР№: РёС… С‚СЂРѕРіР°С‚СЊ РЅРµР»СЊР·СЏ
		const reserved = {};
		((data && data.stations) || []).forEach(function (s) {
			if (s && s.uri && native[String(s.uri).trim()] && Array.isArray(s.alternates)) {
				s.alternates.forEach(function (a) {
					const t = String(a).trim();
					if (t) reserved[t] = true;
				});
			}
		});

		// Р±РёР±Р»РёРѕС‚РµРєР°: РѕСЃРёСЂРѕС‚РµРІС€РёРµ Р·Р°РїРёСЃРё Рё РёС… Р»РѕРіРѕС‚РёРїС‹
		const removedLab = [];
		if (lab && Array.isArray(lab.stations)) {
			lab.stations = lab.stations.filter(function (s) {
				if (!s || !s.uri) return true;
				const u = String(s.uri).trim();
				if (s.offList) return true; // v1.5: СЃРѕС…СЂР°РЅРµРЅР° РїСЂРё Р·Р°РјРµРЅРµ СЃРїРёСЃРєР°
				if (s.category === QUARANTINE_CAT_ID) return true; // v1.5: РєР°СЂР°РЅС‚РёРЅ Р¶РёРІС‘С‚ РІРЅРµ СЃРїРёСЃРєР° РЅР°РјРµСЂРµРЅРЅРѕ
				if (native[u] || reserved[u]) return true;
				removedLab.push(s);
				return false;
			});
			if (removedLab.length) {
				removedLab.forEach(function (s) {
					if (s.category === QUARANTINE_CAT_ID) self.logger.info('[radio-for-me] sweepOrphans: removed orphan ' + (s.name || s.uri));
				});
				if (lab.logos && typeof lab.logos === 'object') {
					removedLab.forEach(function (s) {
						delete lab.logos[self.encodeId(s.uri)];
					});
				}
				fs.writeFileSync(STATIONS_FILE, JSON.stringify(lab, null, 2) + '\n');
				self.logger.info('[radio-for-me] Р°РІС‚РѕРїРѕРґС‡РёСЃС‚РєР°: СѓР±СЂР°РЅРѕ Р·Р°РїРёСЃРµР№ РёР· Р±РёР±Р»РёРѕС‚РµРєРё: ' + removedLab.length);
			}
		}

		// СЃРёСЃС‚РµРјРЅС‹Р№ РєРѕРЅС„РёРі: РЅР°Р·РЅР°С‡РµРЅРёСЏ РѕСЃРёСЂРѕС‚РµРІС€РёС… СЃС‚Р°РЅС†РёР№
		if (removedLab.length) {
			try {
				const f = self.commandRouter.pluginManager.getConfigurationFile(self.context, 'config.json');
				const cfg = JSON.parse(fs.readFileSync(f, 'utf8') || '{}');
				removedLab.forEach(function (s) {
					delete cfg[self.encodeId(s.uri)];
				});
				fs.writeFileSync(f, JSON.stringify(cfg, null, 2));
			} catch (e) {}
		}

		// СЂР°СЃС€РёСЂРµРЅРЅС‹Рµ РґР°РЅРЅС‹Рµ: СѓР±РёСЂР°РµРј С‚РѕР»СЊРєРѕ Р·Р°РїРёСЃРё, Сѓ РєРѕС‚РѕСЂС‹С… РјС‘СЂС‚РІ Рё
		// РїРµСЂРІРёС‡РЅС‹Р№ uri, Рё РІСЃРµ СЂРµР·РµСЂРІС‹. Р РµР·РµСЂРІС‹ Р¶РёРІС‹С… СЃС‚Р°РЅС†РёР№ РЅРµ С‚СЂРѕРіР°РµРј вЂ”
		// Р·Р° РёС… Р¶РёРІРѕСЃС‚СЊ РѕС‚РІРµС‡Р°РµС‚ РїСЂРѕРІРµСЂРєР° СЃС‚Р°РЅС†РёР№
		if (data && Array.isArray(data.stations)) {
			const before = data.stations.length;
			data.stations = data.stations.filter(function (s) {
				if (!s || !s.uri) return true;
				const u = String(s.uri).trim();
				if (s.offList) return true; // v1.5: СЃРѕС…СЂР°РЅРµРЅР° РїСЂРё Р·Р°РјРµРЅРµ СЃРїРёСЃРєР°
				if (s.category === QUARANTINE_CAT) return true; // v1.5: РєР°СЂР°РЅС‚РёРЅ РЅРµ С‚СЂРѕРіР°РµРј вЂ” РєР°Рє РІ РєРѕРјРјРµРЅС‚Р°СЂРёРё
				if (native[u] || reserved[u]) return true;
				if (Array.isArray(s.alternates) && s.alternates.some(function (a) {
					return native[String(a).trim()] || reserved[String(a).trim()];
				})) return true;
				return false;
			});
			if (data.stations.length !== before) {
				fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n');
				self.logger.info('[radio-for-me] Р°РІС‚РѕРїРѕРґС‡РёСЃС‚РєР°: СѓР±СЂР°РЅРѕ Р·Р°РїРёСЃРµР№ РёР· СЂР°СЃС€РёСЂРµРЅРЅС‹С… РґР°РЅРЅС‹С…: ' + (before - data.stations.length));
			}
		}
	} catch (e) {
		self.logger.error('[radio-for-me] sweepOrphans: ' + e.message);
	}
};

// v1.7.2: === РђРІС‚РѕРїСЂРѕРІРµСЂРєР° СЃС‚Р°РЅС†РёР№ ===
// РўСЂРёРіРіРµСЂС‹: С‚Р°Рї РїРѕ СЃС‚Р°РЅС†РёРё (С€С‚СЂР°С„ Р·Р° С‚Рѕ, С‡С‚Рѕ РЅРµ Р·Р°РёРіСЂР°Р»Р°) Рё РѕРєРЅРѕ РїСЂРѕСЃС‚РѕСЏ
// РїРѕСЃР»Рµ Р·Р°РіСЂСѓР·РєРё; СЂСѓС‡РЅР°СЏ РєРЅРѕРїРєР° РїСЂРѕРІРµСЂРєРё РІ СЂР°Р·РґРµР»Рµ РёРјРїРѕСЂС‚Р° РѕСЃС‚Р°С‘С‚СЃСЏ РєР°Рє Р±С‹Р»Р°.
// РљР°Р¶РґРѕРµ РґРµР№СЃС‚РІРёРµ РЅР°С‡РёРЅР°РµС‚СЃСЏ СЃ РїСЂРѕР±С‹ РёРЅС‚РµСЂРЅРµС‚Р°: Р±РµР· СЃРµС‚Рё С€С‚СЂР°С„С‹ РЅРµ РЅР°С‡РёСЃР»СЏСЋС‚СЃСЏ
// Рё РїСЂРѕРіРѕРЅС‹ РЅРµ РЅР°С‡РёРЅР°СЋС‚СЃСЏ (В«СЂРµР¶РёРј СЃРµС‚РёВ»). РџСЂРѕРіРѕРЅ РѕСЃС‚Р°РЅР°РІР»РёРІР°РµС‚СЃСЏ, РµСЃР»Рё Р·Р°РёРіСЂР°Р»Р°
// РјСѓР·С‹РєР°. Р”РІРёР¶РѕРє: GET-Р·Р°РїСЂРѕСЃ, СЃРѕРµРґРёРЅРµРЅРёРµ РѕР±СЂС‹РІР°РµС‚СЃСЏ СЃСЂР°Р·Сѓ РїРѕСЃР»Рµ Р·Р°РіРѕР»РѕРІРєРѕРІ вЂ”
// СЌС„РёСЂ РЅРµ С‡РёС‚Р°РµС‚СЃСЏ, РїР°РјСЏС‚СЊ Рё С‚СЂР°С„РёРє РЅРµ СЂР°СЃС…РѕРґСѓСЋС‚СЃСЏ.

// РќР°СЃС‚СЂРѕР№РєРё РїРѕ СѓРјРѕР»С‡Р°РЅРёСЋ (config.json, РєР»СЋС‡Рё chk_*)
const CHK_DEFAULTS = {
	chk_enabled: true,   // РіР»Р°РІРЅС‹Р№ РІС‹РєР»СЋС‡Р°С‚РµР»СЊ Р°РІС‚РѕРїСЂРѕРІРµСЂРєРё
	chk_on_play: true,   // С€С‚СЂР°С„ СЃС‚Р°РЅС†РёСЏРј, РєРѕС‚РѕСЂС‹Рµ РЅРµ Р·Р°РёРіСЂР°Р»Рё
	chk_idle: true,      // РїСЂРѕРІРµСЂРєР° РІ РїСЂРѕСЃС‚РѕРµ РїРѕСЃР»Рµ Р·Р°РіСЂСѓР·РєРё
	chk_orphans: true,   // Р°РІС‚РѕРѕС‡РёСЃС‚РєР° РѕСЃРёСЂРѕС‚РµРІС€РёС… РїСЂРёРІСЏР·РѕРє РІ РєРѕРЅС†Рµ РїСЂРѕРіРѕРЅР°
	chk_strikes: 3,      // РЅРµСѓРґР°С‡ РґРѕ РѕС‚РїСЂР°РІРєРё РІ РР—РћР›РЇРўРћР 
	chk_idle_wait: 3,    // РјРёРЅСѓС‚ С‚РёС€РёРЅС‹ РїРѕСЃР»Рµ Р·Р°РіСЂСѓР·РєРё РїРµСЂРµРґ РїСЂРѕРіРѕРЅРѕРј
	chk_timeout: 8,      // СЃРµРєСѓРЅРґ РЅР° РѕС‚РІРµС‚ РїРѕС‚РѕРєР°
	chk_pause: 2,        // СЃРµРєСѓРЅРґ РјРµР¶РґСѓ СЃС‚Р°РЅС†РёСЏРјРё РІ РїСЂРѕРіРѕРЅРµ
	chk_limit: 0,        // РјР°РєСЃРёРјСѓРј СЃС‚Р°РЅС†РёР№ Р·Р° РїСЂРѕРіРѕРЅ (0 вЂ” РІСЃРµ)
	chk_retap: 15,       // РјРёРЅСѓС‚ РґРѕ В«РїРѕРІС‚РѕСЂРЅРѕР№ РЅРµСѓРґР°С‡РёВ» (С€С‚СЂР°С„)
	chk_after_stop: true, // РїСЂРѕРіРѕРЅ РїРѕСЃР»Рµ РЅР°СЃС‚РѕСЏС‰РµРіРѕ РѕСЃС‚Р°РЅРѕРІР° РІРѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёСЏ
	chk_stop_wait: 15,   // РјРёРЅСѓС‚ С‚РёС€РёРЅС‹ РїРѕСЃР»Рµ РѕСЃС‚Р°РЅРѕРІР° РїРµСЂРµРґ РїСЂРѕРіРѕРЅРѕРј
	chk_probe_url: 'http://ya.ru'
};

// Р”Р»РёС‚РµР»СЊРЅРѕСЃС‚СЊ РѕР¶РёРґР°РЅРёСЏ В«Р·Р°РёРіСЂР°Р»Р° РёР»Рё РЅРµС‚В» РїРѕСЃР»Рµ С‚Р°РїР° РїРѕ СЃС‚Р°РЅС†РёРё
const CHK_FAIL_WAIT = 12000;
// v2.0.21: СЃРєРѕР»СЊРєРѕ СЃРµРєСѓРЅРґ Р¶РґР°С‚СЊ РЅР°С‡Р°Р»Р° РІРѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёСЏ РїРѕСЃР»Рµ РґРѕР±Р°РІР»РµРЅРёСЏ РІ
// РѕС‡РµСЂРµРґСЊ, РїСЂРµР¶РґРµ С‡РµРј РїРѕС‚РѕРє СЃС‡РёС‚Р°С‚СЊ РјС‘СЂС‚РІС‹Рј
const DEAD_STREAM_WAIT = 10000;


// РЎРІРµР¶РёРµ РЅР°СЃС‚СЂРѕР№РєРё Р°РІС‚РѕРїСЂРѕРІРµСЂРєРё: config.json РїРѕРІРµСЂС… Р·РЅР°С‡РµРЅРёР№ РїРѕ СѓРјРѕР»С‡Р°РЅРёСЋ.
// РљСЌС€ РЅР° 5 СЃРµРєСѓРЅРґ: readCheckCfg РІС‹Р·С‹РІР°РµС‚СЃСЏ РЅР° РєР°Р¶РґРѕРј pushState
RadioForMe.prototype.readCheckCfg = function () {
	const now = Date.now();
	if (this._chkCache && this._chkCacheTs && now - this._chkCacheTs < 5000) return this._chkCache;
	const c = this.readConfig();
	const out = {};
	for (const k in CHK_DEFAULTS) {
		let v = c[k];
		if (v === undefined || v === null || v === '') v = CHK_DEFAULTS[k];
		if (k === 'chk_strikes' || k === 'chk_idle_wait' || k === 'chk_timeout' || k === 'chk_pause' || k === 'chk_limit' || k === 'chk_retap' || k === 'chk_stop_wait') {
			const n = parseInt(v, 10);
			v = isNaN(n) ? CHK_DEFAULTS[k] : n;
		} else if (k === 'chk_probe_url') {
			v = String(v);
		} else {
			v = !!v;
		}
		out[k] = v;
	}
	this._chkCache = out;
	this._chkCacheTs = now;
	return out;
};

// РџСЂРѕР±Р° РёРЅС‚РµСЂРЅРµС‚Р°: РѕРґРёРЅ Р±С‹СЃС‚СЂС‹Р№ Р·Р°РїСЂРѕСЃ. Р›СЋР±РѕР№ РѕС‚РІРµС‚ (РґР°Р¶Рµ 404) вЂ” СЃРµС‚СЊ РµСЃС‚СЊ
RadioForMe.prototype.probeInternet = function (cb) {
	const u = this.readCheckCfg().chk_probe_url || CHK_DEFAULTS.chk_probe_url;
	let settled = false;
	const done = function (ok) { if (!settled) { settled = true; cb(ok); } };
	try {
		const mod = /^https:/i.test(u) ? https : http;
		const req = mod.get(u, { timeout: 5000, headers: { 'User-Agent': 'VolumioRadio/1.0' } }, function (res) {
			res.destroy();
			done(true);
		});
		req.on('timeout', function () { req.destroy(); done(false); });
		req.on('error', function () { done(false); });
	} catch (e) {
		done(false);
	}
};

// РРіСЂР°РµС‚ Р»Рё РјСѓР·С‹РєР°: СЃРІРµР¶РµРµ СЃРѕСЃС‚РѕСЏРЅРёРµ РѕС‚ socket.io, Р·Р°С‚РµРј stateMachine;
// РµСЃР»Рё СѓР·РЅР°С‚СЊ РЅРµР»СЊР·СЏ вЂ” null, Рё РІС‹Р·С‹РІР°СЋС‰РёР№ РЅРµ СЂРёСЃРєСѓРµС‚
RadioForMe.prototype.isPlaying = function (cb) {
	const now = Date.now();
	if (this._lastPushTs && this._lastStatus && now - this._lastPushTs < 15000) {
		return cb(this._lastStatus === 'play');
	}
	try {
		const st = this.commandRouter.stateMachine.getState();
		return cb(!!(st && st.status === 'play'));
	} catch (e) {
		return cb(null);
	}
};

// Р›С‘РіРєР°СЏ РїСЂРѕРІРµСЂРєР° РїРѕС‚РѕРєР°: GET, РѕС‚РІРµС‚ РѕР±СЂС‹РІР°РµС‚СЃСЏ РїРѕСЃР»Рµ Р·Р°РіРѕР»РѕРІРєРѕРІ,
// СЂРµРґРёСЂРµРєС‚С‹ РґРѕ С‚СЂС‘С… СЂР°Р·, С‚Р°Р№РјР°СѓС‚ РёР· РЅР°СЃС‚СЂРѕРµРє
RadioForMe.prototype.probeStream = function (uri, timeoutMs, cb, depth) {
	const self = this;
	const d = depth || 0;
	let settled = false;
	const finish = function (ok) { if (!settled) { settled = true; cb(ok); } };
	try {
		const mod = /^https:/i.test(uri) ? https : http;
		const req = mod.get(uri, { timeout: timeoutMs, headers: { 'User-Agent': 'VolumioRadio/1.0', 'Icy-MetaData': '1' } }, function (res) {
			const code = res.statusCode || 0;
			const loc = res.headers.location;
			if ((code === 301 || code === 302 || code === 307 || code === 308) && loc && d < 3) {
				res.resume();
				return self.probeStream(url.resolve(uri, loc), timeoutMs, cb, d + 1);
			}
			res.destroy();
			finish(code >= 200 && code < 400);
		});
		req.on('timeout', function () { req.destroy(); finish(false); });
		req.on('error', function () { finish(false); });
	} catch (e) {
		finish(false);
	}
};

// v2.0.6: СЃРµРєС†РёСЏ В«РћР±РЅРѕРІР»РµРЅРёСЏВ» вЂ” РїСЂРѕРІРµСЂРєР° Рё СѓСЃС‚Р°РЅРѕРІРєР° РѕР±РЅРѕРІР»РµРЅРёСЏ СЃ GitHub
// РЎРєР°С‡РёРІР°РµРј package.json СЂРµРїРѕР·РёС‚РѕСЂРёСЏ (raw) Рё СЃСЂР°РІРЅРёРІР°РµРј РІРµСЂСЃРёРё; РѕР±РЅРѕРІР»РµРЅРёРµ вЂ”
// git checkout С‚РѕР»СЊРєРѕ С„Р°Р№Р»РѕРІ РєРѕРґР°, РґР°РЅРЅС‹Рµ РїР»Р°РіРёРЅР° РЅРµ Р·Р°С‚СЂР°РіРёРІР°СЋС‚СЃСЏ
RadioForMe.prototype.fetchText = function (u, cb, depth) {
	const self = this;
	let settled = false;
	const done = function (err, txt) { if (!settled) { settled = true; cb(err, txt); } };
	try {
		const mod = /^https:/i.test(u) ? https : http;
		const req = mod.get(u, { timeout: 10000, headers: { 'User-Agent': 'VolumioRadio/1.0' } }, function (res) {
			const code = res.statusCode || 0;
			if ((code === 301 || code === 302 || code === 307 || code === 308) && res.headers.location && (depth || 0) < 3) {
				res.resume();
				return self.fetchText(url.resolve(u, res.headers.location), cb, (depth || 0) + 1);
			}
			let buf = '';
			res.setEncoding('utf8');
			res.on('data', function (c) { buf += c; if (buf.length > 262144) req.destroy(); });
			res.on('end', function () { if (code >= 200 && code < 300) done(null, buf); else done(new Error('HTTP ' + code)); });
			res.on('error', function () { done(new Error('read')); });
		});
		req.on('timeout', function () { req.destroy(); done(new Error('timeout')); });
		req.on('error', function (e) { done(e); });
	} catch (e) {
		done(e);
	}
};

// РЎСЃС‹Р»РєР° РЅР° raw-С„Р°Р№Р»С‹ СЂРµРїРѕР·РёС‚РѕСЂРёСЏ Рё РёРјСЏ РІРµС‚РєРё вЂ” РёР· Р»РѕРєР°Р»СЊРЅРѕРіРѕ git (РєР»РѕРЅР°);
// РµСЃР»Рё РїР°РїРєР° РЅРµ git вЂ” РѕР±Р° Р·РЅР°С‡РµРЅРёСЏ РїСѓСЃС‚С‹Рµ, СЂР°Р±РѕС‚Р°СЋС‚ С‚РёРїРѕРІС‹Рµ РІРµС‚РєРё master/main
RadioForMe.prototype.updRemote = function (cb) {
	try {
		require('child_process').exec('git remote get-url origin && git rev-parse --abbrev-ref HEAD', { cwd: __dirname, timeout: 8000 }, function (err, so) {
			let repo = '', br = '';
			if (!err) {
				const parts = String(so || '').trim().split(/\r?\n/);
				const m = String(parts[0] || '').match(/github\.com[:\/]([^\/]+)\/([^\/]+?)(\.git)?\/?$/i);
				if (m) repo = m[1] + '/' + m[2];
				br = (parts[1] || '').trim();
			}
			cb(repo ? 'https://raw.githubusercontent.com/' + repo + '/' : '', /^[A-Za-z0-9._\/-]+$/.test(br) ? br : '');
		});
	} catch (e) {
		cb('', '');
	}
};

// РЎСЂР°РІРЅРµРЅРёРµ РІРµСЂСЃРёР№ (Р»СЋР±РѕРµ С‡РёСЃР»Рѕ СЃРµРіРјРµРЅС‚РѕРІ): 1 вЂ” a РЅРѕРІРµРµ, -1 вЂ” b РЅРѕРІРµРµ, 0 вЂ” СЂР°РІРЅС‹
// v2.0.11: СЂР°РЅСЊС€Рµ СЃСЂР°РІРЅРёРІР°Р»РёСЃСЊ С‚РѕР»СЊРєРѕ РїРµСЂРІС‹Рµ С‚СЂРё СЃРµРіРјРµРЅС‚Р° (2.0.10.1 == 2.0.10)
function vcmp(a, b) {
	const par = function (v) {
		return String(v || '').trim().replace(/^v/i, '').split('.').map(function (x) { return parseInt(x, 10) || 0; });
	};
	const x = par(a), y = par(b);
	const len = Math.max(x.length, y.length);
	for (let i = 0; i < len; i++) {
		const xi = x[i] || 0, yi = y[i] || 0;
		if (xi > yi) return 1;
		if (xi < yi) return -1;
	}
	return 0;
}

RadioForMe.prototype.saveUpdInfo = function (info) {
	try {
		const f = this.commandRouter.pluginManager.getConfigurationFile(this.context, 'config.json');
		let cfg = {};
		try { cfg = JSON.parse(fs.readFileSync(f, 'utf8') || '{}'); } catch (e) {}
		cfg.upd_github = info;
		fs.writeFileSync(f, JSON.stringify(cfg, null, 2) + '\n');
	} catch (e) {}
};

// РџСЂРѕРІРµСЂРєР° РѕР±РЅРѕРІР»РµРЅРёР№: РІРµСЂСЃРёСЏ Рё РґР°С‚Р° СЂРµР»РёР·Р° вЂ” РёР· package.json СЂРµРїРѕР·РёС‚РѕСЂРёСЏ
RadioForMe.prototype.checkUpdates = function () {
	const self = this;
	const rawBase = 'https://raw.githubusercontent.com/RAV62/volumio-radio-for-me/';
	self.updRemote(function (base, branch) {
		const urls = [];
		const bases = base ? [base, rawBase] : [rawBase];
		const brs = branch ? [branch, 'master', 'main'] : ['master', 'main'];
		bases.forEach(function (bb) {
			brs.forEach(function (bb2) {
				const u = bb + bb2 + '/package.json';
				if (urls.indexOf(u) === -1) urls.push(u);
			});
		});
		let idx = 0;
		const attempt = function () {
			if (idx >= urls.length) {
				self.logger.warn('[radio-for-me] РїСЂРѕРІРµСЂРєР° РѕР±РЅРѕРІР»РµРЅРёР№ РЅРµ СѓРґР°Р»Р°СЃСЊ: GitHub РЅРµРґРѕСЃС‚СѓРїРµРЅ РёР»Рё РїР»Р°РіРёРЅ РЅРµ РёР· git');
				self.toast('info', tStr('РћР±РЅРѕРІР»РµРЅРёСЏ РїСЂРѕРІРµСЂРёС‚СЊ РЅРµ СѓРґР°Р»РѕСЃСЊ: GitHub РЅРµРґРѕСЃС‚СѓРїРµРЅ РёР»Рё РїР»Р°РіРёРЅ СѓСЃС‚Р°РЅРѕРІР»РµРЅ РЅРµ РёР· git'));
				return;
			}
			const u = urls[idx];
			idx++;
			self.fetchText(u, function (err, txt) {
				if (err) return attempt();
				let pkg = null;
				try { pkg = JSON.parse(txt); } catch (eP) {}
				if (!pkg || !pkg.version) return attempt();
				const gv = 'v' + String(pkg.version).replace(/^v/i, '');
				const gd = pkg.releaseDate ? tStr(' РѕС‚ ') + String(pkg.releaseDate).split('-').reverse().join('.') : '';
				const cmp = vcmp(gv, PLUGIN_VERSION);
				if (cmp > 0) {
					self.toast('info', tStr('Р”РѕСЃС‚СѓРїРЅРѕ РѕР±РЅРѕРІР»РµРЅРёРµ: Р»РѕРєР°Р»СЊРЅРѕ ') + PLUGIN_VERSION + tStr(' вЂ” РЅР° GitHub ') + gv + gd + tStr('. РќР°Р¶РјРёС‚Рµ В«РћР±РЅРѕРІРёС‚СЊВ» РІ СЃРµРєС†РёРё В«РћР±РЅРѕРІР»РµРЅРёСЏВ»'));
				} else if (cmp === 0) {
					self.toast('success', tStr('РћР±РЅРѕРІР»РµРЅРёР№ РЅРµС‚: Р»РѕРєР°Р»СЊРЅРѕ ') + PLUGIN_VERSION + tStr(' вЂ” РЅР° GitHub ') + gv + gd);
				} else {
					self.toast('info', tStr('РќР° GitHub ') + gv + gd + tStr(', Р° Р»РѕРєР°Р»СЊРЅРѕ ') + PLUGIN_VERSION + tStr(' вЂ” СѓСЃС‚Р°РЅРѕРІР»РµРЅРЅР°СЏ РЅРѕРІРµРµ, РѕР±РЅРѕРІР»РµРЅРёРµ РЅРµ С‚СЂРµР±СѓРµС‚СЃСЏ'));
				}
				self.saveUpdInfo({ version: gv, date: pkg.releaseDate || '', ts: Date.now() });
			});
		};
		attempt();
	});
};

// РћР±РЅРѕРІР»РµРЅРёРµ: СЃРІРµСЂСЏРµРј РІРµСЂСЃРёСЋ РІ СЂРµРїРѕР·РёС‚РѕСЂРёРё, Р·Р°С‚РµРј git fetch + checkout С‚РѕР»СЊРєРѕ
// С„Р°Р№Р»РѕРІ РєРѕРґР°. stations.json, stations-data.json, config.json, СЃРЅРёРјРѕРє СЃРїРёСЃРєР°
// Рё images/ С„РёР·РёС‡РµСЃРєРё РЅРµ СѓС‡Р°СЃС‚РІСѓСЋС‚ вЂ” РєРѕРЅС„Р»РёРєС‚РѕРІ СЃ РґР°РЅРЅС‹РјРё РЅРµ Р±С‹РІР°РµС‚
RadioForMe.prototype.updateNow = function () {
	const self = this;
	const cp = require('child_process');
	const rawBase = 'https://raw.githubusercontent.com/RAV62/volumio-radio-for-me/';
	const run = function (cmd, cb) {
		try {
			cp.exec(cmd, { cwd: __dirname, timeout: 60000 }, function (err, so, se) {
				cb(err, String(so || ''), String(se || ''));
			});
		} catch (e) { cb(e, '', ''); }
	};
	self.updRemote(function (base, branch) {
		const urls = [];
		const bases = base ? [base, rawBase] : [rawBase];
		const brs = branch ? [branch, 'master', 'main'] : ['master', 'main'];
		bases.forEach(function (bb) {
			brs.forEach(function (bb2) {
				const u = bb + bb2 + '/package.json';
				if (urls.indexOf(u) === -1) urls.push(u);
			});
		});
		let idx = 0;
		function finishUpd(errA) {
			if (errA) {
				self.toast('error', tStr('РћР±РЅРѕРІР»РµРЅРёРµ РЅРµ СѓРґР°Р»РѕСЃСЊ: С„Р°Р№Р»С‹ РєРѕРґР° РЅРµ Р·Р°РјРµРЅРёР»РёСЃСЊ. РџРѕРїСЂРѕР±СѓР№С‚Рµ РѕР±РЅРѕРІРёС‚СЊ С‡РµСЂРµР· SSH (СЃРј. README)'));
				return;
			}
			let nv = '';
			try { nv = 'v' + String(JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8')).version).replace(/^v/i, ''); } catch (e) {}
			if (nv) self.toast('success', tStr('РћР±РЅРѕРІР»РµРЅРѕ РґРѕ ') + nv + tStr('. РџРµСЂРµР·Р°РїСѓСЃС‚РёС‚Рµ Volumio РІ СЃРµРєС†РёРё В«РћР±СЃР»СѓР¶РёРІР°РЅРёРµВ»') + tStr('. РџСЂРµР¶РЅРёРµ С„Р°Р№Р»С‹ РєРѕРґР° СЃРѕС…СЂР°РЅРµРЅС‹ РІ *.bak'));
			else self.toast('success', tStr('Р¤Р°Р№Р»С‹ РєРѕРґР° РѕР±РЅРѕРІР»РµРЅС‹. РџРµСЂРµР·Р°РїСѓСЃС‚РёС‚Рµ Volumio РІ СЃРµРєС†РёРё В«РћР±СЃР»СѓР¶РёРІР°РЅРёРµВ»') + tStr('. РџСЂРµР¶РЅРёРµ С„Р°Р№Р»С‹ РєРѕРґР° СЃРѕС…СЂР°РЅРµРЅС‹ РІ *.bak'));
			self.logger.info('[radio-for-me] РѕР±РЅРѕРІР»РµРЅРёРµ СЃ GitHub РїСЂРёРјРµРЅРµРЅРѕ: ' + nv);
		}
		const attempt = function () {
			if (idx >= urls.length) {
				self.toast('error', tStr('РћР±РЅРѕРІР»РµРЅРёРµ РЅРµ СѓРґР°Р»РѕСЃСЊ: GitHub РЅРµРґРѕСЃС‚СѓРїРµРЅ. РџРѕРїСЂРѕР±СѓР№С‚Рµ РїРѕР·Р¶Рµ РёР»Рё РѕР±РЅРѕРІРёС‚Рµ С‡РµСЂРµР· SSH (СЃРј. README)'));
				return;
			}
			const u = urls[idx];
			idx++;
			self.fetchText(u, function (err, txt) {
				if (err) return attempt();
				let pkg = null;
				try { pkg = JSON.parse(txt); } catch (eP) {}
				if (!pkg || !pkg.version) return attempt();
				const gv = 'v' + String(pkg.version).replace(/^v/i, '');
				const gd = pkg.releaseDate ? tStr(' РѕС‚ ') + String(pkg.releaseDate).split('-').reverse().join('.') : '';
				if (vcmp(gv, PLUGIN_VERSION) <= 0) {
					self.toast('info', tStr('РќР° GitHub ') + gv + gd + tStr(', Р° Р»РѕРєР°Р»СЊРЅРѕ ') + PLUGIN_VERSION + tStr(' вЂ” РѕР±РЅРѕРІР»РµРЅРёРµ РЅРµ С‚СЂРµР±СѓРµС‚СЃСЏ'));
					return;
				}
				run('git fetch origin', function (errF) {
					if (errF) {
						self.toast('error', tStr('РћР±РЅРѕРІР»РµРЅРёРµ РЅРµ СѓРґР°Р»РѕСЃСЊ: GitHub РЅРµРґРѕСЃС‚СѓРїРµРЅ. РџРѕРїСЂРѕР±СѓР№С‚Рµ РїРѕР·Р¶Рµ РёР»Рё РѕР±РЅРѕРІРёС‚Рµ С‡РµСЂРµР· SSH (СЃРј. README)'));
						return;
					}
					// v2.0.7: .bak-РєРѕРїРёРё С„Р°Р№Р»РѕРІ РєРѕРґР° РїРµСЂРµРґ Р·Р°РјРµРЅРѕР№ (РѕС‚РєР°С‚ вЂ” РєРѕРјР°РЅРґРѕР№ cp)
					['index.js', 'lang-en.js', 'package.json', 'README.md', '.gitignore'].forEach(function (f) {
						try { fs.copyFileSync(path.join(__dirname, f), path.join(__dirname, f + '.bak')); } catch (e) {}
					});
					const apply = function (br, cbA) {
						run('git checkout origin/' + br + ' -- index.js lang-en.js package.json README.md .gitignore', function (errC) {
							if (errC) {
								run('git checkout origin/' + br + ' -- index.js lang-en.js package.json', function (errC2) {
									cbA(errC2);
								});
								return;
							}
							cbA(null);
						});
					};
					if (branch) return apply(branch, finishUpd);
					run('git rev-parse --abbrev-ref origin/HEAD', function (errH, soH) {
						const rb = String(soH || '').trim().replace(/^origin\//, '');
						if (errH || !rb) {
							self.toast('error', tStr('РћР±РЅРѕРІР»РµРЅРёРµ РЅРµ СѓРґР°Р»РѕСЃСЊ: РЅРµ СѓРґР°Р»РѕСЃСЊ РѕРїСЂРµРґРµР»РёС‚СЊ РІРµС‚РєСѓ СЂРµРїРѕР·РёС‚РѕСЂРёСЏ. РћР±РЅРѕРІРёС‚Рµ С‡РµСЂРµР· SSH (СЃРј. README)'));
							return;
						}
						apply(rb, finishUpd);
					});
				});
			});
		};
		attempt();
	});
};


// РљСЌС€ uri СЃС‚Р°РЅС†РёР№: РЅРµ С‡РёС‚Р°РµРј СЃРїРёСЃРѕРє РЅР° РєР°Р¶РґС‹Р№ pushState
RadioForMe.prototype.stationUriSet = function (cb) {
	const self = this;
	if (self._uriCache && self._uriCacheTs && Date.now() - self._uriCacheTs < 30000) return cb(self._uriCache);
	self.getNativeStations().then(function (st) {
		const set = {};
		st.forEach(function (s) { if (s && s.uri) set[String(s.uri).trim()] = true; });
		self._uriCache = set;
		self._uriCacheTs = Date.now();
		cb(set);
	}).fail(function () { cb({}); });
};

// РЎР»РµР¶РµРЅРёРµ Р·Р° РїР»РµРµСЂРѕРј: socket.io РЅР° localhost:3000
RadioForMe.prototype.initPlayWatch = function () {
	const self = this;
	if (self._sock) return;
	try {
		let ioMod = null;
		try { ioMod = require('/volumio/node_modules/socket.io-client'); }
		catch (e1) { try { ioMod = require('socket.io-client'); } catch (e2) {} }
		if (!ioMod) {
			self.logger.warn('[radio-for-me] socket.io-client РЅРµРґРѕСЃС‚СѓРїРµРЅ вЂ” С€С‚СЂР°С„С‹ РїСЂРё РІРєР»СЋС‡РµРЅРёРё РѕС‚РєР»СЋС‡РµРЅС‹');
			return;
		}
		self._stateHandler = function (state) { self.onPlayerState(state); };
		self._sock = ioMod.connect('http://localhost:3000');
		self._sock.on('pushState', self._stateHandler);
		self.logger.info('[radio-for-me] playWatch: СЃР»РµР¶Сѓ Р·Р° СЃРѕСЃС‚РѕСЏРЅРёРµРј РїР»РµРµСЂР°');
	} catch (e) {
		self.logger.error('[radio-for-me] initPlayWatch: ' + e.message);
	}
};

// РћР±СЂР°Р±РѕС‚РєР° pushState: Р»СЋР±РѕРµ РЅР°С‡Р°Р»Рѕ РІРѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёСЏ СЃРЅРёРјР°РµС‚ РІРёСЃСЏС‰СѓСЋ РїРѕРїС‹С‚РєСѓ вЂ”
// РїРѕР»СЊР·РѕРІР°С‚РµР»СЊ РїРµСЂРµРєР»СЋС‡РёР»СЃСЏ, Р° РЅРµ СЃС‚Р°РЅС†РёСЏ СѓРјРµСЂР»Р°. РќРµРёРіСЂР°СЋС‰РµРµ СЃРѕСЃС‚РѕСЏРЅРёРµ СЃС‚Р°РЅС†РёРё
// Р·Р°РїСѓСЃРєР°РµС‚ С‚Р°Р№РјРµСЂ: РµСЃР»Рё РјСѓР·С‹РєР° С‚Р°Рє Рё РЅРµ РЅР°С‡Р°Р»Р°СЃСЊ, РїРѕРїС‹С‚РєР° С„РёРєСЃРёСЂСѓРµС‚СЃСЏ С‚РёС…Рѕ.
// РЁС‚СЂР°С„ вЂ” С‚РѕР»СЊРєРѕ РїСЂРё РїРѕРІС‚РѕСЂРЅРѕР№ РЅРµСѓРґР°С‡Рµ С‚РѕР№ Р¶Рµ СЃС‚Р°РЅС†РёРё РІ РїСЂРµРґРµР»Р°С… РѕРєРЅР° РїРѕРІС‚РѕСЂР°
RadioForMe.prototype.onPlayerState = function (state) {
	const self = this;
	const uri = String((state && state.uri) || '').trim();
	const status = String((state && state.status) || '');
	self._lastPushTs = Date.now();
	self._lastStatus = status;
	self._lastStateUri = uri;

	const cfg = self.readCheckCfg();
	if (!cfg.chk_enabled) return;

	// В«Р РµР¶РёРј СЃРµС‚РёВ» РЅРµ РІРµС‡РµРЅ: С‡РµСЂРµР· 10 РјРёРЅСѓС‚ СЃРЅРёРјР°РµС‚СЃСЏ СЃР°Рј
	if (self._networkMode && self._networkModeTs && Date.now() - self._networkModeTs > 600000) {
		self._networkMode = false;
		self._networkModeTs = 0;
	}

	// v1.7.4: РЅР°СЃС‚РѕСЏС‰РёР№ РѕСЃС‚Р°РЅРѕРІ вЂ” РѕРєРЅРѕ С‚РёС€РёРЅС‹; РёРіСЂР° вЂ” С‚Р°Р№РјРµСЂ РіР°СЃРёС‚СЃСЏ
	if (status === 'stop' && cfg.chk_after_stop) {
		if (self._stopTimer) { try { clearTimeout(self._stopTimer); } catch (e) {} }
		self._stopTimer = setTimeout(function () {
			self._stopTimer = null;
			self.runCheckRound(tStr('С‚РёС€РёРЅР° РїРѕСЃР»Рµ РѕСЃС‚Р°РЅРѕРІР°'));
		}, (cfg.chk_stop_wait || 15) * 60000);
	}
	if (status === 'play' && self._stopTimer) {
		try { clearTimeout(self._stopTimer); } catch (e) {}
		self._stopTimer = null;
	}
	if (status === 'play') {
		// Р—Р°РёРіСЂР°Р»Рѕ С‡С‚Рѕ СѓРіРѕРґРЅРѕ: РІРёСЃСЏС‰Р°СЏ РїРѕРїС‹С‚РєР° Р»СЋР±РѕР№ СЃС‚Р°РЅС†РёРё вЂ” РЅРµ РїСЂРѕРІР°Р»,
		// РїРѕР»СЊР·РѕРІР°С‚РµР»СЊ РїСЂРѕСЃС‚Рѕ РїРµСЂРµРєР»СЋС‡РёР»СЃСЏ РёР»Рё РјСѓР·С‹РєР° РІСЃС‘-С‚Р°РєРё РЅР°С‡Р°Р»Р°СЃСЊ
		if (self._pendingFail) {
			try { clearTimeout(self._pendingFail.timer); } catch (e) {}
			self._pendingFail = null;
		}
		self._networkMode = false;
		if (uri) {
			self._lastPlayed = { uri: uri, ts: Date.now() };
			self.onPlaySuccess(uri);
		}
		return;
	}
	if (!uri || !cfg.chk_on_play) return;
	if (self._networkMode) return;
	if (self._pendingFail && self._pendingFail.uri === uri) return;
	// РЎС‚Р°РЅС†РёСЏ С‚РѕР»СЊРєРѕ С‡С‚Рѕ РёРіСЂР°Р»Р°: СЃС‚РѕРї/РїР°СѓР·Р° вЂ” РґРµР№СЃС‚РІРёРµ РїРѕР»СЊР·РѕРІР°С‚РµР»СЏ РёР»Рё РєРѕРЅРµС†
	// СЌС„РёСЂР°, Р° РЅРµ РїСЂРѕРІР°Р» РїРѕРґРєР»СЋС‡РµРЅРёСЏ. РќРµ СЃС‡РёС‚Р°РµРј РїРѕРїС‹С‚РєРѕР№ 5 РјРёРЅСѓС‚ РїРѕСЃР»Рµ РёРіСЂС‹
	const lp = self._lastPlayed;
	if (lp && lp.uri === uri && Date.now() - lp.ts < 300000) return;
	if (self._strikeCool && self._strikeCool[uri] && Date.now() - self._strikeCool[uri] < 15000) return;
	self.stationUriSet(function (set) {
		if (!set[uri]) return;
		if (self._pendingFail && self._pendingFail.uri === uri) return;
		self._pendingFail = { uri: uri, timer: setTimeout(function () {
			self._pendingFail = null;
			self.onPlayFail(uri);
		}, CHK_FAIL_WAIT) };
	});
};

// РЎС‚Р°РЅС†РёСЏ Р·Р°РёРіСЂР°Р»Р°: СЃРЅРёРјР°РµРј С€С‚СЂР°С„С‹ Рё СЃР»РµРґ РЅРµСѓРґР°С‡Рё, РІС‹РІРѕРґРёРј РёР· РР—РћР›РЇРўРћР Рђ
RadioForMe.prototype.onPlaySuccess = function (uri) {
	const self = this;
	self.stationUriSet(function (set) {
		if (!set[uri]) return;
		try {
			const data = readDataFile();
			const rec = findRecordByUri(uri) || ensureStationRec(data, uri, uri);
			if (!rec) return;
			let changed = 0;
			let revived = false;
			if (rec.strikes) { delete rec.strikes; changed++; }
			if (rec.failTs) { delete rec.failTs; changed++; }
			if (restoreRecCategory(rec, data)) { revived = true; changed++; }
			if (changed) {
				writeDataFile(data);
				syncLabor(data);
				if (revived) self.toast('success', 'РЎС‚Р°РЅС†РёСЏ Р·Р°РёРіСЂР°Р»Р° вЂ” РІС‹РІРµРґРµРЅР° РёР· РР—РћР›РЇРўРћР Рђ РІ РїСЂРµР¶РЅСЋСЋ РєР°С‚РµРіРѕСЂРёСЋ');
			}
		} catch (e) {}
	});
};

// v2.0.18: РїРµСЂРµС…РІР°С‚ РЅР° СЃР°РјРѕР№ РјР°С€РёРЅРµ СЃРѕСЃС‚РѕСЏРЅРёР№ вЂ” РЅР°СЃС‚РѕСЏС‰РёР№ Р°РґСЂРµСЃР°С‚ РґРѕР±Р°РІР»РµРЅРёР№
// РІ РѕС‡РµСЂРµРґСЊ (Р¶РёРІРѕР№ Р¶СѓСЂРЅР°Р» С‚Р°РїР°: CoreStateMachine::addQueueItems, СЃР»РµРґРѕРј
// В«Adding Item to queue: http://вЂ¦В»). РћР±С‘СЂС‚РєР° РЅР° commandRouter.addQueueItems
// СЂРµР°Р»СЊРЅС‹С… С‚Р°РїРѕРІ РЅРµ РІРёРґРёС‚: СЏРґСЂРѕ Р·РѕРІС‘С‚ stateMachine РЅР°РїСЂСЏРјСѓСЋ. Р•СЃР»Рё stateMachine
// РµС‰С‘ РЅРµ СЃРѕР·РґР°РЅ РІ РјРѕРјРµРЅС‚ Р·Р°РіСЂСѓР·РєРё РїР»Р°РіРёРЅР° вЂ” РїРѕРїС‹С‚РєР° РєР°Р¶РґС‹Рµ 500 РјСЃ РґРѕ 2 РјРёРЅСѓС‚
RadioForMe.prototype.installStateMachineHook = function () {
	const self = this;
	const cr = this.commandRouter;
	const ATTEMPTS = 240; // 240 Г— 500 РјСЃ = 2 РјРёРЅСѓС‚С‹
	let n = 0;
	const tryWrap = function () {
		try {
			const sm = cr && cr.stateMachine;
			if (!sm) { if (++n < ATTEMPTS) setTimeout(tryWrap, 500); return; }
			if (sm.__rfmTapPatched) return;
			sm.__rfmTapPatched = true;
			const wrapSm = function (name) {
				try {
					let owner = sm;
					let desc = Object.getOwnPropertyDescriptor(sm, name);
					if (!desc) {
						owner = Object.getPrototypeOf(sm);
						if (!owner) return;
						desc = Object.getOwnPropertyDescriptor(owner, name);
					}
					if (!desc || typeof desc.value !== 'function') return;
					if (desc.value.__rfmTap) return;
					const orig = desc.value;
					const fn = function () {
						const args = Array.prototype.slice.call(arguments);
						try { self.tapFilterReplaceItems(args[0], 'sm.' + name); } catch (e) {
							self.logger.error('[radio-for-me] tap(sm.' + name + '): ' + (e && e.message ? e.message : e));
						}
						return orig.apply(this, args);
					};
					fn.__rfmTap = true;
					try { Object.defineProperty(owner, name, { value: fn, writable: true, configurable: true }); }
					catch (e1) {}
					self.logger.info('[radio-for-me] play-РїРµСЂРµС…РІР°С‚ СѓСЃС‚Р°РЅРѕРІР»РµРЅ: sm/' + name);
				} catch (e) {}
			};
			wrapSm('addQueueItems');
			wrapSm('clearAddPlayItems');
		} catch (e) {}
	};
	tryWrap();
};

// v2.0.11: С‚Р°Рї-РїРµСЂРµРєР»СЋС‡РµРЅРёРµ РїРѕ РїРµСЂРµС…РІР°С‚Сѓ РІРѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёСЏ.
// РљР°Р¶РґС‹Р№ С‚Р°Рї РїРѕ PLAY (Рё РїРѕ Р»СЋР±РѕРјСѓ РїСѓРЅРєС‚Сѓ РЅР°С€РёС… СЃРїРёСЃРєРѕРІ) РїСЂРѕС…РѕРґРёС‚ С‡РµСЂРµР·
// commandRouter.play вЂ” РѕР±С‘СЂС‚РєР° РІРёРґРёС‚ Р°РґСЂРµСЃ Рё СЂРµС€Р°РµС‚:
//   вЂў С‚Р°Рї РїРѕ РЈР–Р• РёРіСЂР°СЋС‰РµР№ СЃС‚Р°РЅС†РёРё вЂ” СЃРґРІРёРі СѓРєР°Р·Р°С‚РµР»СЏ РїРѕС‚РѕРєР° РїРѕ РєСЂСѓРіСѓ
//     (РѕСЃРЅРѕРІРЅРѕР№ в†’ СЂРµР·РµСЂРІ 1 в†’ вЂ¦ в†’ СЃРЅРѕРІР° РѕСЃРЅРѕРІРЅРѕР№), С‚РѕСЃС‚ Рё Р·Р°РїРёСЃСЊ РІ Р¶СѓСЂРЅР°Р»;
//   вЂў С‚Р°Рї РїРѕ СЃС‚Р°РЅС†РёРё, РєРѕРіРґР° РёРіСЂР°РµС‚ РґСЂСѓРіР°СЏ РёР»Рё С‚РёС€РёРЅР° вЂ” РёРіСЂР°РµС‚ РїРѕСЃР»РµРґРЅРёР№
//     РІС‹Р±СЂР°РЅРЅС‹Р№ РїРѕС‚РѕРє СЌС‚РѕР№ СЃС‚Р°РЅС†РёРё (СЃРµСЃСЃРёРѕРЅРЅР°СЏ РїР°РјСЏС‚СЊ СѓРєР°Р·Р°С‚РµР»РµР№);
//   вЂў СЃС‚Р°РЅС†РёР№ Р±РµР· СЂРµР·РµСЂРІРѕРІ С‚Р°Рї РЅРµ РєР°СЃР°РµС‚СЃСЏ (С†РёС„СЂР° РѕСЃС‚Р°С‘С‚СЃСЏ В«1В»).
// РџРµСЂРµС…РІР°С‚ РїСЂРѕР·СЂР°С‡РµРЅ: РІСЃС‘, С‡С‚Рѕ РЅРµ СЂР°СЃРїРѕР·РЅР°РЅРѕ РєР°Рє С‚Р°Рї-РїРµСЂРµРєР»СЋС‡РµРЅРёРµ, РёРґС‘С‚ РІ
// С€С‚Р°С‚РЅС‹Р№ РІС‹Р·РѕРІ Р±РµР· РёР·РјРµРЅРµРЅРёР№; Р»СЋР±Р°СЏ РѕС€РёР±РєР° РІ Р»РѕРіРёРєРµ вЂ” С€С‚Р°С‚РЅРѕРµ РїРѕРІРµРґРµРЅРёРµ
RadioForMe.prototype.installPlayInterceptor = function () {
	const self = this;
	const cr = this.commandRouter;
	try {
		if (!cr || cr.__rfmTapPatched) return;
		cr.__rfmTapPatched = true;
		// v2.0.18: РјР°С€РёРЅР° СЃРѕСЃС‚РѕСЏРЅРёР№ вЂ” РЅР°СЃС‚РѕСЏС‰РёР№ Р°РґСЂРµСЃР°С‚ РґРѕР±Р°РІР»РµРЅРёР№ РІ РѕС‡РµСЂРµРґСЊ
		self.installStateMachineHook();
		// v2.0.15: РїРµСЂРµС…РІР°С‚ РІРµС€Р°РµРј Рё РЅР° СЌРєР·РµРјРїР»СЏСЂ, Рё РЅР° РїСЂРѕС‚РѕС‚РёРї РєР»Р°СЃСЃР°
		// commandRouter (СЏРґСЂРѕ РјРѕР¶РµС‚ РІС‹Р·С‹РІР°С‚СЊ РјРµС‚РѕРґ С‡РµСЂРµР· РґСЂСѓРіРѕР№ СЌРєР·РµРјРїР»СЏСЂ).
		// РљР°РЅРґРёРґР°С‚С‹ РёС‰СѓС‚СЃСЏ РїРѕ РїРѕРґСЃС‚СЂРѕРєР°Рј play/replace Р±РµР· СѓС‡С‘С‚Р° СЂРµРіРёСЃС‚СЂР°,
		// РєР»Р°СЃСЃ РґРѕРїРѕР»РЅРёС‚РµР»СЊРЅРѕ РґРѕСЃС‚Р°С‘С‚СЃСЏ РёР· require.cache. Р”РёР°РіРЅРѕСЃС‚РёРєР° (diag)
		// РїРµС‡Р°С‚Р°РµС‚ РІСЃС‘, С‡С‚Рѕ РґРѕСЃС‚СѓРїРЅРѕ, вЂ” С‚РёС…РёС… РїСѓС‚РµР№ Р±РѕР»СЊС€Рµ РЅРµС‚
		const proto = Object.getPrototypeOf(cr) || {};
		const isReplaceName = function (n) {
			if (/replace/i.test(n) && /play/i.test(n)) return true;
			// v2.0.16: РјРµС‚РѕРґС‹ РїРѕСЃС‚СЂРѕРµРЅРёСЏ РѕС‡РµСЂРµРґРё вЂ” С‚РѕС‡РєР° РїРѕРґРјРµРЅС‹ Р°РґСЂРµСЃР° РґРѕ
			// С‚РѕРіРѕ, РєР°Рє uri СѓР№РґС‘С‚ РІ MPD (РїРѕС‚РѕРј РјРµРЅСЏС‚СЊ РїРѕР·РґРЅРѕ)
			return n === 'addQueueItems' || n === 'pushQueueItems' || n === 'clearAddPlayItems';
		};
		const isPlayName = function (n) { return n === 'play' || n === 'playerPlay' || n === 'volumioPlay'; };
		const names = [];
		const scan = function (obj) {
			try {
				Object.getOwnPropertyNames(obj).forEach(function (n) {
					if (typeof obj[n] === 'function' && (isReplaceName(n) || isPlayName(n)) && names.indexOf(n) === -1) names.push(n);
				});
			} catch (e) {}
		};
		scan(cr); scan(proto);
		// v2.0.16: РѕС‡РµСЂРµРґСЊ вЂ” С‚РѕР¶Рµ С†РµР»СЊ РїРµСЂРµС…РІР°С‚Р°: РІРЅСѓС‚СЂРµРЅРЅРёРµ РІС‹Р·РѕРІС‹ СЏРґСЂР°
		// (this.addQueueItems / playQueue.addQueueItems) РёРґСѓС‚ РґРёРЅР°РјРёС‡РµСЃРєРё
		try {
			const pq = cr.stateMachine && cr.stateMachine.playQueue;
			if (pq) { scan(Object.getPrototypeOf(pq) || {}); self._rfmPQ = pq; }
		} catch (e) {}
		// РєР»Р°СЃСЃ commandRouter вЂ” РїРѕ require.cache: СЌРєР·РµРјРїР»СЏСЂ Сѓ СЏРґСЂР° РјРѕР¶РµС‚ Р±С‹С‚СЊ
		// РґСЂСѓРіРёРј, Р° РїСЂРѕС‚РѕС‚РёРї Сѓ РєР»Р°СЃСЃР° РѕР±С‰РёР№
		let crClass = null;
		try {
			const m = require('/volumio/app/commandRouter.js');
			if (m && m.prototype) crClass = m;
		} catch (e) {}
		if (!crClass) {
			try {
				Object.keys(require.cache).some(function (k) {
					const ex = require.cache[k] && require.cache[k].exports;
					if (ex && ex.prototype && typeof ex.prototype.volumioReplaceandPlayItems === 'function') { crClass = ex; return true; }
					return false;
				});
			} catch (e) {}
		}
		if (crClass) {
			try {
				Object.getOwnPropertyNames(crClass.prototype).forEach(function (n) {
					if (typeof crClass.prototype[n] === 'function' && (isReplaceName(n) || isPlayName(n)) && names.indexOf(n) === -1) names.push(n);
				});
			} catch (e) {}
		}
		// РґРёР°РіРЅРѕСЃС‚РёРєР°: С‡С‚Рѕ СЂРµР°Р»СЊРЅРѕ РґРѕСЃС‚СѓРїРЅРѕ РЅР° СЌРєР·РµРјРїР»СЏСЂРµ, РїСЂРѕС‚РѕС‚РёРїРµ Рё РєР»Р°СЃСЃРµ
		setTimeout(function () {
			try {
				const cName = (cr && cr.constructor && cr.constructor.name) || '?';
				const cls = crClass ? (crClass.name || 'anon') : 'РЅРµ РЅР°Р№РґРµРЅ';
				self.logger.info('[radio-for-me] diag: commandRouter=' + cName +
					'; РєР»Р°СЃСЃ=' + cls +
					'; replace-РјРµС‚РѕРґС‹=[' + names.filter(isReplaceName).join(', ') + ']' +
					'; typeof: play=' + (typeof cr.play) +
					', playerPlay=' + (typeof cr.playerPlay) +
					', volumioReplaceandPlayItems=' + (typeof cr.volumioReplaceandPlayItems) +
					' (РїСЂРѕС‚РѕС‚РёРї: ' + (typeof proto.volumioReplaceandPlayItems) + ')' +
					' (РєР»Р°СЃСЃ: ' + (crClass ? typeof crClass.prototype.volumioReplaceandPlayItems : '-') + ')');
			} catch (e) {}
		}, 3000);
		const wrapped = [];
		const pending = names.slice();
		const wrapOn = function (obj, name, tag, isReplace) {
			try {
				obj.__rfmTapNames = obj.__rfmTapNames || {};
				if (obj.__rfmTapNames[name]) return true;
				const desc = Object.getOwnPropertyDescriptor(obj, name);
				if (!desc || typeof desc.value !== 'function') return false;
				if (desc.value.__rfmTap) { obj.__rfmTapNames[name] = true; return true; }
				const orig = desc.value;
				const fn = function () {
					const args = Array.prototype.slice.call(arguments);
					try {
						if (isReplace) {
							self.tapFilterReplaceItems(args[0], name);
						} else {
							const d = self.tapFilterPlay(args[0]);
							if (d && d.__rfmSkip) return libQ.resolve();
							if (d !== undefined) args[0] = d;
						}
					} catch (e) {
						self.logger.error('[radio-for-me] tap(' + name + '): ' + (e && e.message ? e.message : e));
					}
					return orig.apply(this, args);
				};
				fn.__rfmTap = true;
				obj.__rfmTapNames[name] = true;
				Object.defineProperty(obj, name, { value: fn, writable: true, configurable: true, enumerable: desc.enumerable });
				wrapped.push(tag + '/' + name);
				return true;
			} catch (e) { return false; }
		};
		const wrapMethod = function (name) {
			const isReplace = isReplaceName(name);
			if (Object.prototype.hasOwnProperty.call(cr, name)) return wrapOn(cr, name, 'own', isReplace);
			if (Object.prototype.hasOwnProperty.call(proto, name)) return wrapOn(proto, name, 'proto', isReplace);
			if (crClass && Object.prototype.hasOwnProperty.call(crClass.prototype, name)) return wrapOn(crClass.prototype, name, 'class', isReplace);
			// v2.0.16: РЅРёР¶РЅРёР№ СѓСЂРѕРІРµРЅСЊ вЂ” РѕС‡РµСЂРµРґСЊ РІРѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёСЏ
			try {
				const pq = self._rfmPQ || (cr.stateMachine && cr.stateMachine.playQueue);
				if (pq) {
					if (Object.prototype.hasOwnProperty.call(pq, name)) return wrapOn(pq, name, 'queue', isReplace);
					const pqp = Object.getPrototypeOf(pq) || {};
					if (Object.prototype.hasOwnProperty.call(pqp, name)) return wrapOn(pqp, name, 'queueProto', isReplace);
				}
			} catch (e) {}
			return false;
		};
		const tick = function () {
			const still = [];
			for (let i = 0; i < pending.length; i++) { if (!wrapMethod(pending[i])) still.push(pending[i]); }
			pending.length = 0;
			for (let j = 0; j < still.length; j++) pending.push(still[j]);
			return pending.length === 0;
		};
		if (tick()) {
			self.logger.info('[radio-for-me] play-РїРµСЂРµС…РІР°С‚ СѓСЃС‚Р°РЅРѕРІР»РµРЅ: ' + wrapped.join(', '));
		} else {
			let rTry = 0;
			const rTimer = setInterval(function () {
				rTry++;
				if (tick() || rTry > 240) {
					clearInterval(rTimer);
					if (pending.length) self.logger.warn('[radio-for-me] РїРµСЂРµС…РІР°С‚ РЅРµ РІСЃС‚Р°Р» Р·Р° 2 РјРёРЅСѓС‚С‹ вЂ” РЅРµ РЅР°Р№РґРµРЅС‹: ' + pending.join(', ') + ' (СЃРј. diag РІС‹С€Рµ)');
					else self.logger.info('[radio-for-me] play-РїРµСЂРµС…РІР°С‚ СѓСЃС‚Р°РЅРѕРІР»РµРЅ: ' + wrapped.join(', '));
				}
			}, 500);
		}
	} catch (e) {
		self.logger.error('[radio-for-me] installPlayInterceptor: ' + e.message);
	}
};

// v2.0.21: СЃС‚РѕСЂРѕР¶ РјС‘СЂС‚РІРѕРіРѕ РїРѕС‚РѕРєР°. markPlayAttempt С„РёРєСЃРёСЂСѓРµС‚ РѕР¶РёРґР°РЅРёРµ РЅР°С‡Р°Р»Р°
// РІРѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёСЏ РїРѕСЃР»Рµ РґРѕР±Р°РІР»РµРЅРёСЏ РІ РѕС‡РµСЂРµРґСЊ; РµСЃР»Рё Р·Р° DEAD_STREAM_WAIT СЃРµРєСѓРЅРґ
// РЅР°С€Р° СЃС‚Р°РЅС†РёСЏ С‚Р°Рє Рё РЅРµ Р·Р°РёРіСЂР°Р»Р° (РєСЂР°СЃРЅС‹Р№ С‚РѕСЃС‚ СЏРґСЂР°, СЃС‚Р°С‚СѓСЃ stop), РїРѕС‚РѕРє
// СЃС‡РёС‚Р°РµС‚СЃСЏ РјС‘СЂС‚РІС‹Рј вЂ” Р°РІС‚РѕРјР°С‚РёС‡РµСЃРєРёР№ РїРµСЂРµС…РѕРґ РЅР° СЃР»РµРґСѓСЋС‰РёР№ РїРѕС‚РѕРє С†РµРїРѕС‡РєРё,
// РєР°Рє РїСЂРё С‚Р°РїРµ. РџРѕРіРёР±С€РёРµ Р°РґСЂРµСЃР° РґРµСЂР¶Р°С‚СЃСЏ РІ СЃРµСЃСЃРёРѕРЅРЅРѕРј РЅР°Р±РѕСЂРµ Рё РїРѕРІС‚РѕСЂРЅРѕ РЅРµ
// РїСЂРѕР±СѓСЋС‚СЃСЏ; РјРµСЂС‚РІР° РІСЃСЏ С†РµРїРѕС‡РєР° вЂ” СѓС‡С‘С‚ РЅРµСѓРґР°С‡Рё С€С‚Р°С‚РЅС‹Рј РјРµС…Р°РЅРёР·РјРѕРј
// (onPlayFail: РѕРєРЅРѕ РїРѕРІС‚РѕСЂР°, С€С‚СЂР°С„, РР—РћР›РЇРўРћР ). В«PlayВ» С‡СѓР¶РѕР№ СЃС‚Р°РЅС†РёРё РїРѕРїС‹С‚РєСѓ
// РЅРµ СЃРЅРёРјР°РµС‚ вЂ” РїРѕРґС‚РІРµСЂР¶РґР°С‚СЊ РґРѕР»Р¶РµРЅ РёРјРµРЅРЅРѕ РїРѕС‚РѕРє РЅР°С€РµР№ Р·Р°РїРёСЃРё
RadioForMe.prototype.markPlayAttempt = function (uri) {
	const self = this;
	const u = String(uri || '').trim();
	if (!u || u.indexOf('http') !== 0) return;
	if (self._checkRunning) return; // Сѓ РїСЂРѕРіРѕРЅР° Р°РІС‚РѕРїСЂРѕРІРµСЂРєРё СЃРІРѕСЏ РїСЂРѕРІРµСЂРєР° Р¶РёРІРѕСЃС‚Рё
	if (self._deadBusy) return; // Р°РІС‚Рѕ-РїРµСЂРµС…РѕРґ СѓР¶Рµ РІ РґРµР»Рµ
	self._playAttempt = { uri: u, ts: Date.now() };
	if (self._deadTimer) { try { clearTimeout(self._deadTimer); } catch (e) {} }
	self._deadTimer = setTimeout(function () {
		self._deadTimer = null;
		try { self.checkDeadStream(u); } catch (e) {}
	}, DEAD_STREAM_WAIT);
};

RadioForMe.prototype.checkDeadStream = function (attemptUri) {
	const self = this;
	if (!self._playAttempt) return;
	if (self._lastStatus === 'play') { self._playAttempt = null; return; }
	const rec = findRecordByUri(attemptUri);
	if (!rec) { self._playAttempt = null; return; }
	// РёРіСЂР°РµС‚ РґСЂСѓРіР°СЏ СЃС‚Р°РЅС†РёСЏ вЂ” РїРѕР»СЊР·РѕРІР°С‚РµР»СЊ СѓС€С‘Р» СЃР°Рј, РїРѕС‚РѕРє РЅРµ РІРёРЅРѕРІР°С‚
	const playingUri = String(self._lastStateUri || '').trim();
	if (playingUri && playingUri !== String(attemptUri).trim()) {
		const prec = findRecordByUri(playingUri);
		if (!prec || String(prec.uri || '').trim() !== String(rec.uri || '').trim()) {
			self._playAttempt = null;
			self.logger.info('[radio-for-me] СЃС‚РѕСЂРѕР¶ РїРѕС‚РѕРєР°: РёРіСЂР°РµС‚ РґСЂСѓРіР°СЏ СЃС‚Р°РЅС†РёСЏ вЂ” РЅР°Р±Р»СЋРґРµРЅРёРµ СЃРЅСЏС‚Рѕ');
			return;
		}
	}
	self._playAttempt = null;
	const chain = self.tapChain(rec);
	const primary = String(rec.uri).trim();
	self._deadStreams = self._deadStreams || {};
	const deadSet = self._deadStreams[primary] = self._deadStreams[primary] || {};
	deadSet[String(attemptUri).trim()] = true;
	const startIdx = Math.max(0, chain.indexOf(String(attemptUri).trim()));
	let target = null;
	for (let k = 1; k <= chain.length; k++) {
		const cand = chain[(startIdx + k) % chain.length];
		if (!deadSet[String(cand).trim()]) { target = cand; break; }
	}
	if (!target) {
		self.logger.warn('[radio-for-me] СЃС‚РѕСЂРѕР¶ РїРѕС‚РѕРєР°: РІСЃСЏ С†РµРїРѕС‡РєР° В«' + (rec.name || primary) + 'В» РЅРµ РѕС‚РІРµС‡Р°РµС‚ (' + chain.length + ' С€С‚.)');
		self.toast('error', tStr('РџРѕС‚РѕРє РЅРµ РѕС‚РІРµС‡Р°РµС‚ вЂ” СЂРµР·РµСЂРІРѕРІ Р±РѕР»СЊС€Рµ РЅРµС‚: ') + (rec.name || primary));
		self.onPlayFail(primary);
		return;
	}
	self._tapPointers = self._tapPointers || {};
	self._tapPointers[primary] = target;
	self._deadBusy = true;
	self.logger.warn('[radio-for-me] СЃС‚РѕСЂРѕР¶ РїРѕС‚РѕРєР°: ' + String(attemptUri).slice(0, 90) + ' РЅРµ РѕС‚РІРµС‡Р°РµС‚ в†’ РїРµСЂРµС…РѕР¶Сѓ РЅР° ' + target);
	self.toast('error', tStr('РџРѕС‚РѕРє РЅРµ РѕС‚РІРµС‡Р°РµС‚ вЂ” РїРµСЂРµС…РѕР¶Сѓ РЅР° СЂРµР·РµСЂРІ: ') + (rec.name || target));
	self.markPlayAttempt(target);
	self.playUriWithRetry(target, rec.name || target, function (ok) {
		self._deadBusy = false;
		if (ok) self.logger.info('[radio-for-me] СЃС‚РѕСЂРѕР¶ РїРѕС‚РѕРєР°: РїРµСЂРµС…РѕРґ РїРѕРґС‚РІРµСЂР¶РґС‘РЅ в†’ ' + target);
		else self.logger.warn('[radio-for-me] СЃС‚РѕСЂРѕР¶ РїРѕС‚РѕРєР°: РїРµСЂРµС…РѕРґ РЅРµ РїРѕРґС‚РІРµСЂРґРёР»СЃСЏ вЂ” ' + target);
	});
};

// РЈРєР°Р·Р°С‚РµР»СЊ РїРѕС‚РѕРєР° СЃС‚Р°РЅС†РёРё (СЃРµСЃСЃРёРѕРЅРЅС‹Р№): РѕСЃРЅРѕРІРЅРѕР№ Р°РґСЂРµСЃ в†’ С‚РµРєСѓС‰РёР№ Р°РґСЂРµСЃ
RadioForMe.prototype.tapPointer = function (primaryUri) {
	this._tapPointers = this._tapPointers || {};
	return this._tapPointers[String(primaryUri).trim()];
};

// Р¦РµРїРѕС‡РєР° РїРѕС‚РѕРєРѕРІ Р·Р°РїРёСЃРё: РѕСЃРЅРѕРІРЅРѕР№ + СЂРµР·РµСЂРІС‹ (Р±РµР· РїРѕРІС‚РѕСЂРѕРІ)
RadioForMe.prototype.tapChain = function (rec) {
	const chain = [String(rec.uri).trim()];
	if (Array.isArray(rec.alternates)) {
		for (const a of rec.alternates) {
			const t = String(a).trim();
			if (t && chain.indexOf(t) === -1) chain.push(t);
		}
	}
	return chain;
};

// Р¤РёР»СЊС‚СЂ РІРѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёСЏ: СЂРµС€Р°РµС‚, С‡С‚Рѕ РёРіСЂР°С‚СЊ РІРјРµСЃС‚Рѕ Р·Р°РїСЂРѕС€РµРЅРЅРѕРіРѕ Р°РґСЂРµСЃР°
RadioForMe.prototype.tapFilterPlay = function (data) {
	const self = this;
	// v2.0.16: РІС…РѕРґ Р»РѕРіРёСЂСѓРµС‚СЃСЏ РІСЃРµРіРґР° вЂ” volumioPlay РІС‹Р·С‹РІР°РµС‚СЃСЏ РёРЅРґРµРєСЃРѕРј (С‡РёСЃР»РѕРј)
	self.logger.info('[radio-for-me] play-РІС…РѕРґ(play): С‚РёРї=' + typeof data +
		(data && typeof data === 'object' ? ' uri=' + String(data.uri || '').slice(0, 120) : ''));
	if (!data || typeof data !== 'object') return data;
	if (self._switchBusy) return data; // СЃРІРѕСЏ СЃРѕР±СЃС‚РІРµРЅРЅР°СЏ РїРѕРґР°С‡Р° вЂ” Р±РµР· Р»РѕРіРёРєРё
	const uri = String(data.uri || '').trim();
	if (!uri) return data;
	// v2.0.12: С„РёР»СЊС‚СЂ РїРѕ service СЃРЅСЏС‚ вЂ” С‚Р°Рї РёР· СЂРµС€С‘С‚РєРё РїСЂРёС…РѕРґРёС‚ СЃРѕ СЃРІРѕРёРј
	// Р·РЅР°С‡РµРЅРёРµРј service (mywebradio Рё С‚.Рї.); РїСЂРёРЅР°РґР»РµР¶РЅРѕСЃС‚СЊ СЃС‚Р°РЅС†РёРё
	// РЅР°РґС‘Р¶РЅРѕ РѕРїСЂРµРґРµР»СЏРµС‚СЃСЏ Р°РґСЂРµСЃРѕРј С‡РµСЂРµР· findRecordByUri
	if (uri.indexOf('http') !== 0) return data;
	self.logger.info('[radio-for-me] play-РІС…РѕРґ: service=' + String(data.service || '') + ' uri=' + uri.slice(0, 120));

	const rec = findRecordByUri(uri);
	if (!rec) {
		self.logger.info('[radio-for-me] tap-РїСЂРѕРїСѓСЃРє: Р·Р°РїРёСЃСЊ РЅРµ РЅР°Р№РґРµРЅР°');
		return data; // РЅРµ РЅР°С€Р° СЃС‚Р°РЅС†РёСЏ вЂ” РїСЂРѕРїСѓСЃРєР°РµРј РєР°Рє РµСЃС‚СЊ
	}
	const chain = self.tapChain(rec);
	const primary = String(rec.uri).trim();
	const playingUri = String(self._lastStateUri || '').trim();
	const playing = (self._lastStatus === 'play' && playingUri);
	const recOfPlaying = playing ? (findRecordByUri(playingUri) || null) : null;
	// v2.0.19: Р·Р°РїРёСЃРё СЃСЂР°РІРЅРёРІР°РµРј РїРѕ РїРµСЂРІРёС‡РЅРѕРјСѓ Р°РґСЂРµСЃСѓ вЂ” findRecordByUri РєР°Р¶РґС‹Р№
// СЂР°Р· РїР°СЂСЃРёС‚ С„Р°Р№Р» Рё РІРѕР·РІСЂР°С‰Р°РµС‚ РЅРѕРІС‹Р№ РѕР±СЉРµРєС‚, СЃСЂР°РІРЅРµРЅРёРµ СЃСЃС‹Р»РѕРє РІСЃРµРіРґР° Р»РѕР¶РЅРѕ
		const sameStation = playing && (playingUri === uri ||
			(recOfPlaying && String(recOfPlaying.uri || '').trim() === primary));
	const cur = self.tapPointer(primary) || primary;

	if (sameStation) {
		// РџРѕРІС‚РѕСЂРЅС‹Р№ С‚Р°Рї РїРѕ РёРіСЂР°СЋС‰РµР№ СЃС‚Р°РЅС†РёРё: СЃР»РµРґСѓСЋС‰РёР№ РїРѕС‚РѕРє С†РµРїРѕС‡РєРё
		if (chain.length < 2) {
			self.logger.info('[radio-for-me] С‚Р°Рї: СЂРµР·РµСЂРІРѕРІ РЅРµС‚ вЂ” ' + (rec.name || uri));
			return data;
		}
		if (self._tapBusy) {
			self.logger.info('[radio-for-me] С‚Р°Рї-РїСЂРѕРїСѓСЃРє: Р·Р°РјРѕРє С‚Р°РїР° (400 РјСЃ)');
			return data;
		}
		self._tapBusy = true;
		setTimeout(function () { self._tapBusy = false; }, 400);
		let idx = chain.indexOf(cur);
		if (idx === -1) idx = 0;
		const next = (idx + 1) % chain.length;
		const target = chain[next];
		self._tapPointers = self._tapPointers || {};
		self._tapPointers[primary] = target;
		const label = rec.name || uri;
		const isBack = next === 0;
		self.playUriWithRetry(target, label, function (ok) {
			if (ok) {
				self.logger.info('[radio-for-me] С‚Р°Рї-РїРµСЂРµРєР»СЋС‡РµРЅРёРµ: ' + label + ' в†’ ' + target);
				self.toast('success', (isBack ? 'Р’РѕР·РІСЂР°С‚ РЅР° РѕСЃРЅРѕРІРЅРѕР№ РїРѕС‚РѕРє: ' : 'РџРµСЂРµРєР»СЋС‡РµРЅРѕ РЅР° СЂРµР·РµСЂРІ: ') + target);
			} else {
				self.logger.warn('[radio-for-me] С‚Р°Рї-РїРµСЂРµРєР»СЋС‡РµРЅРёРµ РЅРµ РїРѕРґС‚РІРµСЂРґРёР»РѕСЃСЊ: ' + target);
			}
		});
		return { __rfmSkip: true };
	}

	// РќРµРёРіСЂР°СЋС‰Р°СЏ СЃС‚Р°РЅС†РёСЏ (РёР»Рё РёРіСЂР°СЋС‰Р°СЏ РґСЂСѓРіР°СЏ): РїРѕРґСЃС‚Р°РІР»СЏРµРј РїРѕСЃР»РµРґРЅРёР№ РІС‹Р±РѕСЂ
	self._tapPointers = self._tapPointers || {};
	if (cur !== uri) {
		data = Object.assign({}, data, { uri: cur });
		self.logger.info('[radio-for-me] С‚Р°Рї: РёРіСЂР°РµРј РїРѕСЃР»РµРґРЅРёР№ РІС‹Р±РѕСЂ вЂ” ' + (rec.name || uri) + ' в†’ ' + cur);
	}
	self._tapPointers[primary] = cur;
	return data;
};

// v2.0.13: С‚Р°Рї РёР· СЂРµС€С‘С‚РєРё РїСЂРѕС…РѕРґРёС‚ С‡РµСЂРµР· volumioReplaceandPlayItems.
// Р”Р°РЅРЅС‹Рµ РјРѕРіСѓС‚ РїСЂРёР№С‚Рё РєР°Рє РѕР±СЉРµРєС‚-СЌР»РµРјРµРЅС‚, РјР°СЃСЃРёРІ СЌР»РµРјРµРЅС‚РѕРІ РёР»Рё {list: [...]}.
// Р”Р»СЏ РєР°Р¶РґРѕР№ СЃС‚Р°РЅС†РёРё РёР· РЅР°С€РµРіРѕ С…СЂР°РЅРёР»РёС‰Р° РїРѕРґРјРµРЅСЏРµРј Р°РґСЂРµСЃ С‚РѕР№ Р¶Рµ Р»РѕРіРёРєРѕР№,
// С‡С‚Рѕ Рё РІ tapFilterPlay, Рё РґРµР»Р°РµРј СЌС‚Рѕ РјСѓС‚РёСЂРѕРІР°РЅРёРµРј вЂ” СЏРґСЂРѕ СЃР°РјРѕ РѕС‡РёСЃС‚РёС‚
// РѕС‡РµСЂРµРґСЊ Рё СЃС‹РіСЂР°РµС‚ РЅСѓР¶РЅС‹Р№ РїРѕС‚РѕРє (РЅРёРєР°РєРѕР№ РІС‚РѕСЂРѕР№ РїРѕРґР°С‡Рё)
RadioForMe.prototype.tapFilterReplaceItems = function (data, name) {
	const self = this;
	// v2.0.17: С‚Р°Рї-Р»РѕРіРёРєР° Р¶РёРІС‘С‚ С‚РѕР»СЊРєРѕ РЅР° addQueueItems вЂ” РІ РµРіРѕ Р°СЂРіСѓРјРµРЅС‚Рµ
	// СѓР¶Рµ РіРѕС‚РѕРІС‹Р№ uri РёР· СЂРµС€С‘С‚РєРё (Р¶РёРІРѕР№ Р¶СѓСЂРЅР°Р»: В«Adding Item to queue: http://вЂ¦В»).
	// clearAddPlayItems Рё pushQueueItems вЂ” С‚РѕР»СЊРєРѕ РЅР°Р±Р»СЋРґРµРЅРёРµ: РёС… РІС‹Р·РѕРІС‹ РїСЂРёС…РѕРґСЏС‚
	// СЃ РїСѓСЃС‚С‹Рј РѕР±СЉРµРєС‚РѕРј Рё СЂР°РЅСЊС€Рµ СЃСЉРµРґР°Р»Рё РґРµР±Р°СѓРЅСЃ, РїСЂРѕРїСѓСЃРєР°СЏ РЅР°СЃС‚РѕСЏС‰РёР№ РІС‹Р·РѕРІ
	const isQueue = name === 'addQueueItems' || name === 'sm.addQueueItems'; // v2.0.18: Рё РЅР° РјР°С€РёРЅРµ СЃРѕСЃС‚РѕСЏРЅРёР№
	if (!isQueue) {
		self.logger.info('[radio-for-me] play-РІС…РѕРґ(' + (name || '?') + '): РЅР°Р±Р»СЋРґРµРЅРёРµ вЂ” РѕР±СЂР°Р±РѕС‚РєР° С‚РѕР»СЊРєРѕ РЅР° addQueueItems');
		return;
	}
	if (!data) return;
	if (self._switchBusy) return; // Р°РІС‚РѕРїСЂРѕРІРµСЂРєР° РїРµСЂРµРєР»СЋС‡Р°РµС‚ СЃР°РјР° вЂ” РЅРµ РјРµС€Р°РµРј
	const nowTap = Date.now();
	if (self._tapDebounce && nowTap - self._tapDebounce < 250) return; // РѕРґРёРЅ С‚Р°Рї вЂ” РѕРґРЅР° РѕР±СЂР°Р±РѕС‚РєР°
	self._tapDebounce = nowTap;
	const items = [];
	if (Array.isArray(data)) { for (const it of data) if (it && typeof it === 'object') items.push(it); }
	else if (Array.isArray(data.list)) { for (const it of data.list) if (it && typeof it === 'object') items.push(it); }
	else if (Array.isArray(data.items)) { for (const it of data.items) if (it && typeof it === 'object') items.push(it); }
	else if (typeof data === 'object') items.push(data);
	if (!items.length) return;
	for (const it of items) {
		const uri = String(it.uri || '').trim();
		// v2.0.16: РІС…РѕРґ Р»РѕРіРёСЂСѓРµС‚СЃСЏ РІСЃРµРіРґР° вЂ” СЂР°РЅСЊС€Рµ СЃС‚СЂРѕРєР° СЃС‚РѕСЏР»Р° РїРѕСЃР»Рµ С„РёР»СЊС‚СЂР°
		// http, Рё С‚РёС…РёР№ РїСЂРѕРїСѓСЃРє РІС‹РіР»СЏРґРµР» РєР°Рє В«РѕР±С‘СЂС‚РєСѓ РЅРµ РІС‹Р·РІР°Р»РёВ»
		self.logger.info('[radio-for-me] play-РІС…РѕРґ(addQueueItems): service=' + String(it.service || '') + ' uri=' + (uri ? uri.slice(0, 120) : '<РїСѓСЃС‚Рѕ>'));
		if (!uri) {
			// v2.0.17: РїСЂРµРґРїСЂРѕСЃРјРѕС‚СЂ Р°СЂРіСѓРјРµРЅС‚Р° вЂ” РµСЃР»Рё uri СЃРЅРѕРІР° РїСѓСЃС‚, СѓРІРёРґРёРј
			// СЂРµР°Р»СЊРЅСѓСЋ С„РѕСЂРјСѓ РґР°РЅРЅС‹С… (РєР»СЋС‡Рё Рё РЅР°С‡Р°Р»Рѕ JSON) Р±РµР· РґРѕРіР°РґРѕРє
			try {
				const ks = Object.keys(it).slice(0, 10).join(',');
				self.logger.info('[radio-for-me] play-РІС…РѕРґ: РїСѓСЃС‚РѕР№ uri, РєР»СЋС‡Рё=' + (ks || '<РЅРµС‚>') + ' arg=' + JSON.stringify(it).slice(0, 200));
			} catch (e) {}
			continue;
		}
		if (uri.indexOf('http') !== 0) continue;
		const rec = findRecordByUri(uri);
		if (!rec) continue;
		const chain = self.tapChain(rec);
		const primary = String(rec.uri).trim();
		const playingUri = String(self._lastStateUri || '').trim();
		const playing = (self._lastStatus === 'play' && playingUri);
		const recOfPlaying = playing ? (findRecordByUri(playingUri) || null) : null;
		// v2.0.19: Р·Р°РїРёСЃРё СЃСЂР°РІРЅРёРІР°РµРј РїРѕ РїРµСЂРІРёС‡РЅРѕРјСѓ Р°РґСЂРµСЃСѓ вЂ” findRecordByUri РєР°Р¶РґС‹Р№
// СЂР°Р· РїР°СЂСЃРёС‚ С„Р°Р№Р» Рё РІРѕР·РІСЂР°С‰Р°РµС‚ РЅРѕРІС‹Р№ РѕР±СЉРµРєС‚, СЃСЂР°РІРЅРµРЅРёРµ СЃСЃС‹Р»РѕРє РІСЃРµРіРґР° Р»РѕР¶РЅРѕ
		const sameStation = playing && (playingUri === uri ||
			(recOfPlaying && String(recOfPlaying.uri || '').trim() === primary));
		const cur = self.tapPointer(primary) || primary;
		self._tapPointers = self._tapPointers || {};
		if (sameStation) {
			if (chain.length < 2) {
				self.logger.info('[radio-for-me] С‚Р°Рї: СЂРµР·РµСЂРІРѕРІ РЅРµС‚ вЂ” ' + (rec.name || uri));
				continue;
			}
			if (self._tapBusy) {
				self.logger.info('[radio-for-me] С‚Р°Рї-РїСЂРѕРїСѓСЃРє: Р·Р°РјРѕРє С‚Р°РїР° (400 РјСЃ)');
				continue;
			}
			self._tapBusy = true;
			setTimeout(function () { self._tapBusy = false; }, 400);
			let idx = chain.indexOf(cur);
			if (idx === -1) idx = 0;
			const next = (idx + 1) % chain.length;
			const target = chain[next];
			self._tapPointers[primary] = target;
			it.uri = target;
			const label = rec.name || uri;
			const isBack = next === 0;
			self.logger.info('[radio-for-me] С‚Р°Рї-РїРµСЂРµРєР»СЋС‡РµРЅРёРµ: ' + label + ' в†’ ' + target);
			self.toast('success', (isBack ? 'Р’РѕР·РІСЂР°С‚ РЅР° РѕСЃРЅРѕРІРЅРѕР№ РїРѕС‚РѕРє: ' : 'РџРµСЂРµРєР»СЋС‡РµРЅРѕ РЅР° СЂРµР·РµСЂРІ: ') + target);
		} else {
			// РќРµРёРіСЂР°СЋС‰Р°СЏ СЃС‚Р°РЅС†РёСЏ: РёРіСЂР°РµС‚ РїРѕСЃР»РµРґРЅРёР№ РІС‹Р±СЂР°РЅРЅС‹Р№ РїРѕС‚РѕРє (СЃРµСЃСЃРёСЏ)
			// v2.0.19: РґРёР°РіРЅРѕСЃС‚РёРєР° вЂ” РїРѕС‡РµРјСѓ РІРµС‚РєР° СЃСЂР°Р±РѕС‚Р°Р»Р° (СЃС‚Р°С‚СѓСЃ/uri РёРіСЂР°СЋС‰РµРіРѕ)
			self.logger.info('[radio-for-me] С‚Р°Рї: РЅРµ С‚Р° СЃС‚Р°РЅС†РёСЏ вЂ” СЃС‚Р°С‚СѓСЃ=' + self._lastStatus + ' РёРіСЂР°РµС‚=' + (playingUri || '<РїСѓСЃС‚Рѕ>'));
			if (cur !== uri) {
				it.uri = cur;
				self.logger.info('[radio-for-me] С‚Р°Рї: РёРіСЂР°РµРј РїРѕСЃР»РµРґРЅРёР№ РІС‹Р±РѕСЂ вЂ” ' + (rec.name || uri) + ' в†’ ' + cur);
			}
			self._tapPointers[primary] = cur;
		}
		self.markPlayAttempt(String(it.uri || '').trim());
	}
};

// v2.0.10: РїРѕРґР°С‡Р° РІРѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёСЏ РЅР° Р·Р°РґР°РЅРЅС‹Р№ Р°РґСЂРµСЃ СЃ РєРѕРЅС‚СЂРѕР»РµРј РїРѕ pushState:
// РµСЃР»Рё Р·Р° 3,5 СЃРµРєСѓРЅРґС‹ Р°РґСЂРµСЃ РЅРµ СЃРјРµРЅРёР»СЃСЏ вЂ” РїРѕРІС‚РѕСЂРЅР°СЏ РїРѕРґР°С‡Р° РґСЂСѓРіРёРј РїСѓС‚С‘Рј (socket)
RadioForMe.prototype.playUriWithRetry = function (uri, label, cb) {
	const self = this;
	let done = false;
	let i = 0;
	self._switchBusy = true; // РїРѕРєР° РёРґС‘С‚ РїРµСЂРµРєР»СЋС‡РµРЅРёРµ вЂ” РѕР±С‘СЂС‚РєР° С‚Р°РїР° РїСЂРѕРїСѓСЃРєР°РµС‚ РІСЃС‘ РєР°Рє РµСЃС‚СЊ
	const finish = function (ok) {
		if (done) return;
		done = true;
		self._switchBusy = false;
		cb(ok);
	};
	const attempt = function () {
		const at = i++;
		self.markPlayAttempt(uri);
		try {
			if (at > 0 && self._sock) {
				self._sock.emit('play', { uri: uri, title: label, service: 'webradio' });
			} else {
				// v2.0.12: РїРµСЂРІР°СЏ РїРѕРґР°С‡Р° вЂ” С‡РµСЂРµР· СЂРµР°Р»СЊРЅС‹Р№ РїСѓС‚СЊ РІРѕСЃРїСЂРѕРёР·РІРµРґРµРЅРёСЏ
				const d = { uri: uri, service: 'webradio', title: label };
				if (typeof self.commandRouter.playerPlay === 'function') self.commandRouter.playerPlay(d);
				else self.commandRouter.play(d);
			}
		} catch (e) {
			self.logger.error('[radio-for-me] play: ' + e.message);
		}
		setTimeout(function () {
			if (done) return;
			if (self._lastStateUri === uri) { finish(true); return; }
			if (at < 1) attempt();
			else finish(false);
		}, 3500);
	};
	attempt();
};

// РЎС‚Р°РЅС†РёСЏ РЅРµ Р·Р°РёРіСЂР°Р»Р°: РїСЂРѕР±Р° РёРЅС‚РµСЂРЅРµС‚Р°, Р·Р°С‚РµРј СѓС‡С‘С‚ РїРѕРїС‹С‚РєРё. РџРµСЂРІР°СЏ РЅРµСѓРґР°С‡Р° вЂ”
// С‚РёС…Р°СЏ РїРѕРјРµС‚РєР°. РЁС‚СЂР°С„ Рё С‚РѕСЃС‚ вЂ” С‚РѕР»СЊРєРѕ РµСЃР»Рё РїРѕР»СЊР·РѕРІР°С‚РµР»СЊ СЃРЅРѕРІР° С‚РєРЅСѓР» РІ С‚Сѓ Р¶Рµ
// СЃС‚Р°РЅС†РёСЋ РІ РїСЂРµРґРµР»Р°С… РѕРєРЅР° РїРѕРІС‚РѕСЂР° Рё РѕРЅР° РѕРїСЏС‚СЊ РЅРµ Р·Р°РёРіСЂР°Р»Р°
RadioForMe.prototype.onPlayFail = function (uri) {
	const self = this;
	self._strikeCool = self._strikeCool || {};
	self._strikeCool[uri] = Date.now();
	const cfg = self.readCheckCfg();
	if (!cfg.chk_on_play) return;
	self.probeInternet(function (net) {
		if (!net) {
			self._networkMode = true;
			self._networkModeTs = Date.now();
			self.logger.info('[radio-for-me] СЃРµС‚Рё РЅРµС‚ вЂ” РїРѕРїС‹С‚РєР° РЅРµ СѓС‡РёС‚С‹РІР°РµС‚СЃСЏ');
			return;
		}
		try {
			const data = readDataFile();
			self.getNativeStations().then(function (stations) {
				const e = stations.filter(function (s) { return s && String(s.uri).trim() === uri; })[0];
				const rec = findRecordByUri(uri) || ensureStationRec(data, uri, (e && e.name) || uri);
				if (!rec) return;
				const label = (e && e.name) || rec.name || uri;
				const retapMs = (cfg.chk_retap || 15) * 60000;
				const wasRecent = rec.failTs && (Date.now() - rec.failTs <= retapMs);
				if (!wasRecent) {
					rec.failTs = Date.now();
					writeDataFile(data);
					self.logger.info('[radio-for-me] СЃС‚Р°РЅС†РёСЏ РЅРµ Р·Р°РёРіСЂР°Р»Р° (РїРµСЂРІР°СЏ РїРѕРїС‹С‚РєР°, Р±РµР· С€С‚СЂР°С„Р°): ' + label);
					return;
				}
				rec.strikes = (rec.strikes || 0) + 1;
				rec.failTs = Date.now();
				if (rec.strikes >= cfg.chk_strikes) {
					delete rec.strikes;
					delete rec.failTs;
					quarantineMark(data, [{ name: label, uri: uri, category: rec.origCategory || rec.category || '' }]);
					writeDataFile(data);
					syncLabor(data);
					self.toast('error', tStr('РЎС‚Р°РЅС†РёСЏ В«') + label + tStr('В» РЅРµ Р·Р°РёРіСЂР°Р»Р° ') + cfg.chk_strikes + tStr(' СЂР°Р·(Р°) вЂ” РїРµСЂРµРІРµРґРµРЅР° РІ РР—РћР›РЇРўРћР '));
				} else {
					writeDataFile(data);
					self.toast('info', tStr('РЎС‚Р°РЅС†РёСЏ В«') + label + tStr('В» РЅРµ Р·Р°РёРіСЂР°Р»Р°. РЁС‚СЂР°С„ ') + rec.strikes + tStr(' РёР· ') + cfg.chk_strikes);
				}
			}).fail(function () {});
		} catch (e) {
			self.logger.error('[radio-for-me] onPlayFail: ' + e.message);
		}
	});
};

// РћРєРЅРѕ РїСЂРѕСЃС‚РѕСЏ: РїРѕСЃР»Рµ Р·Р°РіСЂСѓР·РєРё Р¶РґС‘Рј chk_idle_wait РјРёРЅСѓС‚ С‚РёС€РёРЅС‹ Рё РіРѕРЅРёРј РїСЂРѕРіРѕРЅ
RadioForMe.prototype.scheduleIdleCheck = function () {
	const self = this;
	if (self._idleTimer) { clearTimeout(self._idleTimer); self._idleTimer = null; }
	const cfg = self.readCheckCfg();
	if (!cfg.chk_enabled || !cfg.chk_idle) return;
	self._idleTimer = setTimeout(function () {
		self._idleTimer = null;
		self.runCheckRound(tStr('РїСЂРѕСЃС‚РѕРµ РїРѕСЃР»Рµ Р·Р°РіСЂСѓР·РєРё'));
	}, (cfg.chk_idle_wait || 3) * 60000);
	self.logger.info('[radio-for-me] Р°РІС‚РѕРїСЂРѕРІРµСЂРєР° РІ РїСЂРѕСЃС‚РѕРµ Р·Р°РїР»Р°РЅРёСЂРѕРІР°РЅР° С‡РµСЂРµР· ' + (cfg.chk_idle_wait || 3) + ' РјРёРЅ');
};

// РЎС‚Р°СЂС‚ РїСЂРѕРіРѕРЅР°: РЅРµ РёРґС‘С‚ Р»Рё СѓР¶Рµ РїСЂРѕРІРµСЂРєР°, РёРіСЂР°РµС‚ Р»Рё РјСѓР·С‹РєР°, РµСЃС‚СЊ Р»Рё РёРЅС‚РµСЂРЅРµС‚
RadioForMe.prototype.runCheckRound = function (reason) {
	const self = this;
	if (self._checkRunning) {
		self.logger.info('[radio-for-me] РїСЂРѕРІРµСЂРєР° СѓР¶Рµ РёРґС‘С‚ вЂ” РїСЂРѕРїСѓСЃРє');
		return;
	}
	const cfg = self.readCheckCfg();
	if (!cfg.chk_enabled) return;
	self._checkRunning = true;
	self.isPlaying(function (playing) {
		if (playing !== false) {
			self._checkRunning = false;
			self.logger.info('[radio-for-me] Р°РІС‚РѕРїСЂРѕРІРµСЂРєР° РѕС‚РјРµРЅРµРЅР° вЂ” РёРіСЂР°РµС‚ РјСѓР·С‹РєР° РёР»Рё СЃРѕСЃС‚РѕСЏРЅРёРµ РЅРµРёР·РІРµСЃС‚РЅРѕ');
			return;
		}
		self.probeInternet(function (net) {
			if (!net) {
				self._checkRunning = false;
				self.logger.info('[radio-for-me] Р°РІС‚РѕРїСЂРѕРІРµСЂРєР° РѕС‚РјРµРЅРµРЅР° вЂ” РЅРµС‚ РёРЅС‚РµСЂРЅРµС‚Р°');
				return;
			}
			self.checkRoundDo(cfg, reason);
		});
	});
};

// РЎР°Рј РїСЂРѕРіРѕРЅ: РР—РћР›РЇРўРћР  РїРµСЂРІС‹Рј, РїРѕ РѕРґРЅРѕР№ СЃС‚Р°РЅС†РёРё, СЃ РїР°СѓР·Р°РјРё. РњС‘СЂС‚РІС‹Рј вЂ” С€С‚СЂР°С„,
// РЅР°Р±СЂР°РІС€РёРј РїРѕСЂРѕРі вЂ” РР—РћР›РЇРўРћР ; Р¶РёРІС‹Рј РёР· РР—РћР›РЇРўРћР Рђ вЂ” РїСЂРµР¶РЅСЏСЏ РєР°С‚РµРіРѕСЂРёСЏ
RadioForMe.prototype.checkRoundDo = function (cfg, reason) {
	const self = this;
	let current = [];
	try {
		const arr = JSON.parse(fs.readFileSync(FAVOURITES_FILE, 'utf8'));
		if (Array.isArray(arr)) current = arr;
	} catch (e) {}
	if (!current.length) {
		self._checkRunning = false;
		self.toast('info', tStr('РЎРїРёСЃРѕРє В«РњРћР Р РђР”РРћВ» РїСѓСЃС‚ вЂ” РїСЂРѕРІРµСЂСЏС‚СЊ РЅРµС‡РµРіРѕ'));
		return;
	}
	const data = readDataFile();
	const dataMap = {};
	for (const r of data.stations) {
		if (!r || !r.uri) continue;
		dataMap[String(r.uri).trim()] = r;
		if (Array.isArray(r.alternates)) {
			for (const a of r.alternates) dataMap[String(a).trim()] = r;
		}
	}
	const quar = [];
	const rest = [];
	for (const e of current) {
		const u = String((e && e.uri) || '').trim();
		if (!u) continue;
		const rec = dataMap[u];
		if (rec && rec.category === QUARANTINE_CAT) quar.push(e);
		else rest.push(e);
	}
	const limit = (cfg.chk_limit > 0) ? cfg.chk_limit : current.length;
	const items = quar.concat(rest).slice(0, limit);
	const timeoutMs = (cfg.chk_timeout || 8) * 1000;
	const pauseMs = (cfg.chk_pause || 2) * 1000;
	const threshold = cfg.chk_strikes || 3;

	let idx = 0;
	let touched = false;
	let aliveN = 0;
	let revived = 0;
	let quarantined = 0;
	let struck = 0;

	const finish = function (aborted) {
		if (touched) {
			writeDataFile(data);
			const synced = syncLabor(data);
			if (synced) self.logger.info('[radio-for-me] Р±РёР±Р»РёРѕС‚РµРєР° СЃРёРЅС…СЂРѕРЅРёР·РёСЂРѕРІР°РЅР°: РёР·РјРµРЅРµРЅРёР№ ' + synced);
		}
		if (!aborted && cfg.chk_orphans) self.sweepOrphans(current);
		let summary;
		if (aborted) {
			summary = tStr('РџСЂРѕРІРµСЂРєР° РїСЂРµСЂРІР°РЅР° вЂ” РёРіСЂР°РµС‚ РјСѓР·С‹РєР° (РѕР±СЂР°Р±РѕС‚Р°РЅРѕ ') + idx + tStr(' РёР· ') + items.length + ')';
		} else {
			summary = tStr('РђРІС‚РѕРїСЂРѕРІРµСЂРєР° (') + reason + tStr('): Р¶РёРІС‹С… ') + aliveN + tStr(' РёР· ') + items.length;
			if (struck) summary += tStr(', С€С‚СЂР°С„РѕРІ ') + struck;
			if (revived) summary += tStr(', РІРµСЂРЅСѓР»РѕСЃСЊ РёР· РР—РћР›РЇРўРћР Рђ ') + revived;
			if (quarantined) summary += tStr(', РїРµСЂРµРІРµРґРµРЅРѕ РІ РР—РћР›РЇРўРћР  ') + quarantined;
			summary += '.';
		}
		try {
			const d2 = readDataFile();
			d2.lastCheck = summary + ' (' + new Date().toLocaleString('ru-RU') + ')';
			writeDataFile(d2);
		} catch (e) {}
		self.toast(aborted ? 'info' : 'success', summary);
		self._checkRunning = false;
	};

	const nextOne = function () {
		self.isPlaying(function (playing) {
			if (playing !== false) { finish(true); return; }
			if (idx >= items.length) { finish(false); return; }
			const e = items[idx++];
			const u = String(e.uri || '').trim();
			const rec = dataMap[u];
			const uris = [u];
			if (rec && Array.isArray(rec.alternates)) {
				for (const a of rec.alternates) {
					const t = String(a).trim();
					if (t && uris.indexOf(t) === -1) uris.push(t);
				}
			}
			let i2 = 0;
			const tryOne = function () {
				if (i2 >= uris.length) {
					touched = true;
					if (rec) {
						rec.strikes = (rec.strikes || 0) + 1;
						struck++;
						if (rec.strikes >= threshold) {
							delete rec.strikes;
							quarantineMark(data, [{ name: e.name || rec.name || u, uri: u, category: rec.origCategory || rec.category || '' }]);
							quarantined++;
						}
					}
					setTimeout(nextOne, pauseMs);
					return;
				}
				self.probeStream(uris[i2], timeoutMs, function (ok) {
					if (ok) {
						aliveN++;
						if (rec) {
							if (rec.strikes) { delete rec.strikes; touched = true; }
							if (restoreRecCategory(rec, data)) { revived++; touched = true; }
						}
						setTimeout(nextOne, pauseMs);
					} else {
						i2++;
						tryOne();
					}
				});
			};
			tryOne();
		});
	};
	nextOne();
};

// РЎРѕС…СЂР°РЅРµРЅРёРµ СЃРµРєС†РёРё В«РђРІС‚РѕРїСЂРѕРІРµСЂРєР° СЃС‚Р°РЅС†РёР№В»
RadioForMe.prototype.autoCheckSave = function (payload) {
	const self = this;
	const defer = libQ.defer();
	try {
		const f = self.commandRouter.pluginManager.getConfigurationFile(self.context, 'config.json');
		let cfg = {};
		try { cfg = JSON.parse(fs.readFileSync(f, 'utf8') || '{}'); } catch (e) {}
		['chk_enabled', 'chk_on_play', 'chk_idle', 'chk_orphans'].forEach(function (k) {
			if (payload[k] !== undefined) cfg[k] = !!self.plainValue(payload[k]);
		});
		const ranges = {
			chk_strikes: [2, 3, 4, 5],
			chk_idle_wait: [2, 3, 5, 10],
			chk_timeout: [5, 8, 12],
			chk_pause: [1, 2, 5],
			chk_limit: [0, 10, 25, 50],
			chk_retap: [5, 15, 30, 60],
			chk_stop_wait: [5, 10, 15, 30]
		};
		Object.keys(ranges).forEach(function (k) {
			if (payload[k] === undefined) return;
			const n = parseInt(self.plainValue(payload[k]), 10);
			if (ranges[k].indexOf(n) !== -1) cfg[k] = n;
		});
		if (payload.chk_probe_url !== undefined) {
			const u = String(self.plainValue(payload.chk_probe_url) || '').trim();
			if (/^https?:\/\//i.test(u)) cfg.chk_probe_url = u;
			else self.toast('error', 'РџСЂРѕР±РЅС‹Р№ Р°РґСЂРµСЃ РґРѕР»Р¶РµРЅ РЅР°С‡РёРЅР°С‚СЊСЃСЏ СЃ http:// РёР»Рё https:// вЂ” РѕСЃС‚Р°РІР»РµРЅ РїСЂРµР¶РЅРёР№');
		}
		fs.writeFileSync(f, JSON.stringify(cfg, null, 2));
		self._chkCacheTs = 0;
		self.toast('success', 'РќР°СЃС‚СЂРѕР№РєРё Р°РІС‚РѕРїСЂРѕРІРµСЂРєРё СЃРѕС…СЂР°РЅРµРЅС‹. РћС‚РєСЂРѕР№С‚Рµ РЅР°СЃС‚СЂРѕР№РєРё Р·Р°РЅРѕРІРѕ (F5)');
		self.scheduleIdleCheck();
		defer.resolve({});
	} catch (e) {
		self.logger.error('[radio-for-me] autoCheckSave: ' + e.stack);
		self.toast('error', 'РћС€РёР±РєР° СЃРѕС…СЂР°РЅРµРЅРёСЏ РЅР°СЃС‚СЂРѕРµРє Р°РІС‚РѕРїСЂРѕРІРµСЂРєРё');
		defer.reject(e);
	}
	return defer.promise;
};

// ---------- РћР±Р·РѕСЂ ----------

RadioForMe.prototype.defineBrowseSources = function () {
	return {
		name: tStr('РњРѕРё СЂР°РґРёРѕ'),
		uri: ROOT,
		plugin_type: 'music_service',
		plugin_name: 'radio-for-me',
		albumart: '/albumart?sourceicon=music_service/radio-for-me/images/albumart.png'
	};
};

RadioForMe.prototype.handleBrowseUri = function (curUri) {
	if (curUri === ROOT) return this.listRoot();
	if (curUri && curUri.indexOf(ROOT + '/category/') === 0) return this.listCategory(curUri);
	return libQ.reject(new Error('[radio-for-me] unsupported uri: ' + curUri));
};

// Р•РґРёРЅС‹Р№ РёСЃС‚РѕС‡РЅРёРє РїСЂР°РІРґС‹ вЂ” РЅР°С‚РёРІРЅРѕРµ С…СЂР°РЅРёР»РёС‰Рµ В«РњРѕРё РІРµР±-СЂР°РґРёРѕВ»
RadioForMe.prototype.getNativeStations = function () {
	const self = this;
	const defer = libQ.defer();
	try {
		self.commandRouter.playListManager.getMyWebRadioContent().then(function (data) {
			// v2.0.4: СѓР·РЅР°С‘Рј РёРјРµРЅР° РЅР°С‚РёРІРЅРѕРіРѕ СЃРїРёСЃРєР° вЂ” РѕРЅРё РЅРµ РґРѕР»Р¶РЅС‹ РїРѕРїР°РґР°С‚СЊ РІ Р¶СѓСЂРЅР°Р»
			try { tStr.learnKnownNames(data); } catch (e) {}
			defer.resolve(Array.isArray(data) ? data : []);
		}).fail(function (e) {
			self.logger.error('[radio-for-me] getMyWebRadioContent: ' + e);
			defer.resolve([]);
		});
	} catch (e) {
		defer.resolve([]);
	}
	return defer.promise;
};

// РџСЂРёРѕСЂРёС‚РµС‚: РР—РћР›РЇРўРћР  РёР· stations.json РїРµСЂРµРєСЂС‹РІР°РµС‚ СЂСѓС‡РЅРѕРµ РЅР°Р·РЅР°С‡РµРЅРёРµ РёР· РєРѕРЅС„РёРіР°
// (СЃС‚Р°РЅС†РёСЏ РІ РєР°СЂР°РЅС‚РёРЅРµ РґРѕР»Р¶РЅР° Р±С‹С‚СЊ РІРёРґРЅР° РІ РР—РћР›РЇРўРћР Рµ, РґР°Р¶Рµ РµСЃР»Рё Сѓ РЅРµС‘ РµСЃС‚СЊ cat_-РєР»СЋС‡),
// Р·Р°С‚РµРј вЂ” РІС‹Р±РѕСЂ РёР· РЅР°СЃС‚СЂРѕРµРє (config.json), Р·Р°С‚РµРј stations.json
RadioForMe.prototype.categoryOf = function (uri, data) {
	const st = (data.stations || []).filter(function (s) { return s.uri === uri; })[0];
	if (st && st.category === 'quarantine') return 'quarantine';

	const cfg = this.readConfig();
	const v = cfg[this.encodeId(uri)];
	if (v !== undefined && v !== null && v !== '') {
		return v === 'unsorted' ? '' : v;
	}

	if (data.map && data.map[uri]) return data.map[uri];
	if (st && st.category) return st.category;
	return '';
};

// v2.0.5: СЃРЅРёРјРѕРє РЅР°С‚РёРІРЅРѕРіРѕ СЃРїРёСЃРєР° вЂ” РєРѕРїРёСЏ С„Р°Р№Р»Р° В«РњРѕРё РІРµР±-СЂР°РґРёРѕВ» РІ РїР°РїРєРµ РїР»Р°РіРёРЅР°;
// РїРёС€РµС‚СЃСЏ РїРѕСЃР»Рµ РєР°Р¶РґРѕРіРѕ РёР·РјРµРЅРµРЅРёСЏ СЃРїРёСЃРєР°, С‡РёС‚Р°РµС‚СЃСЏ РїСЂРё СЃР°РјРѕР·Р°СЃРµРІРµ
RadioForMe.prototype.saveNativeSnapshot = function () {
	try {
		if (!fs.existsSync(FAVOURITES_FILE)) return;
		const raw = fs.readFileSync(FAVOURITES_FILE, 'utf8');
		JSON.parse(raw); // РїРёС€РµРј С‚РѕР»СЊРєРѕ РІР°Р»РёРґРЅС‹Р№ JSON
		if (!raw.trim()) return;
		fs.writeFileSync(SNAPSHOT_FILE, raw);
	} catch (e) {
		try { this.logger.error('[radio-for-me] saveNativeSnapshot: ' + e.message); } catch (e2) {}
	}
};

// РћРґРЅРѕСЂР°Р·РѕРІС‹Р№ РїРµСЂРµРЅРѕСЃ СЃС‚Р°РЅС†РёР№ РІ РЅР°С‚РёРІРЅРѕРµ С…СЂР°РЅРёР»РёС‰Рµ: v2.0.5 вЂ” СЃРЅР°С‡Р°Р»Р° СЃРЅРёРјРѕРє
// РёР· РїР°РїРєРё РїР»Р°РіРёРЅР° (РІСЃРµ СЃС‚Р°РЅС†РёРё СЂР°Р·РѕРј), Р·Р°С‚РµРј РїСЂРµР¶РЅРёР№ РїРѕСЃРµРІ РёР· stations.json
RadioForMe.prototype.migrateSeed = function () {
	const self = this;
	return this.getNativeStations().then(function (native) {
		if (native.length) { self.saveNativeSnapshot(); return libQ.resolve(); }
		// СЃРЅРёРјРѕРє РЅР°С‚РёРІРЅРѕРіРѕ СЃРїРёСЃРєР° РёР· РїР°РїРєРё РїР»Р°РіРёРЅР°
		try {
			const raw = fs.readFileSync(SNAPSHOT_FILE, 'utf8');
			const snap = JSON.parse(raw);
			if (Array.isArray(snap) && snap.length) {
				fs.mkdirSync(path.dirname(FAVOURITES_FILE), { recursive: true });
				const tmp = FAVOURITES_FILE + '.tmp';
				fs.writeFileSync(tmp, raw);
				fs.renameSync(tmp, FAVOURITES_FILE);
				self.logger.info('[radio-for-me] В«РњРѕРё РІРµР±-СЂР°РґРёРѕВ» Р·Р°СЃРµСЏРЅС‹ РёР· СЃРЅРёРјРєР°: ' + snap.length);
				return libQ.resolve();
			}
		} catch (e) {}
		// РїСЂРµР¶РЅРёР№ РїСѓС‚СЊ: РїРѕСЃРµРІ РёР· Р±РёР±Р»РёРѕС‚РµРєРё stations.json
		const data = self.loadData();
		const seed = (data.stations || []).filter(function (s) { return s.name && s.uri; });
		if (!seed.length) return libQ.resolve();
		let chain = libQ.resolve();
		seed.forEach(function (s) {
			chain = chain.then(function () {
				return self.commandRouter.playListManager.addToMyWebRadio('webradio', s.name, s.uri);
			});
		});
		self.logger.info('[radio-for-me] РїРµСЂРµРЅРµСЃРµРЅРѕ РІ В«РњРѕРё РІРµР±-СЂР°РґРёРѕВ»: ' + seed.length);
		return chain.then(function () { self.saveNativeSnapshot(); });
	}).fail(function () {
		return libQ.resolve();
	});
};
RadioForMe.prototype.listRoot = function () {
	const self = this;
	return this.getNativeStations().then(function (stations) {
		try {
			self.sweepOrphans(stations);
			const data = self.loadData();
			const counts = {};
			stations.forEach(function (s) {
				const c = self.categoryOf(s.uri, data) || 'unsorted';
				counts[c] = (counts[c] || 0) + 1;
			});
			const cats = data.categories.slice().sort(function (a, b) {
				return self.cmpRu(a.label, b.label);
			});
			const items = cats.map(function (cat) {
				const n = counts[cat.id] || 0;
				const art = self.catImageUrl(cat.id);
				const item = {
					type: 'folder',
					title: tStr(cat.label) + ' вЂ” ' + n + ' ' + self.stationWord(n),
					artist: '',
					album: '',
					uri: ROOT + '/category/' + cat.id
				};
				// РљР°СЂС‚РёРЅРєР° РІ СЃРµС‚РєРµ Рё РёРєРѕРЅРєР° РЅРµСЃРѕРІРјРµСЃС‚РёРјС‹: РёРєРѕРЅРєСѓ РѕС‚РґР°С‘Рј С‚РѕР»СЊРєРѕ Р±РµР· РєР°СЂС‚РёРЅРєРё
				if (art) item.albumart = art;
				else item.icon = 'fa fa-microphone';
				return item;
			});
			items.push({
				type: 'folder',
				title: tStr('Р‘РµР· РєР°С‚РµРіРѕСЂРёРё') + ' вЂ” ' + (counts.unsorted || 0),
				artist: '',
				album: '',
				icon: 'fa fa-inbox',
				uri: ROOT + '/category/unsorted'
			});
			items.push({
				type: 'folder',
				title: tStr('Р’СЃРµ СЃС‚Р°РЅС†РёРё') + ' вЂ” ' + stations.length,
				artist: '',
				album: '',
				icon: 'fa fa-list',
				uri: ROOT + '/category/all'
			});
			return {
				navigation: {
					prev: { uri: 'music-library' },
					lists: [{ title: tStr('РњРѕРё СЂР°РґРёРѕ'), availableListViews: ['list', 'grid'], items: items }]
				}
			};
		} catch (e) {
			self.logger.error('[radio-for-me] listRoot: ' + e.stack);
			return { navigation: { prev: { uri: 'music-library' }, lists: [{ title: tStr('РњРѕРё СЂР°РґРёРѕ'), availableListViews: ['list', 'grid'], items: [] }] } };
		}
	});
};

RadioForMe.prototype.listCategory = function (curUri) {
	const self = this;
	const catId = curUri.split('/').pop();
	return this.getNativeStations().then(function (stations) {
		try {
			self.sweepOrphans(stations);
			const data = self.loadData();
			let cat = null;
			data.categories.forEach(function (c) { if (c.id === catId) cat = c; });

			let list = stations;
			if (catId !== 'all') {
				list = stations.filter(function (s) {
					return (self.categoryOf(s.uri, data) || 'unsorted') === catId;
				});
			}

			list = list.slice().sort(function (a, b) {
				return self.cmpRu(a.name, b.name);
			});

			const items = list.map(function (s) {
				const art = self.logoByEnc(self.encodeId(s.uri)) || self.volumioLogoUrl(s.uri);
				const item = {
					service: 'webradio',
					type: 'mywebradio',
					artist: '',
					album: '',
					title: s.name,
					uri: s.uri,
					albumart: art || undefined
				};
				// Р’ СЃРµС‚РєРµ РёРєРѕРЅРєР° СЂРёСЃСѓРµС‚СЃСЏ РїРѕРІРµСЂС… РѕР±Р»РѕР¶РєРё вЂ” РѕС‚РґР°С‘Рј РµС‘ С‚РѕР»СЊРєРѕ СЃС‚Р°РЅС†РёСЏРј Р±РµР· Р»РѕРіРѕС‚РёРїР°
				if (!art) item.icon = 'fa fa-microphone';
				return item;
			});


			const title = catId === 'all' ? tStr('Р’СЃРµ СЃС‚Р°РЅС†РёРё') : (catId === 'unsorted' ? tStr('Р‘РµР· РєР°С‚РµРіРѕСЂРёРё') : (cat ? tStr(cat.label) : catId));
			return {
				navigation: {
					prev: { uri: ROOT },
					lists: [{ title: title, availableListViews: ['list', 'grid'], items: items }]
				}
			};
		} catch (e) {
			self.logger.error('[radio-for-me] listCategory: ' + e.stack);
			return { navigation: { prev: { uri: ROOT }, lists: [{ title: tStr('РљР°С‚РµРіРѕСЂРёСЏ'), availableListViews: ['list', 'grid'], items: [] }] } };
		}
	});
};

RadioForMe.prototype.loadData = function () {
	try {
		const data = JSON.parse(fs.readFileSync(STATIONS_FILE, 'utf8'));
		if (data && Array.isArray(data.categories)) {
			if (!data.map) data.map = {};
			if (!Array.isArray(data.stations)) data.stations = [];
			return data;
		}
	} catch (e) {
		this.logger.error('[radio-for-me] РЅРµ СѓРґР°Р»РѕСЃСЊ РїСЂРѕС‡РёС‚Р°С‚СЊ stations.json: ' + e.message);
	}
	return { categories: [], stations: [], map: {} };
};
// === Р”РѕРїРѕР»РЅРµРЅРёРµ: РР—РћР›РЇРўРћР  РІСЃРµРіРґР° РІ РєРѕРЅС†Рµ СЃРїРёСЃРєР° РєР°С‚РµРіРѕСЂРёР№ ===
// РћР±РѕСЂР°С‡РёРІР°РµРј С€С‚Р°С‚РЅСѓСЋ С„СѓРЅРєС†РёСЋ СЃСЂР°РІРЅРµРЅРёСЏ cmpRu. Р’РђР–РќРћ: cmpRu РІС‹Р·С‹РІР°РµС‚СЃСЏ
// СЃ РјРµС‚РєР°РјРё РєР°С‚РµРіРѕСЂРёР№ (СЃС‚СЂРѕРєР°РјРё), РїРѕСЌС‚РѕРјСѓ РїСЂРѕРІРµСЂСЏРµРј Рё СЃС‚СЂРѕРєРё, Рё РѕР±СЉРµРєС‚С‹.
// РљР°С‚РµРіРѕСЂРёСЏ В«РР—РћР›РЇРўРћР В» (РєР°СЂР°РЅС‚РёРЅ РјС‘СЂС‚РІС‹С… СЃС‚Р°РЅС†РёР№ РёР· radio-importer)
// СѓС…РѕРґРёС‚ РІ РєРѕРЅРµС† Р»СЋР±РѕРіРѕ СЃРѕСЂС‚РёСЂРѕРІР°РЅРЅРѕРіРѕ СЃРїРёСЃРєР° РєР°С‚РµРіРѕСЂРёР№. РЎР»СѓР¶РµР±РЅС‹Рµ
// РїСѓРЅРєС‚С‹ В«Р‘РµР· РєР°С‚РµРіРѕСЂРёРёВ» Рё В«Р’СЃРµ СЃС‚Р°РЅС†РёРёВ» РґРѕР±Р°РІР»СЏСЋС‚СЃСЏ РїРѕСЃР»Рµ СЃРѕСЂС‚РёСЂРѕРІРєРё
// Рё РѕСЃС‚Р°СЋС‚СЃСЏ СЃР°РјС‹РјРё РїРѕСЃР»РµРґРЅРёРјРё
(function () {
	var origCmp = RadioForMe.prototype.cmpRu;
	RadioForMe.prototype.cmpRu = function (a, b) {
		var la = (a && typeof a === 'object') ? a.label : a;
		var lb = (b && typeof b === 'object') ? b.label : b;
		var ia = la === 'РР—РћР›РЇРўРћР ';
		var ib = lb === 'РР—РћР›РЇРўРћР ';
		if (ia && !ib) return 1;
		if (!ia && ib) return -1;
		return origCmp.call(this, a, b);
	};
})();

const http = require('http');
const https = require('https');
const url = require('url');
const FAVOURITES_FILE = '/data/favourites/my-web-radio';
// v2.0.5: СЃРЅРёРјРѕРє РЅР°С‚РёРІРЅРѕРіРѕ СЃРїРёСЃРєР° вЂ” РєРѕРїРёСЏ РІ РїР°РїРєРµ РїР»Р°РіРёРЅР° (РїРѕРїР°РґР°РµС‚ РІ tar Рё ZIP)
const SNAPSHOT_FILE = path.join(__dirname, 'native-my-web-radio.json');
// Р Р°СЃС€РёСЂРµРЅРЅС‹Рµ РґР°РЅРЅС‹Рµ (Р»РѕРіРѕС‚РёРїС‹, РєР°С‚РµРіРѕСЂРёРё, СЂРµР·РµСЂРІРЅС‹Рµ РїРѕС‚РѕРєРё, РёР·РѕР»СЏС‚РѕСЂ)
// С…СЂР°РЅРёРј СЂСЏРґРѕРј СЃ РїР»Р°РіРёРЅРѕРј: РІ РЅР°С‚РёРІРЅС‹Р№ С„Р°Р№Р» В«РњРћР Р РђР”РРћВ» РїРёС€РµРј С‚РѕР»СЊРєРѕ Р±Р°Р·РѕРІС‹Рµ РїРѕР»СЏ
const DATA_FILE = path.join(__dirname, 'stations-data.json');
const EXPORT_FILE = path.join(__dirname, 'export-my-radio.json');
const ARCHIVE_FILE = path.join(__dirname, 'radio-images-backup.zip');

// РРјСЏ РєР°С‚РµРіРѕСЂРёРё-РёР·РѕР»СЏС‚РѕСЂР°. РЎРѕР·РґР°С‘С‚СЃСЏ РїРѕ СѓРјРѕР»С‡Р°РЅРёСЋ Рё РІРѕСЃСЃС‚Р°РЅР°РІР»РёРІР°РµС‚СЃСЏ
// РїСЂРё РєР°Р¶РґРѕРј РѕР±СЂР°С‰РµРЅРёРё Рє РґР°РЅРЅС‹Рј вЂ” СѓРґР°Р»СЏС‚СЊ РµС‘ Р±РµСЃСЃРјС‹СЃР»РµРЅРЅРѕ
const QUARANTINE_CAT = 'РР—РћР›РЇРўРћР ';
// РРґРµРЅС‚РёС„РёРєР°С‚РѕСЂ СЌС‚РѕР№ РєР°С‚РµРіРѕСЂРёРё РІ СЂР°РґРёРѕ-Р±РёР±Р»РёРѕС‚РµРєРµ (stations.json): РїРѕСЃС‚РѕСЏРЅРЅС‹Р№,
// С‡С‚РѕР±С‹ РїРµСЂРµРјРµС‰РµРЅРёСЏ С‚СѓРґР°-РѕР±СЂР°С‚РЅРѕ РЅРµ РїР»РѕРґРёР»Рё РєР°С‚РµРіРѕСЂРёРё
const QUARANTINE_CAT_ID = 'quarantine';

// Р Р°РґРёРѕ-Р±РёР±Р»РёРѕС‚РµРєР° вЂ” РёСЃС‚РѕС‡РЅРёРє Р»РѕРіРѕС‚РёРїРѕРІ Рё С…РѕР·СЏРёРЅ РґРµСЂРµРІР° РєР°С‚РµРіРѕСЂРёР№ РІ РёРЅС‚РµСЂС„РµР№СЃРµ
const LIB_LOGO_BASE = '/albumart?sourceicon=music_service/radio-for-me/images/';

// РџРѕСЃС‚РѕСЏРЅРЅС‹Рµ СЃСЃС‹Р»РєРё РЅР° РІС‹РіСЂСѓР·РєРё (РїРѕРєР°Р·С‹РІР°РµРј РІ РїРѕР»СЏС… РЅР° СЃС‚СЂР°РЅРёС†Рµ РїР»Р°РіРёРЅР°)
const EXPORT_URL = 'http://volumio.local/albumart?sourceicon=music_service/radio-for-me/export-my-radio.json';
const ARCHIVE_URL = 'http://volumio.local/albumart?sourceicon=music_service/radio-for-me/radio-images-backup.zip';
const M3U_FILE = path.join(__dirname, 'export-my-radio.m3u');
const M3U_URL = 'http://volumio.local/albumart?sourceicon=music_service/radio-for-me/export-my-radio.m3u';

// РњРµСЃС‚Р° РїРѕРёСЃРєР° Р°СЂС…РёРІР°, РµСЃР»Рё РїРѕР»СЊР·РѕРІР°С‚РµР»СЊ РЅРµ СѓРєР°Р·Р°Р» РїСѓС‚СЊ: РґРѕРјР°С€РЅСЏСЏ РїР°РїРєР° Рё СЃР°Рј РїР»Р°РіРёРЅ.
// Р¤Р»РµС€РєРё РІ /mnt С„СѓРЅРєС†РёСЏ restoreLibrary РѕР±С‹С‰РµС‚ РѕС‚РґРµР»СЊРЅРѕ вЂ” РїСѓС‚СЊ Рє РЅРёРј Р·Р°СЂР°РЅРµРµ РЅРµ РёР·РІРµСЃС‚РµРЅ
const RESTORE_ZIP_CANDIDATES = ['/home/volumio/radio-images-backup.zip', ARCHIVE_FILE];












// === Р§С‚РµРЅРёРµ Рё Р·Р°РїРёСЃСЊ СЂР°СЃС€РёСЂРµРЅРЅС‹С… РґР°РЅРЅС‹С… ===

function readDataFile() {
	try {
		const d = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
		if (d && Array.isArray(d.stations)) {
			if (!Array.isArray(d.categories)) d.categories = [];
			ensureQuarantineCategory(d);
			return d;
		}
	} catch (e) {}
	return { format: 'radio-importer-data', version: 1, categories: [{ label: QUARANTINE_CAT, protected: true }], stations: [] };
}

function writeDataFile(d) {
	ensureQuarantineCategory(d);
	fs.writeFileSync(DATA_FILE, JSON.stringify(d, null, 2) + '\n');
}

// Р“Р°СЂР°РЅС‚РёСЂСѓРµРј СЃСѓС‰РµСЃС‚РІРѕРІР°РЅРёРµ РєР°С‚РµРіРѕСЂРёРё РР—РћР›РЇРўРћР : РІ С‡С‘Рј Р±С‹ РЅРё Р±С‹Р»Р° РїСЂРёС‡РёРЅР°
// РµС‘ РїРѕС‚РµСЂРё, РїСЂРё СЃР»РµРґСѓСЋС‰РµРј РѕР±СЂР°С‰РµРЅРёРё Рє РґР°РЅРЅС‹Рј РѕРЅР° Р±СѓРґРµС‚ РЅР° РјРµСЃС‚Рµ
function ensureQuarantineCategory(data) {
	if (!Array.isArray(data.categories)) data.categories = [];
	for (const c of data.categories) {
		if (c && (c.label === QUARANTINE_CAT || c === QUARANTINE_CAT)) return;
	}
	data.categories.push({ label: QUARANTINE_CAT, protected: true });
}

// РќР°Р№С‚Рё Р·Р°РїРёСЃСЊ СЃС‚Р°РЅС†РёРё РїРѕ Р»СЋР±РѕРјСѓ РµС‘ Р°РґСЂРµСЃСѓ РёР»Рё СЃРѕР·РґР°С‚СЊ РЅРѕРІСѓСЋ
function ensureStationRec(data, uri, name) {
	const want = String(uri).trim();
	for (const r of data.stations) {
		if (!r || !r.uri) continue;
		if (String(r.uri).trim() === want) return r;
		if (Array.isArray(r.alternates) && r.alternates.some(function (a) { return String(a).trim() === want; })) return r;
	}
	const rec = { uri: want, name: name || want };
	data.stations.push(rec);
	return rec;
}

// РџРѕРїС‹С‚РєР° РІРѕСЃСЃС‚Р°РЅРѕРІРёС‚СЊ РїСЂРµР¶РЅСЋСЋ РєР°С‚РµРіРѕСЂРёСЋ РїРѕ РёРјРµРЅРё СЃС‚Р°РЅС†РёРё:
// В«Radio Club 80 вЂ” Latino HitsвЂ¦В» в†’ В«Radio Club 80В», РµСЃР»Рё С‚Р°РєР°СЏ РєР°С‚РµРіРѕСЂРёСЏ РµСЃС‚СЊ.
// РЎРїР°СЃР°РµС‚ Р·Р°РїРёСЃРё СЃС‚Р°СЂРѕРіРѕ РєР°СЂР°РЅС‚РёРЅР°, Сѓ РєРѕС‚РѕСЂС‹С… origCategory РЅРµ СЃРѕС…СЂР°РЅРёР»СЃСЏ
function guessOrigCategory(data, rec) {
	const guess = String(rec.name || '').split(' вЂ” ')[0].trim();
	if (!guess) return '';
	for (const c of (data.categories || [])) {
		const label = (typeof c === 'string') ? c : (c && c.label);
		if (label === guess) return guess;
	}
	return '';
}

// РџРµСЂРµРІРѕРґ СЃС‚Р°РЅС†РёР№ РІ РёР·РѕР»СЏС‚РѕСЂ: РєР°С‚РµРіРѕСЂРёСЏ РјРµРЅСЏРµС‚СЃСЏ РЅР° РР—РћР›РЇРўРћР , РїСЂРµР¶РЅСЏСЏ
// СЃРѕС…СЂР°РЅСЏРµС‚СЃСЏ РІ origCategory. РЎС‡С‘С‚С‡РёРє РїРѕРїС‹С‚РѕРє СЂР°СЃС‚С‘С‚ РїСЂРё РєР°Р¶РґРѕРј РїСЂРѕРІР°Р»Рµ
function quarantineMark(data, items) {
	for (const it of items) {
		if (!it || !it.uri) continue;
		const rec = ensureStationRec(data, it.primary || it.uri, it.name);
		rec.uri = it.primary || it.uri;
		if (it.name) rec.name = it.name;
		if (it.logo) rec.logo = it.logo;
		if (Array.isArray(it.alternates) && it.alternates.length) rec.alternates = it.alternates;
		if (it.catlogo) rec.catlogo = it.catlogo;
		if (rec.category !== QUARANTINE_CAT) {
			rec.origCategory = it.category || rec.category || '';
			if (!rec.origCategory) rec.origCategory = guessOrigCategory(data, rec);
			rec.category = QUARANTINE_CAT;
			rec.quarantinedAt = new Date().toISOString();
		}
		rec.attempts = (rec.attempts || 0) + 1;
	}
}

// Р’РѕР·РІСЂР°С‚ СЃС‚Р°РЅС†РёРё РёР· РёР·РѕР»СЏС‚РѕСЂР° РІ РїСЂРµР¶РЅСЋСЋ РєР°С‚РµРіРѕСЂРёСЋ. true вЂ” Р±С‹Р»Р° РІ РёР·РѕР»СЏС‚РѕСЂРµ
function restoreRecCategory(rec, data) {
	if (rec.category !== QUARANTINE_CAT) return false;
	rec.category = rec.origCategory || guessOrigCategory(data, rec) || '';
	delete rec.origCategory;
	delete rec.quarantinedAt;
	delete rec.attempts;
	return true;
}

// === РЎРёРЅС…СЂРѕРЅРёР·Р°С†РёСЏ СЃ СЂР°РґРёРѕ-Р±РёР±Р»РёРѕС‚РµРєРѕР№ ===
// РРЅС‚РµСЂС„РµР№СЃ СЂРёСЃСѓРµС‚ РґРµСЂРµРІРѕ РєР°С‚РµРіРѕСЂРёР№ РёР· stations.json СЂР°РґРёРѕ-Р±РёР±Р»РёРѕС‚РµРєРё,
// РїРѕСЌС‚РѕРјСѓ РїРµСЂРµРјРµС‰РµРЅРёСЏ РІ РР—РћР›РЇРўРћР  (Рё РѕР±СЂР°С‚РЅРѕ) РґРѕР»Р¶РЅС‹ Р±С‹С‚СЊ РІРёРґРЅС‹ Рё С‚Р°Рј.
// РљР°С‚РµРіРѕСЂРёСЏ РР—РћР›РЇРўРћР  СЃРѕР·РґР°С‘С‚СЃСЏ РІ Р±РёР±Р»РёРѕС‚РµРєРµ СЃ РїРѕСЃС‚РѕСЏРЅРЅС‹Рј id 'quarantine'.
// РЎС‚Р°РЅС†РёРё СЃРѕРїРѕСЃС‚Р°РІР»СЏСЋС‚СЃСЏ РїРѕ Р°РґСЂРµСЃСѓ; РµСЃР»Рё СЃС‚Р°РЅС†РёРё РІ Р±РёР±Р»РёРѕС‚РµРєРµ РЅРµС‚, Р° РѕРЅР°
// РІ РёР·РѕР»СЏС‚РѕСЂРµ вЂ” РґРѕР±Р°РІР»СЏРµРј, С‡С‚РѕР±С‹ РїР°РїРєР° Р±С‹Р»Р° РІРёРґРЅР° Рё РЅР°РїРѕР»РЅРµРЅР°.
// РџСЂРµР¶РЅСЏСЏ РєР°С‚РµРіРѕСЂРёСЏ Р±РёР±Р»РёРѕС‚РµРєРё СЃРѕС…СЂР°РЅСЏРµС‚СЃСЏ РІ РїРѕР»Рµ origLabCat Рё РІРѕР·РІСЂР°С‰Р°РµС‚СЃСЏ
// РїСЂРё РІС‹С…РѕРґРµ РёР· РёР·РѕР»СЏС‚РѕСЂР°. Р•СЃР»Рё РїСЂРµР¶РЅСЏСЏ РєР°С‚РµРіРѕСЂРёСЏ Р±РёР±Р»РёРѕС‚РµРєРё РЅРµРёР·РІРµСЃС‚РЅР°,
// РїСЂРѕР±СѓРµРј РјРµС‚РєСѓ РёР· origCategory; РїСЂРё РѕС‚СЃСѓС‚СЃС‚РІРёРё С‚Р°РєРѕР№ РєР°С‚РµРіРѕСЂРёРё РІ Р±РёР±Р»РёРѕС‚РµРєРµ
// СЃРѕР·РґР°С‘Рј РµС‘. Р‘РёР±Р»РёРѕС‚РµРєР° РїРёС€РµС‚СЃСЏ С‚РѕР»СЊРєРѕ РїСЂРё СЂРµР°Р»СЊРЅС‹С… РёР·РјРµРЅРµРЅРёСЏС…, СЃ .bak

function syncLabor(data) {
	let lab;
	try {
		lab = JSON.parse(fs.readFileSync(STATIONS_FILE, 'utf8'));
	} catch (e) {
		return 0;
	}
	if (!lab || !Array.isArray(lab.stations)) return 0;
	if (!Array.isArray(lab.categories)) lab.categories = [];

	let hasQuar = false;
	for (const c of lab.categories) {
		if (c && (c.id === QUARANTINE_CAT_ID || c.label === QUARANTINE_CAT)) { hasQuar = true; break; }
	}
	if (!hasQuar) lab.categories.push({ id: QUARANTINE_CAT_ID, label: QUARANTINE_CAT });

	const laborByUri = {};
	for (const s of lab.stations) {
		if (!s || !s.uri) continue;
		laborByUri[String(s.uri).trim()] = s;
	}
	const labelToId = {};
	for (const c of lab.categories) {
		if (c && c.label) labelToId[c.label] = c.id;
	}

	let changes = 0;
	for (const rec of data.stations) {
		if (!rec || !rec.uri) continue;
		const uris = [rec.uri].concat(Array.isArray(rec.alternates) ? rec.alternates : []);
		let ls = null;
		for (const u of uris) {
			ls = laborByUri[String(u).trim()];
			if (ls) break;
		}
		const quar = rec.category === QUARANTINE_CAT;

		if (!ls) {
			if (!quar) continue; // Р¶РёРІС‹Рµ СЃС‚Р°РЅС†РёРё РІ Р±РёР±Р»РёРѕС‚РµРєСѓ РЅРµ РґСѓР±Р»РёСЂСѓРµРј
			ls = { name: rec.name || rec.uri, uri: rec.uri, category: QUARANTINE_CAT_ID };
			lab.stations.push(ls);
			laborByUri[String(rec.uri).trim()] = ls;
			changes++;
			continue;
		}

		if (quar) {
			if (ls.category !== QUARANTINE_CAT_ID) {
				// Р·Р°РїРѕРјРёРЅР°РµРј, РіРґРµ СЃС‚Р°РЅС†РёСЏ Р¶РёР»Р° РІ Р±РёР±Р»РёРѕС‚РµРєРµ, С‡С‚РѕР±С‹ РІРµСЂРЅСѓС‚СЊ РЅР° РјРµСЃС‚Рѕ
				if (!rec.origLabCat) rec.origLabCat = ls.category || '';
				ls.category = QUARANTINE_CAT_ID;
				changes++;
			}
		} else if (ls.category === QUARANTINE_CAT_ID) {
			let target = rec.origLabCat || '';
			if (!target && rec.origCategory) {
				if (labelToId[rec.origCategory]) {
					target = labelToId[rec.origCategory];
				} else {
					// РєР°С‚РµРіРѕСЂРёРё РІ Р±РёР±Р»РёРѕС‚РµРєРµ РЅРµС‚ вЂ” СЃРѕР·РґР°С‘Рј, С‡С‚РѕР±С‹ РІРѕР·РІСЂР°С‚ Р±С‹Р» С‡РµСЃС‚РЅС‹Рј
					const id = 'imp_' + crypto.createHash('md5').update(rec.origCategory).digest('hex').slice(0, 12);
					lab.categories.push({ id: id, label: rec.origCategory });
					labelToId[rec.origCategory] = id;
					target = id;
				}
			}
			ls.category = target;
			delete rec.origLabCat;
			changes++;
		}
	}

	if (changes) {
		try {
			fs.writeFileSync(STATIONS_FILE + '.bak', JSON.stringify(lab, null, 2) + '\n');
			fs.writeFileSync(STATIONS_FILE, JSON.stringify(lab, null, 2) + '\n');
		} catch (e) {
			return 0;
		}
	}
	return changes;
}



// === РРјРїРѕСЂС‚ ===

RadioForMe.prototype.savePlaylist = function (data) {
	const self = this;
	try {
		const content = String((data && data.playlist_content) || '').trim();
		// v1.5: СЃС‚СЂР°С…РѕРІРєР° вЂ” СЃРѕСЃС‚РѕСЏРЅРёРµ РґРѕ РёРјРїРѕСЂС‚Р°. Р¤Р°Р№Р»С‹ .pre-import
		// РІРѕР·РІСЂР°С‰Р°СЋС‚ РІСЃС‘ РѕРґРЅРѕР№ РєРѕРјР°РЅРґРѕР№ cp, РµСЃР»Рё РёРјРїРѕСЂС‚ РїРѕС€С‘Р» РЅРµ С‚Р°Рє
		try {
			for (const f of [DATA_FILE, STATIONS_FILE]) {
				if (fs.existsSync(f)) fs.copyFileSync(f, f + '.pre-import');
			}
		} catch (e) {}
		const merge = (data && data.merge_mode !== undefined) ? !!data.merge_mode : true;

		if (!content) {
			self.commandRouter.pushToastMessage('error', tStr('РРјРїРѕСЂС‚ СЂР°РґРёРѕ'), tStr('РџРѕР»Рµ РїСѓСЃС‚РѕРµ вЂ” РІСЃС‚Р°РІСЊС‚Рµ СЃРїРёСЃРѕРє'));
			return;
		}
		const parsed = parseInput(content);
		if (!parsed || !parsed.length) {
			self.commandRouter.pushToastMessage('error', tStr('РРјРїРѕСЂС‚ СЂР°РґРёРѕ'), tStr('РќРµ СѓРґР°Р»РѕСЃСЊ СЂР°СЃРїРѕР·РЅР°С‚СЊ РЅРё РѕРґРЅРѕР№ СЃС‚Р°РЅС†РёРё'));
			return;
		}
		// v1.6: Р±РёС‚С‹Рµ РєР°С‚РµРіРѕСЂРёРё (СЃРёРјРІРѕР»С‹ 0x80вЂ“0x9F Рё 0xFFFD РІ Р¶РёРІРѕРј С‚РµРєСЃС‚Рµ РЅРµ
		// РІСЃС‚СЂРµС‡Р°СЋС‚СЃСЏ) РІ Р±Р°Р·Сѓ РЅРµ РїРѕРїР°РґР°СЋС‚. РР·РІРµСЃС‚РЅР°СЏ РјРµС‚РєР° вЂ” РѕСЃС‚Р°С‘С‚СЃСЏ; РёРЅР°С‡Рµ
		// РјСѓСЃРѕСЂРЅР°СЏ РјРµС‚РєР° РѕС‚ РР—РћР›РЇРўРћР Рђ СЃРѕРїРѕСЃС‚Р°РІР»СЏРµС‚СЃСЏ РїРѕ РґР»РёРЅРµ (РѕРЅР° РІРґРІРѕРµ
		// РґР»РёРЅРЅРµРµ РѕСЂРёРіРёРЅР°Р»Р°); Р±РµР· РѕРґРЅРѕР·РЅР°С‡РЅРѕРіРѕ СЃРѕРІРїР°РґРµРЅРёСЏ вЂ” В«Р‘РµР· РєР°С‚РµРіРѕСЂРёРёВ»
		const knownCats = readDataFile().categories.map(function (c) { return c.label; });
		for (const it of parsed) {
			if (!it || !it.category) continue;
			if (/[\u0080-\u009F\uFFFD]/.test(it.category) && knownCats.indexOf(it.category) === -1) {
				const half = knownCats.filter(function (k) { return k.length * 2 === it.category.length; });
				it.category = (half.length === 1) ? half[0] : '';
				if (!it.category) self.logger.warn('[radio-for-me] РёРјРїРѕСЂС‚: Р±РёС‚Р°СЏ РєР°С‚РµРіРѕСЂРёСЏ РѕС‚Р±СЂРѕС€РµРЅР°, СЃС‚Р°РЅС†РёСЏ вЂ” РІ В«Р‘РµР· РєР°С‚РµРіРѕСЂРёРёВ»');
			}
		}

		// Р—Р°РїРёСЃРё СЃ С„Р»Р°РіРѕРј quarantine (РёР· СЃС‚Р°СЂС‹С… Р±СЌРєР°РїРѕРІ) вЂ” СЃСЂР°Р·Сѓ РІ РєР°С‚РµРіРѕСЂРёСЋ
		// РР—РћР›РЇРўРћР  СЃ СЃРѕС…СЂР°РЅРµРЅРёРµРј РїСЂРµР¶РЅРµР№ РєР°С‚РµРіРѕСЂРёРё; РїСЂРѕРІРµСЂРёРј РёС… РЅР° РѕР±С‰РёС…
		// РѕСЃРЅРѕРІР°РЅРёСЏС…: РІРґСЂСѓРі Р·Р° РІСЂРµРјСЏ С…СЂР°РЅРµРЅРёСЏ РѕРЅРё РѕР¶РёР»Рё
		const flagged = parsed.filter(function (s) { return s.quarantine; });
		const normalRaw = parsed.filter(function (s) { return !s.quarantine; });
		for (const f of flagged) {
			f.category = QUARANTINE_CAT;
			if (typeof f.origCategory !== 'string') f.origCategory = '';
		}

		// Р РµР·РµСЂРІРЅС‹Рµ РїРѕС‚РѕРєРё: Р·Р°РїРёСЃРё СЃ РѕРґРёРЅР°РєРѕРІРѕР№ РєР°С‚РµРіРѕСЂРёРµР№ Рё РѕРґРёРЅР°РєРѕРІС‹Рј РёРјРµРЅРµРј
		// (Р±РµР· РїРѕРјРµС‚РєРё В«СЂРµР·РµСЂРІВ») СЃРєР»РµРёРІР°СЋС‚СЃСЏ РІ РѕРґРЅСѓ СЃС‚Р°РЅС†РёСЋ вЂ” РїРµСЂРІС‹Р№ Р°РґСЂРµСЃ
		// СЃС‚Р°РЅРѕРІРёС‚СЃСЏ РѕСЃРЅРѕРІРЅС‹Рј, РѕСЃС‚Р°Р»СЊРЅС‹Рµ РёРґСѓС‚ РІ Р·Р°РїР°СЃ.
		// Р’РђР–РќРћ: parseInput РґР»СЏ m3u СѓР¶Рµ РІРѕР·РІСЂР°С‰Р°РµС‚ СЃРіСЂСѓРїРїРёСЂРѕРІР°РЅРЅС‹Р№ СЃРїРёСЃРѕРє СЃ
		// alternates вЂ” Р·РґРµСЃСЊ РіСЂСѓРїРїРёСЂРѕРІРєР° РІС‹Р·С‹РІР°РµС‚СЃСЏ РµС‰С‘ СЂР°Р· Р»РёС€СЊ РґР»СЏ JSON-РІСЃС‚Р°РІРѕРє,
		// РіРґРµ РіСЂСѓРїРїРёСЂРѕРІРєР° РµС‰С‘ РЅРµ Р±С‹Р»Р° СЃРґРµР»Р°РЅР°. Р¤СѓРЅРєС†РёСЏ РїСЂРё СЌС‚РѕРј СЃРѕС…СЂР°РЅСЏРµС‚
		// СѓР¶Рµ СЃРѕР±СЂР°РЅРЅС‹Рµ СЂРµР·РµСЂРІС‹ (g.alternates РєРѕРїРёСЂСѓРµС‚СЃСЏ, Р° РЅРµ С‚РµСЂСЏРµС‚СЃСЏ)
		const all = groupAlternates(grouped(normalRaw).concat(flagged));

		// Р”СѓР±Р»РёРєР°С‚С‹ РїРѕ Р»СЋР±РѕРјСѓ Р°РґСЂРµСЃСѓ РіСЂСѓРїРїС‹: РѕСЃС‚Р°РІР»СЏРµРј РїРѕСЃР»РµРґРЅСЋСЋ Р·Р°РїРёСЃСЊ.
		// РЎРѕРІРїР°РґРµРЅРёРµ С…РѕС‚СЏ Р±С‹ РїРѕ РѕРґРЅРѕРјСѓ Р°РґСЂРµСЃСѓ вЂ” Р·РЅР°С‡РёС‚, СЃС‚Р°РЅС†РёСЏ С‚Р° Р¶Рµ
		const seenUri = {};
		const unique = [];
		let dupCount = 0;
		for (let i = all.length - 1; i >= 0; i--) {
			const s = all[i];
			const uris = [s.uri].concat(s.alternates || []);
			let dup = false;
			for (const u of uris) {
				if (seenUri[String(u).trim()]) { dup = true; break; }
			}
			if (dup) { dupCount++; continue; }
			for (const u of uris) seenUri[String(u).trim()] = true;
			unique.unshift(s);
		}

		if (!unique.length) {
			self.commandRouter.pushToastMessage('error', tStr('РРјРїРѕСЂС‚ СЂР°РґРёРѕ'), tStr('РќРµ СѓРґР°Р»РѕСЃСЊ СЂР°СЃРїРѕР·РЅР°С‚СЊ РЅРё РѕРґРЅРѕР№ СЃС‚Р°РЅС†РёРё'));
			return;
		}

		let totalStreams = 0;
		for (const s of unique) totalStreams += 1 + (s.alternates ? s.alternates.length : 0);
		let flaggedCount = 0;
		for (const s of unique) if (s.category === QUARANTINE_CAT) flaggedCount++;

		self.commandRouter.pushToastMessage('info', tStr('РРјРїРѕСЂС‚ СЂР°РґРёРѕ'),
			tStr('РџСЂРѕРІРµСЂСЏСЋ РґРѕСЃС‚СѓРїРЅРѕСЃС‚СЊ ') + unique.length + tStr(' СЃС‚Р°РЅС†РёР№ (') + totalStreams + tStr(' РїРѕС‚РѕРєРѕРІ)') +
			(dupCount ? tStr(' (РґСѓР±Р»РёРєР°С‚РѕРІ РІ СЃРїРёСЃРєРµ: ') + dupCount + ')' : '') +
			(flaggedCount ? tStr(' (РІ РР—РћР›РЇРўРћР Р• РёР· Р±СЌРєР°РїР°: ') + flaggedCount + ')' : ''));

		const checkStart = Date.now();
		let checkDone = 0;
		let checkTotalN = 0;
		let checkLastName = '';
		// РџСѓР»СЊСЃ: С‚РѕСЃС‚ РѕР±РЅРѕРІР»СЏРµС‚СЃСЏ РєР°Р¶РґС‹Рµ 2 СЃРµРєСѓРЅРґС‹ РЅРµР·Р°РІРёСЃРёРјРѕ РѕС‚ С‚РѕРіРѕ,
		// Р·Р°РІРµСЂС€РёР»Р°СЃСЊ Р»Рё РєР°РєР°СЏ-С‚Рѕ СЃС‚Р°РЅС†РёСЏ вЂ” РѕРєРЅРѕ РїСЂРѕРіСЂРµСЃСЃР° Р±РѕР»СЊС€Рµ РЅРµ РёСЃС‡РµР·Р°РµС‚,
		// Рё РїРѕ В«РџСЂРѕС€Р»РѕВ» РІСЃРµРіРґР° РІРёРґРЅРѕ, С‡С‚Рѕ РїСЂРѕС†РµСЃСЃ Р¶РёРІ
		const checkHb = setInterval(function () {
			const el = Math.round((Date.now() - checkStart) / 1000);
			if (el > 3600) { clearInterval(checkHb); return; }
			const t = el < 60 ? (el + tStr(' СЃ')) : (Math.floor(el / 60) + tStr(' РјРёРЅ ') + (el % 60) + tStr(' СЃ'));
			self.commandRouter.pushToastMessage('info',
				tStr('РџСЂРѕРІРµСЂРєР° СЃС‚Р°РЅС†РёР№: ') + checkDone + tStr(' РёР· ') + (checkTotalN || 'вЂ¦'),
				tStr('РџСЂРѕС€Р»Рѕ: ') + t + (checkLastName ? tStr('. РџРѕСЃР»РµРґРЅСЏСЏ: ') + checkLastName : ''),
				null, 2000);
		}, 2000);

		checkAll(unique, 4,
			function (n, total, name, ok) {
				self.logger.info('[radio-for-me] РїСЂРѕРІРµСЂРєР° ' + n + '/' + total + ' в†’ ' + (ok ? 'OK' : 'FAIL') + ' ' + name);
				checkDone = n;
				checkTotalN = total;
				checkLastName = String(name || '').slice(0, 60) + (ok ? '' : tStr(' вЂ” РЅРµ РѕС‚РІРµС‡Р°РµС‚'));
			},
			function (alive, deadNames, switched, deadItems) {
				clearInterval(checkHb);
				if (!alive.length) {
					try {
						const d2 = readDataFile();
						d2.lastImport = tStr('РРјРїРѕСЂС‚ РѕС‚РјРµРЅС‘РЅ: РЅРё РѕРґРЅР° СЃС‚Р°РЅС†РёСЏ РЅРµ РѕС‚РІРµС‡Р°РµС‚ вЂ” РїРѕС…РѕР¶Рµ, РїСЂРѕР±Р»РµРјР° СЃ РёРЅС‚РµСЂРЅРµС‚РѕРј (') + new Date().toLocaleString('ru-RU') + ')';
						writeDataFile(d2);
					} catch (e) {}
					self.commandRouter.pushToastMessage('error', tStr('РРјРїРѕСЂС‚ СЂР°РґРёРѕ'),
						tStr('РќРё РѕРґРЅР° СЃС‚Р°РЅС†РёСЏ РЅРµ РѕС‚РІРµС‡Р°РµС‚ вЂ” РїРѕС…РѕР¶Рµ, РїСЂРѕР±Р»РµРјР° СЃ РёРЅС‚РµСЂРЅРµС‚РѕРј. РРјРїРѕСЂС‚ РѕС‚РјРµРЅС‘РЅ'));
					return;
				}

				// РћР¶РёРІС€РёРµ Р·Р°РїРёСЃРё РёР· СЃС‚Р°СЂРѕРіРѕ Р±СЌРєР°РїР° РІРѕР·РІСЂР°С‰Р°РµРј РІ РїСЂРµР¶РЅСЋСЋ РєР°С‚РµРіРѕСЂРёСЋ
				for (const it of alive) {
					if (it.category === QUARANTINE_CAT && typeof it.origCategory === 'string') {
						it.category = it.origCategory;
					}
				}

				// РќРµ РѕС‚РІРµС‚РёРІС€РёРµ вЂ” РІ РєР°С‚РµРіРѕСЂРёСЋ РР—РћР›РЇРўРћР , РЅРѕ РІ СЃРїРёСЃРѕРє РѕРЅРё РІРѕР№РґСѓС‚:
				// С‚Р°Рє РјС‘СЂС‚РІС‹Рµ СЃ РёРјРїРѕСЂС‚Р° РІРёРґРЅС‹ РІ РёРЅС‚РµСЂС„РµР№СЃРµ Рё РѕР¶РёРІР°СЋС‚ СЃР°РјРё
				const data = readDataFile();
				if (deadItems.length) quarantineMark(data, deadItems);

				let current = [];
				try {
					const arr = JSON.parse(fs.readFileSync(FAVOURITES_FILE, 'utf8'));
					if (Array.isArray(arr)) current = arr;
				} catch (e) {}

				// РћР±РѕРіР°С‰Р°РµРј Р»РѕРіРѕС‚РёРїР°РјРё РёР· СЂР°РґРёРѕ-Р±РёР±Р»РёРѕС‚РµРєРё (cat_ + md5(uri)),
				// СЂР°СЃС€РёСЂРµРЅРЅС‹Рµ РґР°РЅРЅС‹Рµ (РІРєР»СЋС‡Р°СЏ СЂРµР·РµСЂРІС‹) вЂ” РІ stations-data.json
				enrichFromLibrary(alive);
				saveExtended(alive);
				const aliveNative = alive.map(toNative);
				const deadNative = deadItems.map(toNative);

				let result;
				if (merge) {
					result = current.slice();
					const seen = new Set();
					for (const e of current) {
						seen.add(String(e.uri).trim());
						// Сѓ СЃСѓС‰РµСЃС‚РІСѓСЋС‰РёС… СЃС‚Р°РЅС†РёР№ С‚РѕР¶Рµ СѓС‡РёС‚С‹РІР°РµРј СЂРµР·РµСЂРІС‹ вЂ” РґСѓР±Р»РµР№ РЅРµ Р±СѓРґРµС‚
						const rec = findRecordByUri(e.uri);
						if (rec && Array.isArray(rec.alternates)) {
							for (const a of rec.alternates) seen.add(String(a).trim());
						}
					}
					for (const s of aliveNative) {
						if (!seen.has(String(s.uri).trim())) { result.push(s); seen.add(String(s.uri).trim()); }
					}
					for (const s of deadNative) {
						if (!seen.has(String(s.uri).trim())) { result.push(s); seen.add(String(s.uri).trim()); }
					}
				} else {
					result = aliveNative.concat(deadNative);
				}

				fs.mkdirSync(path.dirname(FAVOURITES_FILE), { recursive: true });
				fs.writeFileSync(FAVOURITES_FILE + '.bak', JSON.stringify(current, null, 2) + '\n');
				const tmp = FAVOURITES_FILE + '.tmp';
				fs.writeFileSync(tmp, JSON.stringify(result, null, 2) + '\n');
				fs.renameSync(tmp, FAVOURITES_FILE);
				self.saveNativeSnapshot();

				// v1.6: Р»РѕРєР°Р»СЊРЅС‹Рµ Р»РѕРіРѕС‚РёРїС‹ РёР· РЅР°С€РµРіРѕ M3U (rfm-logo) вЂ” РІ Р±РёР±Р»РёРѕС‚РµРєСѓ
				try {
					const labM3u = JSON.parse(fs.readFileSync(STATIONS_FILE, 'utf8'));
					let logoCh = 0;
					for (const it of alive) {
						if (it && it.rfmlogo) {
							const fM = path.join(IMAGES_DIR, it.rfmlogo);
							if (fs.existsSync(fM)) {
								labM3u.logos = labM3u.logos || {};
								const kM = self.encodeId(it.primary || it.uri);
								if (labM3u.logos[kM] !== it.rfmlogo) { labM3u.logos[kM] = it.rfmlogo; logoCh++; }
							}
						}
					}
					if (logoCh) {
						fs.writeFileSync(STATIONS_FILE + '.bak', JSON.stringify(labM3u, null, 2) + '\n');
						fs.writeFileSync(STATIONS_FILE, JSON.stringify(labM3u, null, 2) + '\n');
						self.logger.info('[radio-for-me] РїСЂРёРІСЏР·Р°РЅРѕ Р»РѕРєР°Р»СЊРЅС‹С… Р»РѕРіРѕС‚РёРїРѕРІ РёР· M3U: ' + logoCh);
					}
				} catch (eLogo) {}

				const synced = syncLabor(data);
				if (synced) self.logger.info('[radio-for-me] Р±РёР±Р»РёРѕС‚РµРєР° СЃРёРЅС…СЂРѕРЅРёР·РёСЂРѕРІР°РЅР°: РёР·РјРµРЅРµРЅРёР№ ' + synced);

				self.config.playlist_content = content;
				self.config.merge_mode = merge;
				try {
					fs.writeFileSync(path.join(__dirname, 'config.json'), JSON.stringify(self.config, null, 2) + '\n');
				} catch (e) {}

				let summary;
				if (dupCount) summary = tStr('Р”СѓР±Р»РёРєР°С‚РѕРІ РІ СЃРїРёСЃРєРµ РїСЂРѕРїСѓС‰РµРЅРѕ: ') + dupCount + '. ';
				else summary = '';
				if (switched) summary += tStr('Р РµР·РµСЂРІРѕРІ Р·Р°РґРµР№СЃС‚РІРѕРІР°РЅРѕ: ') + switched + '. ';
				if (merge) {
					summary += tStr('Р”РѕР±Р°РІР»РµРЅРѕ СЃС‚Р°РЅС†РёР№: ') + (result.length - current.length) + tStr('. Р’СЃРµРіРѕ РІ СЃРїРёСЃРєРµ: ') + result.length;
				} else {
					summary += tStr('Р—Р°РіСЂСѓР¶РµРЅРѕ СЃС‚Р°РЅС†РёР№: ') + result.length;
				}
				if (deadItems.length) {
					summary += tStr('. Р’ РР—РћР›РЇРўРћР  РїРµСЂРµРІРµРґРµРЅРѕ: ') + deadItems.length + briefNames(deadItems.map(function (i) { return i.name || i.uri; }));
				}
				try {
					const d2 = readDataFile();
					// v1.5: РїСЂРё Р·Р°РјРµРЅРµ СЃРїРёСЃРєР° СЃС‚Р°РЅС†РёРё, СѓС€РµРґС€РёРµ РёР· В«РњРћР Р РђР”РРћВ»,
					// СЃРѕС…СЂР°РЅСЏСЋС‚ РґР°РЅРЅС‹Рµ вЂ” РїРѕРјРµС‚РєР° offList Р·Р°РїСЂРµС‰Р°РµС‚ sweepOrphans
					// РёС… СѓРґР°Р»СЏС‚СЊ. РџРѕР»РЅРѕРµ СѓРґР°Р»РµРЅРёРµ вЂ” С‡РµСЂРµР· В«РЈРґР°Р»РёС‚СЊ СЃС‚Р°РЅС†РёСЋВ»
					if (!merge) {
						const keep = {};
						for (const s of result) { if (s && s.uri) keep[String(s.uri).trim()] = true; }
						for (const r of d2.stations) {
							if (!r || !r.uri) continue;
							if (keep[String(r.uri).trim()]) { delete r.offList; continue; }
							if (!r.offList) r.offList = true;
						}
					}
					d2.lastImport = summary + ' (' + new Date().toLocaleString('ru-RU') + ')';
					writeDataFile(d2);
				} catch (e) {}
				self.commandRouter.pushToastMessage('success', tStr('РРјРїРѕСЂС‚ Р·Р°РІРµСЂС€С‘РЅ'), summary, null, 86400000);
			});
	} catch (e) {
		self.commandRouter.pushToastMessage('error', tStr('РРјРїРѕСЂС‚ СЂР°РґРёРѕ'), tStr('РћС€РёР±РєР°: ') + e.message);
	}
};

// Р’СЃРїРѕРјРѕРіР°С‚РµР»СЊРЅР°СЏ: РіСЂСѓРїРїРёСЂРѕРІРєР° Р±РµР· РёР·РјРµРЅРµРЅРёСЏ РёСЃС…РѕРґРЅРѕРіРѕ РјР°СЃСЃРёРІР°
function grouped(list) {
	return groupAlternates(list);
}

// === РџСЂРѕРІРµСЂРєР° СѓР¶Рµ Р·Р°РіСЂСѓР¶РµРЅРЅРѕРіРѕ СЃРїРёСЃРєР° ===
// РљР°Р¶РґР°СЏ СЃС‚Р°РЅС†РёСЏ РїСЂРѕРІРµСЂСЏРµС‚СЃСЏ РїРѕ С†РµРїРѕС‡РєРµ: РїРµСЂРІРёС‡РЅС‹Р№ Р°РґСЂРµСЃ, Р·Р°С‚РµРј СЂРµР·РµСЂРІС‹,
// РґРѕ С‚СЂС‘С… РїСЂРѕС…РѕРґРѕРІ. РњС‘СЂС‚РІС‹Рµ РЅРµ СѓРґР°Р»СЏСЋС‚СЃСЏ вЂ” РїРµСЂРµРјРµС‰Р°СЋС‚СЃСЏ РІ РєР°С‚РµРіРѕСЂРёСЋ
// РР—РћР›РЇРўРћР  (Р·Р°РїРёСЃСЊ РІ В«РњРћР Р РђР”РРћВ» РѕСЃС‚Р°С‘С‚СЃСЏ РЅР° СЃРІРѕС‘Рј РјРµСЃС‚Рµ). РЎС‚Р°РЅС†РёРё РёР·
// РР—РћР›РЇРўРћР Рђ РїСЂРѕРІРµСЂСЏСЋС‚СЃСЏ РЅР° РѕР±С‰РёС… РѕСЃРЅРѕРІР°РЅРёСЏС…: РѕР¶РёР»Рё вЂ” Р°РІС‚РѕРјР°С‚РёС‡РµСЃРєРё
// РІРѕР·РІСЂР°С‰Р°СЋС‚СЃСЏ РІ РїСЂРµР¶РЅСЋСЋ РєР°С‚РµРіРѕСЂРёСЋ. Р•СЃР»Рё РЅРµ РѕС‚РІРµС‚РёР» РЅРё РѕРґРёРЅ РїРѕС‚РѕРє вЂ”
// СЃС‡РёС‚Р°РµРј СЌС‚Рѕ РїСЂРѕР±Р»РµРјРѕР№ РёРЅС‚РµСЂРЅРµС‚Р° Рё РЅРёС‡РµРіРѕ РЅРµ РјРµРЅСЏРµРј

RadioForMe.prototype.checkExisting = function () {
	const self = this;
	try {
		let current = [];
		try {
			const arr = JSON.parse(fs.readFileSync(FAVOURITES_FILE, 'utf8'));
			if (Array.isArray(arr)) current = arr;
		} catch (e) {}

		if (!current.length) {
			self.commandRouter.pushToastMessage('error', tStr('РРјРїРѕСЂС‚ СЂР°РґРёРѕ'), tStr('РЎРїРёСЃРѕРє В«РњРћР Р РђР”РРћВ» РїСѓСЃС‚ вЂ” РїСЂРѕРІРµСЂСЏС‚СЊ РЅРµС‡РµРіРѕ'));
			return;
		}

		const data = readDataFile();

		// dataMap: Р»СЋР±РѕР№ Р°РґСЂРµСЃ (РїРµСЂРІРёС‡РЅС‹Р№ РёР»Рё СЂРµР·РµСЂРІ) РІРµРґС‘С‚ Рє Р·Р°РїРёСЃРё
		const dataMap = {};
		for (const r of data.stations) {
			if (!r || !r.uri) continue;
			dataMap[String(r.uri).trim()] = r;
			if (Array.isArray(r.alternates)) {
				for (const a of r.alternates) dataMap[String(a).trim()] = r;
			}
		}

		const mkItem = function (src) {
			const u = String(src.uri).trim();
			const rec = dataMap[u];
			if (rec && Array.isArray(rec.alternates) && rec.alternates.length) {
				return {
					name: src.name || src.title || rec.uri,
					uri: rec.uri, // РїСЂРѕРІРµСЂРєР° РІСЃРµРіРґР° РЅР°С‡РёРЅР°РµС‚СЃСЏ СЃ РїРµСЂРІРёС‡РЅРѕРіРѕ Р°РґСЂРµСЃР°
					alternates: rec.alternates.slice(),
					logo: rec.logo,
					category: rec.category || '',
					catlogo: rec.catlogo,
					_entry: src
				};
			}
			return {
				name: src.name || src.title || u,
				uri: u,
				category: rec ? (rec.category || '') : '',
				_entry: src
			};
		};

		const items = current.map(mkItem);
		let quarCount0 = 0;
		for (const it of items) {
			if (it.category === QUARANTINE_CAT) quarCount0++;
		}

		self.commandRouter.pushToastMessage('info', tStr('РРјРїРѕСЂС‚ СЂР°РґРёРѕ'),
			tStr('РџСЂРѕРІРµСЂСЏСЋ ') + items.length + tStr(' СЃС‚Р°РЅС†РёР№ (РІ РР—РћР›РЇРўРћР Р•: ') + quarCount0 + ')');

		const checkStart = Date.now();
		let checkDone = 0;
		let checkTotalN = 0;
		let checkLastName = '';
		// РџСѓР»СЊСЃ: С‚РѕСЃС‚ РѕР±РЅРѕРІР»СЏРµС‚СЃСЏ РєР°Р¶РґС‹Рµ 2 СЃРµРєСѓРЅРґС‹ РЅРµР·Р°РІРёСЃРёРјРѕ РѕС‚ С‚РѕРіРѕ,
		// Р·Р°РІРµСЂС€РёР»Р°СЃСЊ Р»Рё РєР°РєР°СЏ-С‚Рѕ СЃС‚Р°РЅС†РёСЏ вЂ” РѕРєРЅРѕ РїСЂРѕРіСЂРµСЃСЃР° Р±РѕР»СЊС€Рµ РЅРµ РёСЃС‡РµР·Р°РµС‚,
		// Рё РїРѕ В«РџСЂРѕС€Р»РѕВ» РІСЃРµРіРґР° РІРёРґРЅРѕ, С‡С‚Рѕ РїСЂРѕС†РµСЃСЃ Р¶РёРІ
		const checkHb = setInterval(function () {
			const el = Math.round((Date.now() - checkStart) / 1000);
			if (el > 3600) { clearInterval(checkHb); return; }
			const t = el < 60 ? (el + tStr(' СЃ')) : (Math.floor(el / 60) + tStr(' РјРёРЅ ') + (el % 60) + tStr(' СЃ'));
			self.commandRouter.pushToastMessage('info',
				tStr('РџСЂРѕРІРµСЂРєР° СЃС‚Р°РЅС†РёР№: ') + checkDone + tStr(' РёР· ') + (checkTotalN || 'вЂ¦'),
				tStr('РџСЂРѕС€Р»Рѕ: ') + t + (checkLastName ? tStr('. РџРѕСЃР»РµРґРЅСЏСЏ: ') + checkLastName : ''),
				null, 2000);
		}, 2000);

		checkAll(items, 4,
			function (n, total, name, ok) {
				self.logger.info('[radio-for-me] РїСЂРѕРІРµСЂРєР° ' + n + '/' + total + ' в†’ ' + (ok ? 'OK' : 'FAIL') + ' ' + name);
				checkDone = n;
				checkTotalN = total;
				checkLastName = String(name || '').slice(0, 60) + (ok ? '' : tStr(' вЂ” РЅРµ РѕС‚РІРµС‡Р°РµС‚'));
			},
			function (alive, deadNames, switched, deadItems) {
				clearInterval(checkHb);
				if (!alive.length) {
					const msg = tStr('РќРµ РѕС‚РІРµС‚РёР» РЅРё РѕРґРёРЅ РїРѕС‚РѕРє (') + items.length + tStr(' РїСЂРѕРІРµСЂРµРЅРѕ) вЂ” РїРѕС…РѕР¶Рµ, РїСЂРѕР±Р»РµРјР° СЃ РёРЅС‚РµСЂРЅРµС‚РѕРј. РќРёС‡РµРіРѕ РЅРµ РјРµРЅСЏР»');
					try {
						const d2 = readDataFile();
						d2.lastCheck = msg + ' (' + new Date().toLocaleString('ru-RU') + ')';
						writeDataFile(d2);
					} catch (e) {}
					self.commandRouter.pushToastMessage('error', tStr('РРјРїРѕСЂС‚ СЂР°РґРёРѕ'), msg);
					return;
				}

				// РЎРїРёСЃРѕРє В«РњРћР Р РђР”РРћВ» РЅРµ РјРµРЅСЏРµС‚СЃСЏ РїРѕ СЃРѕСЃС‚Р°РІСѓ вЂ” С‚РѕР»СЊРєРѕ Р°РґСЂРµСЃР° Р¶РёРІС‹С…
				for (const e of current) {
					const it = items.find(function (i) { return i._entry === e; });
					if (it && alive.indexOf(it) !== -1) {
						e.uri = it.uri; // РІС‹Р±СЂР°РЅРЅС‹Р№ Р¶РёРІРѕР№ Р°РґСЂРµСЃ
					}
				}

				fs.writeFileSync(FAVOURITES_FILE + '.bak', JSON.stringify(current, null, 2) + '\n');
				const tmp = FAVOURITES_FILE + '.tmp';
				fs.writeFileSync(tmp, JSON.stringify(current, null, 2) + '\n');
				fs.renameSync(tmp, FAVOURITES_FILE);
				self.saveNativeSnapshot();

				// РњС‘СЂС‚РІС‹Рµ вЂ” РІ РєР°С‚РµРіРѕСЂРёСЋ РР—РћР›РЇРўРћР  (Р·Р°РїРёСЃСЊ РѕСЃС‚Р°С‘С‚СЃСЏ РІ СЃРїРёСЃРєРµ)
				if (deadItems.length) quarantineMark(data, deadItems);

				// Р–РёРІС‹Рµ: РѕР±РЅРѕРІР»РµРЅРёРµ РґР°РЅРЅС‹С…; РІРµСЂРЅСѓРІС€РёРµСЃСЏ РёР· РР—РћР›РЇРўРћР Рђ вЂ” РІ РїСЂРµР¶РЅСЋСЋ РєР°С‚РµРіРѕСЂРёСЋ
				let revived = 0;
				for (const it of alive) {
					const rec = ensureStationRec(data, it.primary || it.uri, it.name);
					rec.uri = it.primary || it.uri;
					if (it.name) rec.name = it.name;
					if (Array.isArray(it.alternates) && it.alternates.length) rec.alternates = it.alternates;
					if (restoreRecCategory(rec, data)) {
						it.category = rec.category;
						revived++;
					}
					if (it.primary && it.uri !== it.primary) rec.active = it.uri;
					else if (it.primary) delete rec.active; // РѕСЃРЅРѕРІРЅРѕР№ РѕР¶РёР» вЂ” СЃРЅРёРјР°РµРј РїРѕРјРµС‚РєСѓ
					if (it.logo) rec.logo = it.logo;
					if (it.catlogo) rec.catlogo = it.catlogo;
				}
				writeDataFile(data);

				const synced = syncLabor(data);
				if (synced) self.logger.info('[radio-for-me] Р±РёР±Р»РёРѕС‚РµРєР° СЃРёРЅС…СЂРѕРЅРёР·РёСЂРѕРІР°РЅР°: РёР·РјРµРЅРµРЅРёР№ ' + synced);

				enrichFromLibrary(alive);
				saveExtended(alive);

				let finalQuar = 0;
				for (const r of data.stations) {
					if (r && r.category === QUARANTINE_CAT && current.some(function (e) { return e && String(e.uri).trim() === String(r.uri).trim(); })) finalQuar++;
				}

				let summary = tStr('Р–РёРІС‹С…: ') + alive.length + tStr(' РёР· ') + items.length + '.';
				if (revived) summary += tStr(' Р’РµСЂРЅСѓР»РѕСЃСЊ РёР· РР—РћР›РЇРўРћР Рђ: ') + revived + '.';
				if (switched) summary += tStr(' РџРµСЂРµРєР»СЋС‡РµРЅРѕ РЅР° СЂРµР·РµСЂРІ: ') + switched + '.';
				if (deadItems.length) {
					summary += tStr(' Р’ РР—РћР›РЇРўРћР  РїРµСЂРµРІРµРґРµРЅРѕ: ') + deadItems.length + briefNames(deadItems.map(function (i) { return i.name || i.uri; }));
				}
				summary += tStr(' Р’СЃРµРіРѕ РІ РР—РћР›РЇРўРћР Р•: ') + finalQuar + '.';
				if (synced) summary += tStr(' Р‘РёР±Р»РёРѕС‚РµРєР° РѕР±РЅРѕРІР»РµРЅР°: РёР·РјРµРЅРµРЅРёР№ ') + synced + '.';
				// РС‚РѕРі СЃРѕС…СЂР°РЅСЏРµС‚СЃСЏ РІ СЂР°СЃС€РёСЂРµРЅРЅС‹Рµ РґР°РЅРЅС‹Рµ вЂ” РµРіРѕ РјРѕР¶РЅРѕ РїСЂРѕС‡РёС‚Р°С‚СЊ
				// РІ СЃРµРєС†РёРё В«Рћ РїР»Р°РіРёРЅРµВ» РЅР°СЃС‚СЂРѕРµРє, С‚РѕСЃС‚ РІ РёРЅС‚РµСЂС„РµР№СЃРµ РЅРµРґРѕР»РіРѕРІРµС‡РµРЅ
				try {
					const d2 = readDataFile();
					d2.lastCheck = summary + ' (' + new Date().toLocaleString('ru-RU') + ')';
					writeDataFile(d2);
				} catch (e) {}
				self.commandRouter.pushToastMessage('success', tStr('РџСЂРѕРІРµСЂРєР° Р·Р°РІРµСЂС€РµРЅР°'), summary, null, 86400000);
			});
	} catch (e) {
		self.commandRouter.pushToastMessage('error', tStr('РРјРїРѕСЂС‚ СЂР°РґРёРѕ'), tStr('РћС€РёР±РєР°: ') + e.message);
	}
};

// === Р’РѕР·РІСЂР°С‚ РІСЃРµС… Р·Р°РїРёСЃРµР№ РёР· РёР·РѕР»СЏС‚РѕСЂР° ===
// Р‘РµР· РїСЂРѕРІРµСЂРєРё: РІСЃРµ СЃС‚Р°РЅС†РёРё РєР°С‚РµРіРѕСЂРёРё РР—РћР›РЇРўРћР  РІРѕР·РІСЂР°С‰Р°СЋС‚ РїСЂРµР¶РЅСЋСЋ РєР°С‚РµРіРѕСЂРёСЋ.
// РЎРїРёСЃРѕРє В«РњРћР Р РђР”РРћВ» РЅРµ РјРµРЅСЏРµС‚СЃСЏ вЂ” РїРѕСЂСЏРґРѕРє Рё Р°РґСЂРµСЃР° РѕСЃС‚Р°СЋС‚СЃСЏ РєР°Рє Р±С‹Р»Рё.
// РЎРёРЅС…СЂРѕРЅРёР·Р°С†РёСЏ СЃ СЂР°РґРёРѕ-Р±РёР±Р»РёРѕС‚РµРєРѕР№ РІРµСЂРЅС‘С‚ СЃС‚Р°РЅС†РёРё Рё РІ РµС‘ РґРµСЂРµРІРѕ РєР°С‚РµРіРѕСЂРёР№.
// Р•СЃР»Рё РєР°РєР°СЏ-С‚Рѕ РёР· РІРѕР·РІСЂР°С‰С‘РЅРЅС‹С… СЃРЅРѕРІР° РјРµСЂС‚РІР°, СЃР»РµРґСѓСЋС‰Р°СЏ РїСЂРѕРІРµСЂРєР° РІРµСЂРЅС‘С‚
// РµС‘ РІ РР—РћР›РЇРўРћР 

RadioForMe.prototype.restoreQuarantine = function () {
	const self = this;
	try {
		const data = readDataFile();
		let restored = 0;
		for (const r of data.stations) {
			if (r && r.category === QUARANTINE_CAT && restoreRecCategory(r, data)) restored++;
		}

		if (!restored) {
			self.commandRouter.pushToastMessage('info', tStr('Р’РѕР·РІСЂР°С‚ РёР· РёР·РѕР»СЏС‚РѕСЂР°'), tStr('Р’ РР—РћР›РЇРўРћР Р• РЅРёРєРѕРіРѕ РЅРµС‚ вЂ” РІРѕР·РІСЂР°С‰Р°С‚СЊ РЅРµС‡РµРіРѕ'));
			return;
		}

		writeDataFile(data);

		const synced = syncLabor(data);
		if (synced) self.logger.info('[radio-for-me] Р±РёР±Р»РёРѕС‚РµРєР° СЃРёРЅС…СЂРѕРЅРёР·РёСЂРѕРІР°РЅР°: РёР·РјРµРЅРµРЅРёР№ ' + synced);

		let summary = tStr('Р’РѕР·РІСЂР°С‰РµРЅРѕ РІ РїСЂРµР¶РЅРёРµ РєР°С‚РµРіРѕСЂРёРё: ') + restored + '.';
		if (synced) summary += tStr(' Р‘РёР±Р»РёРѕС‚РµРєР° РѕР±РЅРѕРІР»РµРЅР°: РёР·РјРµРЅРµРЅРёР№ ') + synced + '.';
		summary += tStr(' Р•СЃР»Рё РєР°РєР°СЏ-С‚Рѕ СЃРЅРѕРІР° РјРµСЂС‚РІР°, СЃР»РµРґСѓСЋС‰Р°СЏ РїСЂРѕРІРµСЂРєР° РІРµСЂРЅС‘С‚ РµС‘ РІ РР—РћР›РЇРўРћР .');
		self.commandRouter.pushToastMessage('success', tStr('Р’РѕР·РІСЂР°С‚ РёР· РёР·РѕР»СЏС‚РѕСЂР°'), summary, null, 86400000);
	} catch (e) {
		self.commandRouter.pushToastMessage('error', tStr('Р’РѕР·РІСЂР°С‚ РёР· РёР·РѕР»СЏС‚РѕСЂР°'), tStr('РћС€РёР±РєР°: ') + e.message);
	}
};

// === РЈРґР°Р»РµРЅРёРµ РґСѓР±Р»РёРєР°С‚РѕРІ ===
// РЎС‚СЂРѕРіРѕРµ СЃСЂР°РІРЅРµРЅРёРµ РїРѕ С‚РѕС‡РЅРѕРјСѓ uri (РїРѕСЃР»Рµ trim): РґР»СЏ РєР°Р¶РґРѕРіРѕ URL РѕСЃС‚Р°С‘С‚СЃСЏ
// РїРѕСЃР»РµРґРЅСЏСЏ Р·Р°РїРёСЃСЊ. РљР°С‚РµРіРѕСЂРёСЏ РР—РћР›РЇРўРћР  вЂ” РѕР±С‹С‡РЅР°СЏ РєР°С‚РµРіРѕСЂРёСЏ, РµС‘ СЃС‚Р°РЅС†РёРё
// СѓС‡Р°СЃС‚РІСѓСЋС‚ РЅР° РѕР±С‰РёС… РѕСЃРЅРѕРІР°РЅРёСЏС…. РќРёС‡РµРіРѕ РїРѕ РїРѕРґСЃС‚СЂРѕРєР°Рј РЅРµ РёС‰РµРј вЂ”
// РІ С‚СЂРѕР№РЅСЏС€РєРё-FLAC РЅРµ РїСѓС‚Р°РµРјСЃСЏ.

RadioForMe.prototype.removeDuplicates = function () {
	const self = this;
	try {
		let current = [];
		try {
			const arr = JSON.parse(fs.readFileSync(FAVOURITES_FILE, 'utf8'));
			if (Array.isArray(arr)) current = arr;
		} catch (e) {}

		if (!current.length) {
			self.commandRouter.pushToastMessage('error', tStr('РРјРїРѕСЂС‚ СЂР°РґРёРѕ'), tStr('РЎРїРёСЃРѕРє В«РњРћР Р РђР”РРћВ» РїСѓСЃС‚ вЂ” С‡РёСЃС‚РёС‚СЊ РЅРµС‡РµРіРѕ'));
			return;
		}

		const last = {};
		current.forEach(function (s, i) { last[String(s.uri).trim()] = i; });
		const out = current.filter(function (s, i) { return last[String(s.uri).trim()] === i; });
		const removed = current.length - out.length;

		fs.writeFileSync(FAVOURITES_FILE + '.dedup.bak', JSON.stringify(current, null, 2) + '\n');
		const tmp = FAVOURITES_FILE + '.tmp';
		fs.writeFileSync(tmp, JSON.stringify(out, null, 2) + '\n');
		fs.renameSync(tmp, FAVOURITES_FILE);
		self.saveNativeSnapshot();

		if (removed) {
			self.commandRouter.pushToastMessage('success', tStr('РЈРґР°Р»РµРЅРёРµ РґСѓР±Р»РёРєР°С‚РѕРІ'),
				tStr('Р‘С‹Р»Рѕ: ') + current.length + tStr('. РЈРґР°Р»РµРЅРѕ РґСѓР±Р»РµР№: ') + removed + tStr('. РћСЃС‚Р°Р»РѕСЃСЊ: ') + out.length, null, 86400000);
		} else {
			self.commandRouter.pushToastMessage('success', tStr('РЈРґР°Р»РµРЅРёРµ РґСѓР±Р»РёРєР°С‚РѕРІ'),
				tStr('Р”СѓР±Р»РёРєР°С‚РѕРІ РЅРµ РЅР°Р№РґРµРЅРѕ вЂ” РІСЃРµ ') + out.length + tStr(' СЃС‚Р°РЅС†РёР№ СѓРЅРёРєР°Р»СЊРЅС‹'), null, 86400000);
		}
	} catch (e) {
		self.commandRouter.pushToastMessage('error', tStr('РРјРїРѕСЂС‚ СЂР°РґРёРѕ'), tStr('РћС€РёР±РєР°: ') + e.message);
	}
};

// === Р­РєСЃРїРѕСЂС‚ СЃРїРёСЃРєР° Рё Р°СЂС…РёРІР° Р»РѕРіРѕС‚РёРїРѕРІ ===
// РЎРїРёСЃРѕРє РїРёС€РµС‚СЃСЏ РІ С„РѕСЂРјР°С‚Рµ, РєРѕС‚РѕСЂС‹Р№ СЃР°Рј РёРјРїРѕСЂС‚РµСЂ РїСЂРёРЅРёРјР°РµС‚ РЅР° РІС…РѕРґ:
// {format, version, categories, stations} вЂ” С‚СѓРґР°-РѕР±СЂР°С‚РЅРѕ Р±РµР· РїРѕС‚РµСЂСЊ.
// РЎС‚Р°РЅС†РёРё РёР· РР—РћР›РЇРўРћР Рђ СЌРєСЃРїРѕСЂС‚РёСЂСѓСЋС‚СЃСЏ РєР°Рє РµСЃС‚СЊ, СЃРѕ СЃРІРѕРµР№ РєР°С‚РµРіРѕСЂРёРµР№ вЂ”
// РїСЂРё РІРѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРё РёР· Р±СЌРєР°РїР° РѕРЅРё РІРµСЂРЅСѓС‚СЃСЏ С‚СѓРґР° Р¶Рµ, РІ РР—РћР›РЇРўРћР .
// Р—Р°РѕРґРЅРѕ СЃРѕР±РёСЂР°РµС‚СЃСЏ ZIP: РїР°РїРєР° images СЂР°РґРёРѕ-Р±РёР±Р»РёРѕС‚РµРєРё РїР»СЋСЃ stations.json Рё spb.json.

// ---------- РРјРїРѕСЂС‚ СЃ РЅРѕСЃРёС‚РµР»СЏ (v1.6) ----------

// РС‰РµРј РїР»РµР№Р»РёСЃС‚С‹ Рё СЌРєСЃРїРѕСЂС‚С‹: РґРѕРјР°С€РЅСЏСЏ РїР°РїРєР°, РїР°РїРєР° РїР»Р°РіРёРЅР°, /data/INTERNAL
// Рё С„Р»РµС€РєРё (/mnt, РґРІР° СѓСЂРѕРІРЅСЏ РІРіР»СѓР±СЊ). РўРёРї РѕРїСЂРµРґРµР»СЏРµРј РїРѕ СЃРѕРґРµСЂР¶РёРјРѕРјСѓ вЂ”
// РёРјСЏ С„Р°Р№Р»Р° РЅРµ РІР°Р¶РЅРѕ, albumart.json С‚РѕР¶Рµ РїРѕРґРѕР№РґС‘С‚
RadioForMe.prototype.scanImportFiles = function () {
	const out = [];
	const dirs = ['/home/volumio', __dirname, '/data/INTERNAL'];
	try {
		for (const d of fs.readdirSync('/mnt')) {
			const p = path.join('/mnt', d);
			dirs.push(p);
			try {
				for (const f of fs.readdirSync(p)) {
					const q = path.join(p, f);
					try { if (fs.statSync(q).isDirectory()) dirs.push(q); } catch (e) {}
				}
			} catch (e) {}
		}
	} catch (e) {}
	const skipNames = ['config.json', 'stations.json', 'stations-data.json', 'spb.json', 'uiconfig.json', 'package.json'];
	const seen = {};
	for (const dir of dirs) {
		let entries = [];
		try { entries = fs.readdirSync(dir); } catch (e) { continue; }
		for (const f of entries) {
			if (String(f)[0] === '.') continue;
			const low = String(f).toLowerCase();
			if (!/\.(m3u|m3u8|json)$/.test(low)) continue;
			if (/\.(bak|pre-import|tmp|dedup)$/.test(low)) continue;
			if (skipNames.indexOf(low) !== -1) continue;
			const full = path.join(dir, f);
			if (seen[full]) continue;
			seen[full] = true;
			let size = 0;
			try { size = fs.statSync(full).size; } catch (e) { continue; }
			if (size > 10 * 1024 * 1024) continue;
			let head = '';
			try {
				const fd = fs.openSync(full, 'r');
				const buf = Buffer.alloc(Math.min(size, 4096));
				fs.readSync(fd, buf, 0, buf.length, 0);
				fs.closeSync(fd);
				head = buf.toString('utf8');
			} catch (e) { continue; }
			let type = '';
			if (head.slice(0, 2) === 'PK') continue; // Р°СЂС…РёРІ вЂ” РІРѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ РѕС‚РґРµР»СЊРЅРѕР№ РєРЅРѕРїРєРѕР№
			if (/#EXTM3U|#EXTINF/i.test(head)) type = tStr('РїР»РµР№Р»РёСЃС‚ M3U');
			else {
				let j = null;
				try { j = JSON.parse(fs.readFileSync(full, 'utf8')); } catch (e) {}
				if (j && j.format === 'radio-importer-data') type = tStr('РЅР°С€ СЌРєСЃРїРѕСЂС‚ (РєР°С‚РµРіРѕСЂРёРё РїСЂРёРјРµРЅСЏС‚СЃСЏ СЃР°РјРё)');
				else if (j) type = tStr('JSON (РЅРµРёР·РІРµСЃС‚РЅС‹Р№ С„РѕСЂРјР°С‚)');
				else if (/https?:\/\//i.test(head)) type = tStr('СЃРїРёСЃРѕРє СЃСЃС‹Р»РѕРє');
				else continue;
			}
			out.push({ path: full, label: f + ' вЂ” ' + type + ' вЂ” ' + Math.round(size / 1024) + tStr(' РљР‘') });
		}
	}
	out.sort(function (a, b) { return a.path < b.path ? -1 : 1; });
	return out.slice(0, 50);
};

// РРјРїРѕСЂС‚ РІС‹Р±СЂР°РЅРЅРѕРіРѕ С„Р°Р№Р»Р°: С‡РёС‚Р°РµРј Рё РѕС‚РґР°С‘Рј РІ РѕР±С‰РёР№ РєРѕРЅРІРµР№РµСЂ savePlaylist.
// РџСѓС‚СЊ РѕРіСЂР°РЅРёС‡РµРЅ /mnt, /data, /home Рё РїР°РїРєРѕР№ РїР»Р°РіРёРЅР°
RadioForMe.prototype.importFileSave = function (payload) {
	const self = this;
	const defer = libQ.defer();
	try {
		const p = String(self.plainValue(payload && payload.import_file) || '').trim();
		if (!p) { self.toast('error', tStr('Р¤Р°Р№Р» РЅРµ РІС‹Р±СЂР°РЅ')); defer.resolve({}); return defer.promise; }
		const okRoot = ['/mnt/', '/data/', '/home/'];
		const allowed = okRoot.some(function (r) { return p.indexOf(r) === 0; }) || p.indexOf(__dirname) === 0;
		if (!allowed) { self.toast('error', tStr('РќРµРґРѕРїСѓСЃС‚РёРјС‹Р№ РїСѓС‚СЊ С„Р°Р№Р»Р°')); defer.resolve({}); return defer.promise; }
		let buf;
		try { buf = fs.readFileSync(p); } catch (e) {
			self.toast('error', tStr('Р¤Р°Р№Р» РЅРµ С‡РёС‚Р°РµС‚СЃСЏ: ') + e.message);
			defer.resolve({});
			return defer.promise;
		}
		if (buf.slice(0, 2).toString('latin1') === 'PK') {
			self.toast('info', tStr('Р­С‚Рѕ Р°СЂС…РёРІ Р±РёР±Р»РёРѕС‚РµРєРё вЂ” РёСЃРїРѕР»СЊР·СѓР№С‚Рµ РєРЅРѕРїРєСѓ В«Р’РѕСЃСЃС‚Р°РЅРѕРІРёС‚СЊВ» РІ СЃРµРєС†РёРё В«Р’РѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ РёР· Р°СЂС…РёРІР°В»'));
			defer.resolve({});
			return defer.promise;
		}
		const content = buf.toString('utf8').trim();
		if (!content) { self.toast('error', tStr('Р¤Р°Р№Р» РїСѓСЃС‚РѕР№')); defer.resolve({}); return defer.promise; }
		if (content.indexOf('#RFM-DATA:') !== -1) {
			self.toast('info', tStr('РќР°Р№РґРµРЅ РїР»РµР№Р»РёСЃС‚ РЅР°С€РµРіРѕ С„РѕСЂРјР°С‚Р° вЂ” РєР°С‚РµРіРѕСЂРёРё Рё Р»РѕРіРѕС‚РёРїС‹ РїСЂРёРјРµРЅСЏС‚СЃСЏ Р°РІС‚РѕРјР°С‚РёС‡РµСЃРєРё'));
		}
		self.logger.info('[radio-for-me] РёРјРїРѕСЂС‚ СЃ РЅРѕСЃРёС‚РµР»СЏ: ' + p);
		self.savePlaylist({ playlist_content: content });
		defer.resolve({});
	} catch (e) {
		self.logger.error('[radio-for-me] importFileSave: ' + e.stack);
		self.toast('error', tStr('РћС€РёР±РєР° РёРјРїРѕСЂС‚Р° С„Р°Р№Р»Р°'));
		defer.reject(e);
	}
	return defer.promise;
};

RadioForMe.prototype.exportList = function () {
	const self = this;
	try {
		let current = [];
		try {
			const arr = JSON.parse(fs.readFileSync(FAVOURITES_FILE, 'utf8'));
			if (Array.isArray(arr)) current = arr;
		} catch (e) {}

		if (!current.length) {
			self.commandRouter.pushToastMessage('error', tStr('РРјРїРѕСЂС‚ СЂР°РґРёРѕ'), tStr('РЎРїРёСЃРѕРє В«РњРћР Р РђР”РРћВ» РїСѓСЃС‚ вЂ” СЌРєСЃРїРѕСЂС‚РёСЂРѕРІР°С‚СЊ РЅРµС‡РµРіРѕ'));
			return;
		}

		// Р Р°СЃС€РёСЂРµРЅРЅС‹Рµ РґР°РЅРЅС‹Рµ: РєР°С‚РµРіРѕСЂРёРё, Р»РѕРіРѕС‚РёРїС‹ Рё СЂРµР·РµСЂРІС‹ РїРѕ Р»СЋР±РѕРјСѓ uri РіСЂСѓРїРїС‹
		const extended = readDataFile();
		// v2.0.9: Р±РёР±Р»РёРѕС‚РµРєР° вЂ” РґР»СЏ categoryOf Рё РєР°СЂС‚РёРЅРѕРє РєР°С‚РµРіРѕСЂРёР№
		const lib = self.loadData();

		const byUri = {};
		for (const s of extended.stations) {
			if (!s || !s.uri) continue;
			byUri[String(s.uri).trim()] = s;
			if (Array.isArray(s.alternates)) {
				for (const a of s.alternates) byUri[String(a).trim()] = s;
			}
		}
		// v2.0.9: РєР°С‚РµРіРѕСЂРёСЏ СЌРєСЃРїРѕСЂС‚Р° вЂ” С‚Р° Р¶Рµ С†РµРїРѕС‡РєР°, С‡С‚Рѕ Рё РІ РёРЅС‚РµСЂС„РµР№СЃРµ:
		// categoryOf(uri, lib): РР—РћР›РЇРўРћР  РёР· Р±РёР±Р»РёРѕС‚РµРєРё, Р·Р°С‚РµРј СЂСѓС‡РЅС‹Рµ РЅР°Р·РЅР°С‡РµРЅРёСЏ
		// (config.json, РєР»СЋС‡Рё cat_<hash>), Р·Р°С‚РµРј РєР°СЂС‚Р° Рё Р·Р°РїРёСЃРё Р±РёР±Р»РёРѕС‚РµРєРё;
		// Р·Р°РїР°СЃРЅРѕР№ РёСЃС‚РѕС‡РЅРёРє вЂ” stations-data.json (РєР°С‚РµРіРѕСЂРёСЏ РёР· РёРјРїРѕСЂС‚Р°)
		const idToLabel = {};
		(lib.categories || []).forEach(function (c) { if (c && c.id) idToLabel[String(c.id)] = String(c.label || c.id); });
		const imgByLabel = {};
		for (const c of extended.categories) {
			if (c && c.label && (c.image || c.catlogo)) imgByLabel[String(c.label)] = c.image || c.catlogo;
		}
		(lib.categories || []).forEach(function (c) {
			if (!c || !c.id || imgByLabel[String(c.label || c.id)]) return;
			const imgs = (lib.catImages && typeof lib.catImages === 'object') ? lib.catImages : {};
			const f = imgs[String(c.id)];
			if (f) {
				const clean = String(f).trim().replace(/[^a-zA-Z0-9._-]/g, '');
				if (clean && clean.indexOf('.') !== -1) imgByLabel[String(c.label || c.id)] = '/albumart?sourceicon=music_service/radio-for-me/images/' + clean;
			}
		});
		const catOfStation = function (uri, ext) {
			const cid = self.categoryOf(uri, lib) || '';
			let label = '';
			if (cid === QUARANTINE_CAT_ID) label = QUARANTINE_CAT;
			else if (cid) label = idToLabel[cid] || cid;
			return label || (ext.category || '');
		};

		const usedCats = [];
		const usedCatsSet = {};
		const stations = current.map(function (s) {
			const uri = String(s.uri).trim();
			const ext = byUri[uri] || {};
			const primary = ext.uri || uri; // С‚РµРєСѓС‰РёР№ Р°РґСЂРµСЃ РјРѕР¶РµС‚ Р±С‹С‚СЊ СЂРµР·РµСЂРІРѕРј вЂ” СЌРєСЃРїРѕСЂС‚РёСЂСѓРµРј РїРµСЂРІРёС‡РЅС‹Р№
			const rec = {
				name: s.name || s.title || primary,
				uri: primary,
				category: catOfStation(uri, ext) // v2.0.9: РїРѕР»РЅР°СЏ С†РµРїРѕС‡РєР° categoryOf
			};
			if (Array.isArray(ext.alternates) && ext.alternates.length) rec.alternates = ext.alternates;
			if (ext.logo) rec.logo = ext.logo;
			if (ext.origCategory) rec.origCategory = ext.origCategory;
			if (ext.origLabCat) rec.origLabCat = ext.origLabCat;
			if (ext.quarantinedAt) rec.quarantinedAt = ext.quarantinedAt;
			if (typeof ext.attempts === 'number') rec.attempts = ext.attempts;
			if (rec.category && !usedCatsSet[rec.category]) {
				usedCatsSet[rec.category] = true;
				const c = { id: rec.category, label: rec.category };
				if (imgByLabel[rec.category]) c.image = imgByLabel[rec.category]; // v2.0.9: РєР°СЂС‚РёРЅРєРё РёР· Р±РёР±Р»РёРѕС‚РµРєРё Рё stations-data
				usedCats.push(c);
			}
			return rec;
		});

		let quarCount = 0;
		for (const r of stations) {
			if (r.category === QUARANTINE_CAT) quarCount++;
		}

		const payload = {
			format: 'radio-importer-data',
			version: 1,
			categories: usedCats,
			stations: stations
		};
		fs.writeFileSync(EXPORT_FILE, JSON.stringify(payload, null, 2) + '\n');
		// v1.6: СЂСЏРґРѕРј СЃ JSON вЂ” РїР»РµР№Р»РёСЃС‚ M3U СЃРѕ СЃС‚Р°РЅРґР°СЂС‚РЅС‹РјРё Р°С‚СЂРёР±СѓС‚Р°РјРё
		try {
			fs.writeFileSync(M3U_FILE, buildM3uExport(self, current, extended, self.loadData()));
		} catch (eM3u) {
			self.logger.error('[radio-for-me] exportM3u: ' + eM3u.message);
		}

		self.config.export_url = EXPORT_URL;
		self.config.archive_url = ARCHIVE_URL;
		try {
			fs.writeFileSync(path.join(__dirname, 'config.json'), JSON.stringify(self.config, null, 2) + '\n');
		} catch (e) {}

		// РђСЂС…РёРІ Р»РѕРіРѕС‚РёРїРѕРІ: РІР°Р¶РЅР°СЏ С‡Р°СЃС‚СЊ, РЅРѕ РЅРµ РїРѕРІРѕРґ СЂРѕРЅСЏС‚СЊ СЌРєСЃРїРѕСЂС‚ СЃРїРёСЃРєР°
		let archiveNote = '';
		try {
			const arch = createImagesArchive();
			if (arch) {
				archiveNote = tStr('. РђСЂС…РёРІ Р»РѕРіРѕС‚РёРїРѕРІ: ') + arch.count + tStr(' С„Р°Р№Р»РѕРІ, ') + Math.round(arch.size / 1024) + ' РљР‘' + ((arch.usbCopied || arch.usbFailed) ? tStr('. РљРѕРїРёСЏ Р°СЂС…РёРІР° РЅР° С„Р»РµС€РєР°С…: Р·Р°РїРёСЃР°РЅРѕ ') + arch.usbCopied + (arch.usbFailed ? tStr(', РЅРµ СѓРґР°Р»РѕСЃСЊ: ') + arch.usbFailed : '') : '');
			} else {
				archiveNote = tStr('. РђСЂС…РёРІ Р»РѕРіРѕС‚РёРїРѕРІ РЅРµ СЃРѕР·РґР°РЅ: РїР°РїРєР° images РЅРµ РЅР°Р№РґРµРЅР°');
			}
		} catch (e) {
			self.logger.error('[radio-for-me] РѕС€РёР±РєР° СЃРѕР·РґР°РЅРёСЏ Р°СЂС…РёРІР°: ' + e.message);
			archiveNote = tStr('. РђСЂС…РёРІ Р»РѕРіРѕС‚РёРїРѕРІ РЅРµ СЃРѕР·РґР°РЅ (РїРѕРґСЂРѕР±РЅРѕСЃС‚Рё РІ Р¶СѓСЂРЅР°Р»Рµ)');
		}

		self.commandRouter.pushToastMessage('success', tStr('Р­РєСЃРїРѕСЂС‚ РіРѕС‚РѕРІ'),
			tStr('РЎС‚Р°РЅС†РёР№: ') + stations.length + (quarCount ? tStr(' (РІ РР—РћР›РЇРўРћР Р•: ') + quarCount + ')' : '') +
			tStr(', РєР°С‚РµРіРѕСЂРёР№: ') + usedCats.length + archiveNote +
			tStr('. РЎСЃС‹Р»РєРё вЂ” РІ РїРѕР»СЏС… СЃРµРєС†РёРё В«Р­РєСЃРїРѕСЂС‚В» (РѕР±РЅРѕРІРёС‚Рµ СЃС‚СЂР°РЅРёС†Сѓ, РµСЃР»Рё РїРѕР»СЏ РїСѓСЃС‚С‹Рµ)'),
			null, 86400000);
	} catch (e) {
		self.commandRouter.pushToastMessage('error', tStr('РРјРїРѕСЂС‚ СЂР°РґРёРѕ'), tStr('РћС€РёР±РєР°: ') + e.message);
	}
};

// === Р’РѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ СЂР°РґРёРѕ-Р±РёР±Р»РёРѕС‚РµРєРё РёР· Р°СЂС…РёРІР° ===
// v1.7.11: СЃРµРєС†РёСЏ В«Р’РѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ РёР· Р°СЂС…РёРІР°В» вЂ” РёСЃС‚РѕС‡РЅРёРє РІС‹Р±РёСЂР°РµС‚СЃСЏ РІ РІС‹РїР°РґР°СЋС‰РµРј
// СЃРїРёСЃРєРµ. РСЃС‚РѕС‡РЅРёРєРё: РЅР°СЃС‚РѕСЏС‰РёРµ USB-РЅРѕСЃРёС‚РµР»Рё (РїРѕ /proc/mounts) Рё РїР°РїРєРё Volumio,
// РІ СЃРїРёСЃРєРµ вЂ” С‚РѕР»СЊРєРѕ С‚Рµ, РіРґРµ РЅР°Р№РґРµРЅ В«СЃРІРѕР№В» ZIP (РјР°РЅРёС„РµСЃС‚), СЃ РґР°С‚Р°РјРё СЃРЅРёРјРєРѕРІ.
// РљРЅРѕРїРєР° В«РџРѕРёСЃРєВ» РїРµСЂРµСЃРєР°РЅРёСЂСѓРµС‚ Рё РѕР±РЅРѕРІР»СЏРµС‚ РЅР°СЃС‚СЂРѕР№РєРё. png РєРѕРїРёСЂСѓСЋС‚СЃСЏ РёР· РєРѕСЂРЅСЏ
// РІС‹Р±СЂР°РЅРЅРѕРіРѕ USB-РёСЃС‚РѕС‡РЅРёРєР° (СЃСѓС‰РµСЃС‚РІСѓСЋС‰РёРµ РёРјРµРЅР° РЅРµ Р·Р°РјРµРЅСЏСЋС‚СЃСЏ).
// РС‚РѕРіРё СЌРєСЃРїРѕСЂС‚Р° Рё РІРѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёСЏ вЂ” РІ restore-report.txt РІ РїР°РїРєРµ РїР»Р°РіРёРЅР°.

RadioForMe.prototype.usbMountDirs = function () {
    const out = [];
    const seen = {};
    try {
        const rows = fs.readFileSync('/proc/mounts', 'utf8').split('\n');
        for (const row of rows) {
            const parts = String(row).trim().split(/\s+/);
            if (parts.length < 3) continue;
            const dev = parts[0];
            const mp = parts[1];
            if (!/^\/dev\/sd[a-z]+[0-9]+$/.test(dev)) continue;
            if (mp !== '/media' && String(mp).indexOf('/media/') !== 0 &&
                mp !== '/mnt' && String(mp).indexOf('/mnt/') !== 0) continue;
            if (seen[mp]) continue;
            seen[mp] = true;
            out.push(mp);
        }
    } catch (e) {}
    return out;
};

// v1.7.11: Р»С‘РіРєРёР№ С‡РёС‚Р°С‚РµР»СЊ РјР°РЅРёС„РµСЃС‚Р° вЂ” EOCD Рё С†РµРЅС‚СЂР°Р»СЊРЅС‹Р№ РєР°С‚Р°Р»РѕРі ZIP,
// СЃР°Рј Р°СЂС…РёРІ С†РµР»РёРєРѕРј РЅРµ С‡РёС‚Р°РµС‚СЃСЏ. Р’РѕР·РІСЂР°С‰Р°РµС‚ {ok, created} РёР»Рё null.
function readZipManifestFile(fullPath) {
    let fd = null;
    try {
        const size = fs.statSync(fullPath).size;
        if (size < 200) return null;
        fd = fs.openSync(fullPath, 'r');
        const tailLen = Math.min(size, 65557);
        const tail = Buffer.alloc(tailLen);
        fs.readSync(fd, tail, 0, tailLen, size - tailLen);
        let eocd = -1;
        for (let i = tail.length - 22; i >= 0; i--) {
            if (tail[i] === 0x50 && tail[i + 1] === 0x4b && tail[i + 2] === 0x05 && tail[i + 3] === 0x06) { eocd = i; break; }
        }
        if (eocd < 0) return null;
        const cdSize = tail.readUInt32LE(eocd + 12);
        const cdOff = tail.readUInt32LE(eocd + 16);
        if (!cdSize || cdOff + cdSize > size || cdSize > 10485760) return null;
        const cd = Buffer.alloc(cdSize);
        fs.readSync(fd, cd, 0, cdSize, cdOff);
        let pos = 0;
        while (pos + 46 <= cd.length) {
            if (cd.readUInt32LE(pos) !== 0x02014b50) break;
            const method = cd.readUInt16LE(pos + 10);
            const compSize = cd.readUInt32LE(pos + 20);
            const nameLen = cd.readUInt16LE(pos + 28);
            const extraLen = cd.readUInt16LE(pos + 30);
            const commLen = cd.readUInt16LE(pos + 32);
            const lho = cd.readUInt32LE(pos + 42);
            const name = cd.toString('utf8', pos + 46, pos + 46 + nameLen);
            if (name === 'manifest.json') {
                const lh = Buffer.alloc(30);
                fs.readSync(fd, lh, 0, 30, lho);
                if (lh.readUInt32LE(0) !== 0x04034b50) return null;
                const dataOff = lho + 30 + lh.readUInt16LE(26) + lh.readUInt16LE(28);
                const data = Buffer.alloc(compSize);
                if (compSize > 0) fs.readSync(fd, data, 0, compSize, dataOff);
                let raw = data;
                if (method === 8) {
                    try { raw = zlib.inflateRawSync(data); } catch (eI) { return null; }
                } else if (method !== 0) return null;
                try {
                    const man = JSON.parse(raw.toString('utf8'));
                    if (man && man.format === 'radio-for-me-archive') {
                        return { ok: true, created: man.created ? new Date(man.created).getTime() : 0 };
                    }
                } catch (e2) {}
                return { ok: false, created: 0 };
            }
            pos += 46 + nameLen + extraLen + commLen;
        }
        return null;
    } catch (e) {
        return null;
    } finally {
        if (fd !== null) { try { fs.closeSync(fd); } catch (e) {} }
    }
}

// С‡РёС‚Р°РµС‚ manifest.json РёР· Р±СѓС„РµСЂР° (РґР»СЏ СЃРѕРІРјРµСЃС‚РёРјРѕСЃС‚Рё СЃ РїСЂРµР¶РЅРёРјРё РІС‹Р·РѕРІР°РјРё)
function readZipManifest(buf) {
    try {
        const entries = readZipEntries(buf);
        if (!entries) return null;
        for (const e of entries) {
            if (e.name !== 'manifest.json') continue;
            try {
                const man = JSON.parse(e.data.toString('utf8'));
                if (man && man.format === 'radio-for-me-archive') {
                    return { ok: true, created: man.created ? new Date(man.created).getTime() : 0 };
                }
                return { ok: false, created: 0 };
            } catch (e2) {
                return { ok: false, created: 0 };
            }
        }
    } catch (e) {}
    return { ok: false, created: 0 };
}

// Р”Рґ.РњРњ С‡С‡:РјРј РґР»СЏ РїРѕРґРїРёСЃРµР№ РёСЃС‚РѕС‡РЅРёРєРѕРІ
RadioForMe.prototype.fmtDate = function (ts) {
    try {
        const d = new Date(ts);
        const p = function (x) { return (x < 10 ? '0' : '') + x; };
        return p(d.getDate()) + '.' + p(d.getMonth() + 1) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
    } catch (e) { return ''; }
};

// РЎРєР°РЅ РїР°РїРєРё: В«СЃРІРѕРёВ» ZIP, СЃР°РјС‹Р№ СЃРІРµР¶РёР№ РїРѕ РјР°РЅРёС„РµСЃС‚Сѓ
RadioForMe.prototype.scanDirArchives = function (dir) {
    const res = { count: 0, best: null, bestDate: -1 };
    let names = [];
    try { names = fs.readdirSync(dir); } catch (e) { return res; }
    for (let i = 0; i < names.length; i++) {
        const f = names[i];
        if (String(f).toLowerCase().slice(-4) !== '.zip') continue;
        const full = path.join(dir, f);
        let st = null;
        try { st = fs.statSync(full); } catch (e) { continue; }
        if (!st.isFile() || st.size <= 22) continue;
        let man = null;
        try { man = readZipManifestFile(full); } catch (e) { man = null; }
        if (!man || !man.ok) continue;
        res.count++;
        if (man.created > res.bestDate) { res.bestDate = man.created; res.best = full; }
    }
    return res;
};

// РЎРїРёСЃРѕРє РёСЃС‚РѕС‡РЅРёРєРѕРІ СЃ Р°СЂС…РёРІР°РјРё: USB-РЅРѕСЃРёС‚РµР»Рё + РїР°РїРєРё Volumio
RadioForMe.prototype.scanArchiveSources = function () {
    const out = [];
    const usbs = this.usbMountDirs();
    for (let i = 0; i < usbs.length; i++) {
        const d = usbs[i];
        const r = this.scanDirArchives(d);
        if (!r.best) continue;
        let label = path.basename(d) + tStr(' вЂ” Р°СЂС…РёРІ РѕС‚ ') + this.fmtDate(r.bestDate);
        if (r.count > 1) label = path.basename(d) + tStr(' вЂ” Р°СЂС…РёРІРѕРІ: ') + r.count + tStr(', СЃРІРµР¶РёР№ РѕС‚ ') + this.fmtDate(r.bestDate);
        out.push({ id: 'usb|' + d, kind: 'usb', dir: d, label: label, file: r.best, created: r.bestDate, count: r.count });
    }
    const vols = [['/home/volumio', 'Volumio (/home/volumio)'], [__dirname, tStr('Volumio (РїР°РїРєР° РїР»Р°РіРёРЅР°)')]];
    for (let j = 0; j < vols.length; j++) {
        const r = this.scanDirArchives(vols[j][0]);
        if (!r.best) continue;
        let label = vols[j][1] + tStr(' вЂ” Р°СЂС…РёРІ РѕС‚ ') + this.fmtDate(r.bestDate);
        if (r.count > 1) label = vols[j][1] + tStr(' вЂ” Р°СЂС…РёРІРѕРІ: ') + r.count + tStr(', СЃРІРµР¶РёР№ РѕС‚ ') + this.fmtDate(r.bestDate);
        out.push({ id: 'vol|' + vols[j][0], kind: 'volumio', dir: vols[j][0], label: label, file: r.best, created: r.bestDate, count: r.count });
    }
    return out;
};

// v1.7.11: РєРЅРѕРїРєР° В«РџРѕРёСЃРєВ» вЂ” РїРµСЂРµСЃРєР°РЅРёСЂРѕРІР°С‚СЊ РЅРѕСЃРёС‚РµР»Рё Рё РѕР±РЅРѕРІРёС‚СЊ РЅР°СЃС‚СЂРѕР№РєРё
RadioForMe.prototype.rescanArchiveSources = function () {
    const self = this;
    const defer = libQ.defer();
    try {
        const n = self.scanArchiveSources().length;
        let refreshed = false;
        try {
            if (typeof self.commandRouter.refreshUIConfiguration === 'function') {
                self.commandRouter.refreshUIConfiguration();
                refreshed = true;
            }
        } catch (eR) {}
        self.toast('success', tStr('РџРѕРёСЃРє Р·Р°РІРµСЂС€С‘РЅ: РёСЃС‚РѕС‡РЅРёРєРѕРІ СЃ Р°СЂС…РёРІР°РјРё вЂ” ') + n + tStr('. РћР±РЅРѕРІРёС‚Рµ СЃС‚СЂР°РЅРёС†Сѓ (F5), С‡С‚РѕР±С‹ РЅРѕРІС‹Рµ РёСЃС‚РѕС‡РЅРёРєРё РїРѕСЏРІРёР»РёСЃСЊ РІ СЃРїРёСЃРєРµ'));
        self.logger.info('[radio-for-me] РџРѕРёСЃРє РёСЃС‚РѕС‡РЅРёРєРѕРІ: РЅР°Р№РґРµРЅРѕ ' + n);
        defer.resolve({});
    } catch (e) {
        self.logger.error('[radio-for-me] rescanArchiveSources: ' + e.stack);
        self.toast('error', tStr('РћС€РёР±РєР° РїРѕРёСЃРєР° РёСЃС‚РѕС‡РЅРёРєРѕРІ'));
        defer.reject(e);
    }
    return defer.promise;
};

// png РёР· РєРѕСЂРЅСЏ РѕРґРЅРѕРіРѕ РЅРѕСЃРёС‚РµР»СЏ -> images/, СЃСѓС‰РµСЃС‚РІСѓСЋС‰РёРµ РёРјРµРЅР° РїСЂРѕРїСѓСЃРєР°РµРј
RadioForMe.prototype.copyPngFromDir = function (dir) {
    let copied = 0, skipped = 0;
    try { fs.mkdirSync(IMAGES_DIR, { recursive: true }); } catch (e) {}
    let names = [];
    try { names = fs.readdirSync(dir); } catch (e) { return { copied: copied, skipped: skipped }; }
    for (let i = 0; i < names.length; i++) {
        const n = names[i];
        if (String(n).toLowerCase().slice(-4) !== '.png') continue;
        const srcFile = path.join(dir, n);
        try { if (!fs.statSync(srcFile).isFile()) continue; } catch (e) { continue; }
        const dest = path.join(IMAGES_DIR, n);
        try {
            if (fs.existsSync(dest)) { skipped++; continue; }
            // v1.7.10: Р·Р°РїРёСЃС‹РІР°РµРј СЃРѕРґРµСЂР¶РёРјС‹Рј вЂ” FAT/exFAT РЅРµ РґРµСЂР¶РёС‚ РјРµС‚Р°РґР°РЅРЅС‹Рµ
            fs.writeFileSync(dest, fs.readFileSync(srcFile));
            copied++;
            this.logger.info('[radio-for-me] png СЃ РЅРѕСЃРёС‚РµР»СЏ СЃРєРѕРїРёСЂРѕРІР°РЅ: ' + n);
        } catch (e) {}
    }
    return { copied: copied, skipped: skipped };
};

RadioForMe.prototype.restoreLibrary = function (payload) {
    const self = this;
    try {
        const sources = self.scanArchiveSources();
        let sel = '';
        try {
            if (payload && payload.rl_restore_source !== undefined) sel = String(self.plainValue(payload.rl_restore_source) || '');
        } catch (eP) {}
        if (!sel) {
            try { sel = String(self.readConfig().restore_source_id || ''); } catch (eC) {}
        }
        let pick = null;
        for (let i = 0; i < sources.length; i++) {
            if (sources[i].id === sel) { pick = sources[i]; break; }
        }

        if (!pick) {
            let msg;
            if (sel) msg = tStr('Р’С‹Р±СЂР°РЅРЅС‹Р№ РёСЃС‚РѕС‡РЅРёРє РЅРµРґРѕСЃС‚СѓРїРµРЅ: РЅРѕСЃРёС‚РµР»СЊ РІС‹РґРµСЂРЅСѓС‚ РёР»Рё Р°СЂС…РёРІ СѓРґР°Р»С‘РЅ. РќР°Р¶РјРёС‚Рµ В«РџРѕРёСЃРєВ» Рё РІС‹Р±РµСЂРёС‚Рµ РёСЃС‚РѕС‡РЅРёРє Р·Р°РЅРѕРІРѕ');
            else if (sources.length) msg = tStr('Р’С‹Р±РµСЂРёС‚Рµ РёСЃС‚РѕС‡РЅРёРє Р°СЂС…РёРІР° РІ РІС‹РїР°РґР°СЋС‰РµРј СЃРїРёСЃРєРµ Рё РЅР°Р¶РјРёС‚Рµ В«Р’РѕСЃСЃС‚Р°РЅРѕРІРёС‚СЊВ»');
            else msg = tStr('РќР°С€ Р°СЂС…РёРІ РЅРµ РЅР°Р№РґРµРЅ: РІСЃС‚Р°РІСЊС‚Рµ USB-РЅРѕСЃРёС‚РµР»СЊ СЃ Р°СЂС…РёРІРѕРј Рё РЅР°Р¶РјРёС‚Рµ В«РџРѕРёСЃРєВ»');
            self.toast('error', msg);
            try {
                fs.appendFileSync(path.join(__dirname, 'restore-report.txt'),
                    '=== Р’РѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ ' + new Date().toISOString() + ' ===\nРћС‚РєР°Р·: ' + msg + '\n\n');
            } catch (eRep) {}
            return;
        }

        // png РёР· РєРѕСЂРЅСЏ РІС‹Р±СЂР°РЅРЅРѕРіРѕ РЅРѕСЃРёС‚РµР»СЏ (С‚РѕР»СЊРєРѕ USB-РёСЃС‚РѕС‡РЅРёРєРё)
        let pngNote = '';
        if (pick.kind === 'usb') {
            try {
                const r = self.copyPngFromDir(pick.dir);
                if (r.copied || r.skipped) pngNote = ' Р›РѕРіРѕС‚РёРїРѕРІ СЃ РЅРѕСЃРёС‚РµР»СЏ: СЃРєРѕРїРёСЂРѕРІР°РЅРѕ ' + r.copied + ', РїСЂРѕРїСѓС‰РµРЅРѕ ' + r.skipped + '.';
            } catch (ePng) {
                self.logger.error('[radio-for-me] copyPngFromDir: ' + ePng.message);
            }
        }

        // Р·Р°РїРѕРјРёРЅР°РµРј РІС‹Р±РѕСЂ РёСЃС‚РѕС‡РЅРёРєР° РґР»СЏ СЃР»РµРґСѓСЋС‰РёС… РѕС‚РєСЂС‹С‚РёР№ РЅР°СЃС‚СЂРѕРµРє
        try {
            const f = self.commandRouter.pluginManager.getConfigurationFile(self.context, 'config.json');
            let cfg = {};
            try { cfg = JSON.parse(fs.readFileSync(f, 'utf8') || '{}'); } catch (e) {}
            cfg.restore_source_id = pick.id;
            fs.writeFileSync(f, JSON.stringify(cfg, null, 2) + '\n');
        } catch (eCfg) {}

        // v1.7.11: РѕС‚С‡С‘С‚ РІ restore-report.txt
        try {
            const lines = [];
            lines.push('=== Р’РѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ ' + new Date().toISOString() + ' ===');
            lines.push('РСЃС‚РѕС‡РЅРёРє: ' + pick.label);
            lines.push('РђСЂС…РёРІ: ' + pick.file + ' (СЃРѕР·РґР°РЅ ' + new Date(pick.created).toISOString() + ', СЃРІРѕРёС… Р°СЂС…РёРІРѕРІ РІ РёСЃС‚РѕС‡РЅРёРєРµ: ' + pick.count + ')');
            if (pngNote) lines.push(pngNote.trim());
            lines.push('');
            fs.appendFileSync(path.join(__dirname, 'restore-report.txt'), lines.join('\n') + '\n');
        } catch (eRep) {}

        self.doRestore(pick.file, pngNote);
    } catch (e) {
        self.commandRouter.pushToastMessage('error', tStr('Р’РѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ'), tStr('РћС€РёР±РєР°: ') + e.message);
    }
};





// РћР±С‰Р°СЏ СЂР°СЃРїР°РєРѕРІРєР°: РїСѓС‚СЊ Рє ZIP в†’ Р»РѕРіРѕС‚РёРїС‹ РІ images, РґР°РЅРЅС‹Рµ РІ РєРѕСЂРµРЅСЊ Р±РёР±Р»РёРѕС‚РµРєРё
RadioForMe.prototype.doRestore = function (zipPath, pngNote) {
	const self = this;
	try {
		const buf = fs.readFileSync(zipPath);
		const entries = readZipEntries(buf);
		if (!entries || !entries.length) {
			self.commandRouter.pushToastMessage('error', tStr('Р’РѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ'),
				tStr('Р¤Р°Р№Р» ') + zipPath + tStr(' РЅРµ С‡РёС‚Р°РµС‚СЃСЏ РєР°Рє ZIP (РїРѕРІСЂРµР¶РґС‘РЅ РёР»Рё РЅРµСЃС‚Р°РЅРґР°СЂС‚РЅС‹Р№)'), null, 86400000);
			return;
		}

		const imagesDir = IMAGES_DIR;
		fs.mkdirSync(imagesDir, { recursive: true });

		let imgs = 0, jsons = 0, skipped = 0, nativeRestored = false, freshNote = '';

		// v1.5.1: РєРѕРЅС‚СЂРѕР»СЊ СЃРІРµР¶РµСЃС‚Рё. Р•СЃР»Рё Р°СЂС…РёРІ СЃС‚Р°СЂРµРµ С‚РµРєСѓС‰РёС… С„Р°Р№Р»РѕРІ РґР°РЅРЅС‹С… вЂ”
		// РїСЂРµРґСѓРїСЂРµР¶РґР°РµРј РІ С‚РѕСЃС‚Рµ: РјРѕР»С‡Р° Р·Р°С‚РёСЂР°С‚СЊ СЃРІРµР¶РёРµ РґР°РЅРЅС‹Рµ РЅРµР»СЊР·СЏ
		for (const e of entries) {
			if (e.name !== 'manifest.json') continue;
			try {
				const man = JSON.parse(e.data.toString('utf8'));
				if (man && man.created) {
					const archDate = new Date(man.created).getTime();
					let cur = 0;
					for (const f of [STATIONS_FILE, DATA_FILE]) {
						try { const mt = fs.statSync(f).mtimeMs; if (mt > cur) cur = mt; } catch (e2) {}
					}
					if (cur && archDate < cur) {
						freshNote = tStr(' Р’РќРРњРђРќРР•: Р°СЂС…РёРІ СЃС‚Р°СЂРµРµ С‚РµРєСѓС‰РёС… РґР°РЅРЅС‹С… (Р°СЂС…РёРІ РѕС‚ ') +
							new Date(archDate).toLocaleString('ru-RU') + ').';
					}
				}
			} catch (e2) {}
			break;
		}

		for (const e of entries) {
			// Р‘РµР·РѕРїР°СЃРЅРѕСЃС‚СЊ: РїСЂРёРЅРёРјР°РµРј С‚РѕР»СЊРєРѕ РёРјРµРЅР° РёР· Р±РµР»РѕРіРѕ СЃРїРёСЃРєР°, РЅРёРєР°РєРёС… РїСѓС‚РµР№ РЅР°СЂСѓР¶Сѓ
			if (e.method !== 0) { skipped++; continue; }
			if (/^images\/[^/\\]+$/.test(e.name)) {
				const fileName = e.name.slice('images/'.length);
				fs.writeFileSync(path.join(imagesDir, fileName), e.data);
				imgs++;
			} else if (['stations.json', 'spb.json', 'stations-data.json', 'config.json', 'export-my-radio.json', 'manifest.json'].indexOf(e.name) !== -1) {
				const dest = path.join(__dirname, e.name);
				try {
					if (fs.existsSync(dest)) fs.writeFileSync(dest + '.bak', fs.readFileSync(dest));
				} catch (e2) {}
				fs.writeFileSync(dest, e.data);
				jsons++;
			} else if (e.name === 'native-my-web-radio.json') {
				// v1.5.1: РЅР°С‚РёРІРЅС‹Р№ СЃРїРёСЃРѕРє В«РњРћР Р РђР”РРћВ» вЂ” С‚Р° СЃР°РјР°СЏ РїСЂРёС‡РёРЅР°
				// В«РІРѕСЃСЃС‚Р°РЅРѕРІРёР», Р° СЃС‚Р°РЅС†РёР№ РЅРµС‚В». РџРёС€РµРј Р°С‚РѕРјР°СЂРЅРѕ: tmp -> rename
				try {
					if (fs.existsSync(FAVOURITES_FILE)) fs.writeFileSync(FAVOURITES_FILE + '.bak', fs.readFileSync(FAVOURITES_FILE));
				} catch (e2) {}
				fs.writeFileSync(FAVOURITES_FILE + '.tmp', e.data);
				fs.renameSync(FAVOURITES_FILE + '.tmp', FAVOURITES_FILE);
				self.saveNativeSnapshot();
				jsons++;
				nativeRestored = true;
			} else {
				skipped++;
			}
		}

		if (!imgs && !jsons) {
			self.commandRouter.pushToastMessage('error', tStr('Р’РѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ'),
				tStr('Р’ Р°СЂС…РёРІРµ РЅРµ РЅР°С€Р»РѕСЃСЊ РЅРё Р»РѕРіРѕС‚РёРїРѕРІ, РЅРё С„Р°Р№Р»РѕРІ РґР°РЅРЅС‹С… вЂ” СЌС‚Рѕ РЅРµ С‚РѕС‚ ZIP'), null, 86400000);
			return;
		}

		self.commandRouter.pushToastMessage('success', tStr('Р’РѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ Р·Р°РІРµСЂС€РµРЅРѕ'),
			tStr('РСЃС‚РѕС‡РЅРёРє: ') + zipPath + tStr('. Р›РѕРіРѕС‚РёРїРѕРІ Р·Р°РїРёСЃР°РЅРѕ: ') + imgs + tStr(', С„Р°Р№Р»РѕРІ РґР°РЅРЅС‹С…: ') + jsons +
			(nativeRestored ? tStr(', РЅР°С‚РёРІРЅС‹Р№ СЃРїРёСЃРѕРє В«РњРћР Р РђР”РРћВ» РІРѕСЃСЃС‚Р°РЅРѕРІР»РµРЅ') : '') +
			(skipped ? tStr(', РїСЂРѕРїСѓС‰РµРЅРѕ РїРѕСЃС‚РѕСЂРѕРЅРЅРёС… Р·Р°РїРёСЃРµР№: ') + skipped : '') +
			tStr('. РЎСѓС‰РµСЃС‚РІРѕРІР°РІС€РёРµ С„Р°Р№Р»С‹ РґР°РЅРЅС‹С… СЃРѕС…СЂР°РЅРµРЅС‹ СЃ СЃСѓС„С„РёРєСЃРѕРј .bak.') +
			(nativeRestored ? tStr(' РЎРїРёСЃРѕРє В«РњРћР Р РђР”РРћВ» РѕР±РЅРѕРІРёС‚СЃСЏ РїСЂРё СЃР»РµРґСѓСЋС‰РµРј РѕС‚РєСЂС‹С‚РёРё СЂР°Р·РґРµР»Р°; РµСЃР»Рё РЅРµ РѕР±РЅРѕРІРёР»СЃСЏ вЂ” РїРµСЂРµР·Р°РїСѓСЃС‚РёС‚Рµ Volumio РІ СЃРµРєС†РёРё В«РћР±СЃР»СѓР¶РёРІР°РЅРёРµВ».') : '') +
			freshNote + (pngNote || ''),
			null, 86400000);
	} catch (e) {
		self.commandRouter.pushToastMessage('error', tStr('Р’РѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ'), tStr('РћС€РёР±РєР°: ') + e.message);
	}
};

// === РЎР±РѕСЂРєР° ZIP Р±РµР· РІРЅРµС€РЅРёС… Р±РёР±Р»РёРѕС‚РµРє ===
// Р’РЅСѓС‚СЂСЊ РєР»Р°РґС‘Рј РІСЃСЋ РїР°РїРєСѓ images СЂР°РґРёРѕ-Р±РёР±Р»РёРѕС‚РµРєРё РїР»СЋСЃ stations.json Рё spb.json вЂ”
// СЌС‚Рѕ РїРѕР»РЅС‹Р№ СЃРЅРёРјРѕРє Р±РёР±Р»РёРѕС‚РµРєРё: РєР°СЂС‚РёРЅРєРё Р±РµР· РїСЂРёРІСЏР·РѕРє, РєР°Рє РјС‹ РІС‹СЏСЃРЅРёР»Рё, СЃР°РјРё РїРѕ СЃРµР±Рµ РјРµСЂС‚РІС‹.

function createImagesArchive() {
	const imagesDir = IMAGES_DIR;
	if (!fs.existsSync(imagesDir)) return null;

	const files = [];
	const names = fs.readdirSync(imagesDir);
	for (const n of names) {
		const full = path.join(imagesDir, n);
		try {
			if (!fs.statSync(full).isFile()) continue;
			files.push({ name: 'images/' + n, data: fs.readFileSync(full) });
		} catch (e) {}
	}

	// Р¤Р°Р№Р»С‹ РґР°РЅРЅС‹С… СЂР°РґРёРѕ-Р±РёР±Р»РёРѕС‚РµРєРё вЂ” РµСЃР»Рё РµСЃС‚СЊ
	for (const j of ['stations.json', 'spb.json']) {
		const full = path.join(__dirname, j);
		try {
			if (fs.existsSync(full)) files.push({ name: j, data: fs.readFileSync(full) });
		} catch (e) {}
	}

	if (!files.length) return null;

	// v1.5.1: РїРѕР»РЅС‹Р№ Р±СЌРєР°Рї вЂ” СЂР°СЃС€РёСЂРµРЅРЅС‹Рµ РґР°РЅРЅС‹Рµ (РєР°С‚РµРіРѕСЂРёРё), РЅР°СЃС‚СЂРѕР№РєРё,
	// СЌРєСЃРїРѕСЂС‚ Рё РЅР°С‚РёРІРЅС‹Р№ СЃРїРёСЃРѕРє В«РњРћР Р РђР”РРћВ». Р‘РµР· СЃРїРёСЃРєР° Р°СЂС…РёРІ Р±С‹Р» Р±С‹
	// В«Р±РёР±Р»РёРѕС‚РµРєРѕР№ Р±РµР· РїСѓР»СЊС‚Р°В»: РєР°С‚РµРіРѕСЂРёРё РЅР° РјРµСЃС‚Рµ, Р° СЃС‚Р°РЅС†РёР№ РІ СЃРїРёСЃРєРµ РЅРµС‚
	for (const j of ['stations-data.json', 'config.json', 'export-my-radio.json']) {
		const full = path.join(__dirname, j);
		try {
			if (fs.existsSync(full)) files.push({ name: j, data: fs.readFileSync(full) });
		} catch (e) {}
	}
	try {
		if (fs.existsSync(FAVOURITES_FILE)) {
			files.push({ name: 'native-my-web-radio.json', data: fs.readFileSync(FAVOURITES_FILE) });
		}
	} catch (e) {}

	// РњР°РЅРёС„РµСЃС‚: РґР°С‚Р°, СЃС‡С‘С‚С‡РёРєРё, РІРµСЂСЃРёСЏ С„РѕСЂРјР°С‚Р° вЂ” РїРѕ РЅРµРјСѓ doRestore
	// СѓР·РЅР°С‘С‚ В«СЃРІРѕР№В» Р°СЂС…РёРІ Рё СЃСЂР°РІРЅРёРІР°РµС‚ СЃРІРµР¶РµСЃС‚СЊ СЃ С‚РµРєСѓС‰РёРјРё РґР°РЅРЅС‹РјРё
	const man = { format: 'radio-for-me-archive', version: 1, created: new Date().toISOString() };
	try {
		const labTmp = JSON.parse(fs.readFileSync(path.join(__dirname, 'stations.json'), 'utf8'));
		if (labTmp && Array.isArray(labTmp.stations)) man.stations = labTmp.stations.length;
	} catch (e) {}
	try { man.stationsData = (readDataFile().stations || []).length; } catch (e) {}
	files.push({ name: 'manifest.json', data: Buffer.from(JSON.stringify(man, null, 2), 'utf8') });

	fs.writeFileSync(ARCHIVE_FILE, makeZip(files));
	// v1.7.8: СЃРІРµР¶РёР№ Р°СЂС…РёРІ СЃСЂР°Р·Сѓ РЅР° РІСЃРµ РїРѕРґРєР»СЋС‡С‘РЅРЅС‹Рµ С„Р»РµС€РєРё вЂ”
	// СЃРєР°С‡РёРІР°С‚СЊ РїРѕ СЃСЃС‹Р»РєРµ Р±РѕР»СЊС€Рµ РЅРµ РЅСѓР¶РЅРѕ. РќР° РєР°Р¶РґРѕРј РЅРѕСЃРёС‚РµР»Рµ РїРµСЂРµР·Р°РїРёСЃС‹РІР°РµС‚СЃСЏ
	// С‚РѕР»СЊРєРѕ СЃРѕР±СЃС‚РІРµРЅРЅС‹Р№ radio-images-backup.zip, С‡СѓР¶РёРµ С„Р°Р№Р»С‹ РЅРµ С‚СЂРѕРіР°РµРј
	// v1.7.9: Р°СЂС…РёРІ вЂ” РЅР° РЅР°СЃС‚РѕСЏС‰РёРµ USB-РЅРѕСЃРёС‚РµР»Рё (РїРѕ /proc/mounts), РІ РєРѕСЂРµРЅСЊ
	let usbCopied = 0, usbFailed = 0;
	let usbList = [];
	try {
		const uDirs = RadioForMe.prototype.usbMountDirs();
		for (const d of uDirs) {
			try {
				// v1.7.10: СЃРѕРґРµСЂР¶РёРјРѕРµ Р±РµР· РїСЂР°РІ РґРѕСЃС‚СѓРїР° Рё РІСЂРµРјС‘РЅ вЂ” FAT/exFAT РёС… РЅРµ РґРµСЂР¶РёС‚,
				// Рё copyFileSync Р·Р°РІРµСЂС€Р°РµС‚СЃСЏ EPERM; 18 РњР‘ РІ РїР°РјСЏС‚Рё вЂ” РїСЂРёРµРјР»РµРјРѕ
				fs.writeFileSync(path.join(d, 'radio-images-backup.zip'), fs.readFileSync(ARCHIVE_FILE));
				usbCopied++;
				usbList.push(path.basename(d) + ' вЂ” Р·Р°РїРёСЃР°РЅ');
			} catch (eU2) {
				usbFailed++;
				usbList.push(path.basename(d) + ' вЂ” РЅРµ СѓРґР°Р»РѕСЃСЊ: ' + eU2.message);
			}
		}
	} catch (eU) {}
	// v1.7.9: РѕС‚С‡С‘С‚ РІ restore-report.txt вЂ” С‚РѕСЃС‚С‹ РЅРµ РЅСѓР¶РЅРѕ Р»РѕРІРёС‚СЊ
	try {
		const lines = [];
		lines.push('=== Р­РєСЃРїРѕСЂС‚ ' + new Date().toISOString() + ' ===');
		lines.push('РђСЂС…РёРІ: ' + ARCHIVE_FILE + ' (' + fs.statSync(ARCHIVE_FILE).size + ' Р±Р°Р№С‚, С„Р°Р№Р»РѕРІ: ' + files.length + ')');
		lines.push('USB-РЅРѕСЃРёС‚РµР»Рё: ' + (usbList.length ? usbList.join('; ') : 'РЅРµ РЅР°Р№РґРµРЅРѕ'));
		lines.push('');
		fs.appendFileSync(path.join(__dirname, 'restore-report.txt'), lines.join('\n') + '\n');
	} catch (eRep) {}
	return { count: files.length, size: fs.statSync(ARCHIVE_FILE).size, usbCopied: usbCopied, usbFailed: usbFailed };
}

// РњРёРЅРёРјР°Р»СЊРЅС‹Р№ РєРѕСЂСЂРµРєС‚РЅС‹Р№ ZIP (РјРµС‚РѕРґ store, Р±РµР· СЃР¶Р°С‚РёСЏ): Р»РѕРєР°Р»СЊРЅС‹Рµ Р·Р°РіРѕР»РѕРІРєРё,
// С†РµРЅС‚СЂР°Р»СЊРЅС‹Р№ РєР°С‚Р°Р»РѕРі Рё EOCD. PNG Рё С‚Р°Рє СЃР¶Р°С‚С‹, РїРѕРІС‚РѕСЂРЅРѕРµ СЃР¶Р°С‚РёРµ РЅРёС‡РµРіРѕ РЅРµ РґР°СЃС‚.
let crcTable = null;

function crc32(buf) {
	if (!crcTable) {
		crcTable = new Int32Array(256);
		for (let n = 0; n < 256; n++) {
			let c = n;
			for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
			crcTable[n] = c;
		}
	}
	let crc = -1;
	for (let i = 0; i < buf.length; i++) crc = (crc >>> 8) ^ crcTable[(crc ^ buf[i]) & 0xFF];
	return (crc ^ -1) >>> 0;
}

function makeZip(files) {
	const chunks = [];
	const central = [];
	let offset = 0;

	for (const f of files) {
		const nameBuf = Buffer.from(f.name, 'utf8');
		const crc = crc32(f.data);

		const local = Buffer.alloc(30);
		local.writeUInt32LE(0x04034b50, 0);
		local.writeUInt16LE(20, 4);   // РІРµСЂСЃРёСЏ
		local.writeUInt16LE(0, 6);    // С„Р»Р°РіРё
		local.writeUInt16LE(0, 8);    // РјРµС‚РѕРґ: store
		local.writeUInt16LE(0, 10);   // РІСЂРµРјСЏ
		local.writeUInt16LE(0, 12);   // РґР°С‚Р°
		local.writeUInt32LE(crc, 14);
		local.writeUInt32LE(f.data.length, 18);
		local.writeUInt32LE(f.data.length, 22);
		local.writeUInt16LE(nameBuf.length, 26);
		local.writeUInt16LE(0, 28);
		chunks.push(local, nameBuf, f.data);

		const cd = Buffer.alloc(46);
		cd.writeUInt32LE(0x02014b50, 0);
		cd.writeUInt16LE(20, 4);
		cd.writeUInt16LE(20, 6);
		cd.writeUInt16LE(0, 8);
		cd.writeUInt16LE(0, 10);
		cd.writeUInt16LE(0, 12);
		cd.writeUInt16LE(0, 14);
		cd.writeUInt32LE(crc, 16);
		cd.writeUInt32LE(f.data.length, 20);
		cd.writeUInt32LE(f.data.length, 24);
		cd.writeUInt16LE(nameBuf.length, 28);
		cd.writeUInt16LE(0, 30);
		cd.writeUInt16LE(0, 32);
		cd.writeUInt16LE(0, 34);
		cd.writeUInt16LE(0, 36);
		cd.writeUInt32LE(0, 38);
		cd.writeUInt32LE(offset, 42);
		central.push(Buffer.concat([cd, nameBuf]));

		offset += 30 + nameBuf.length + f.data.length;
	}

	const cdBuf = Buffer.concat(central);
	const eocd = Buffer.alloc(22);
	eocd.writeUInt32LE(0x06054b50, 0);
	eocd.writeUInt16LE(0, 4);
	eocd.writeUInt16LE(0, 6);
	eocd.writeUInt16LE(files.length, 8);
	eocd.writeUInt16LE(files.length, 10);
	eocd.writeUInt32LE(cdBuf.length, 12);
	eocd.writeUInt32LE(offset, 16);
	eocd.writeUInt16LE(0, 20);

	return Buffer.concat(chunks.concat([cdBuf, eocd]));
}

// Р§РёС‚Р°С‚РµР»СЊ РЅР°С€РµРіРѕ ZIP: РЅР°С…РѕРґРёС‚ EOCD СЃ РєРѕРЅС†Р° С„Р°Р№Р»Р°, РёРґС‘С‚ РїРѕ С†РµРЅС‚СЂР°Р»СЊРЅРѕРјСѓ
// РєР°С‚Р°Р»РѕРіСѓ Рё РІС‹РЅРёРјР°РµС‚ РґР°РЅРЅС‹Рµ РєР°Р¶РґРѕР№ Р·Р°РїРёСЃРё (РјРµС‚РѕРґ store вЂ” Р±РµР· СЂР°СЃРїР°РєРѕРІРєРё).
function readZipEntries(buf) {
	let eocd = -1;
	const from = Math.max(0, buf.length - 65557);
	for (let i = buf.length - 22; i >= from; i--) {
		if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
	}
	if (eocd === -1) return null;

	const count = buf.readUInt16LE(eocd + 10);
	if (count < 1) return null;

	let p = buf.readUInt32LE(eocd + 16);
	const entries = [];
	for (let i = 0; i < count; i++) {
		if (p + 46 > buf.length || buf.readUInt32LE(p) !== 0x02014b50) return null;
		const method = buf.readUInt16LE(p + 10);
		const compSize = buf.readUInt32LE(p + 20);
		const nameLen = buf.readUInt16LE(p + 28);
		const extraLen = buf.readUInt16LE(p + 30);
		const commentLen = buf.readUInt16LE(p + 32);
		const localOff = buf.readUInt32LE(p + 42);
		const name = buf.slice(p + 46, p + 46 + nameLen).toString('utf8');

		let data = Buffer.alloc(0);
		if (localOff + 30 <= buf.length) {
			const lMethod = buf.readUInt16LE(localOff + 8);
			const lNameLen = buf.readUInt16LE(localOff + 26);
			const lExtraLen = buf.readUInt16LE(localOff + 28);
			const dataStart = localOff + 30 + lNameLen + lExtraLen;
			if (dataStart + compSize <= buf.length) {
				const raw = buf.slice(dataStart, dataStart + compSize);
				if (lMethod === 0) {
					data = raw;
				} else if (lMethod === 8) {
					// v1.7.7: deflate вЂ” ZIP, РїРµСЂРµСЃРѕР±СЂР°РЅРЅС‹Р№ РЅР° РєРѕРјРїСЊСЋС‚РµСЂРµ, С‚РѕР¶Рµ С‡РёС‚Р°РµС‚СЃСЏ
					try {
						data = require('zlib').inflateRawSync(raw);
					} catch (eInfl) { data = Buffer.alloc(0); }
				}
			}
		}
		// СѓРґР°С‡РЅРѕ РІС‹РЅСѓС‚С‹Рµ РґР°РЅРЅС‹Рµ РїРѕРјРµС‡Р°РµРј РєР°Рє store вЂ” doRestore РёС… РїСЂРёРјРµС‚
		entries.push({ name: name, method: (data.length ? 0 : method), data: data });
		p += 46 + nameLen + extraLen + commentLen;
	}
	return entries;
}

// === Р’СЃРїРѕРјРѕРіР°С‚РµР»СЊРЅС‹Рµ С„СѓРЅРєС†РёРё ===

// РљСЂР°С‚РєРёР№ СЃРїРёСЃРѕРє РёРјС‘РЅ РґР»СЏ РїР»Р°С€РµРє: РїРµСЂРІС‹Рµ РїСЏС‚СЊ, РѕСЃС‚Р°Р»СЊРЅРѕРµ вЂ” РІ Р¶СѓСЂРЅР°Р»Рµ
function briefNames(names) {
	if (!names || !names.length) return '';
	return ' вЂ” ' + names.slice(0, 5).join('; ') + (names.length > 5 ? tStr(' Рё РµС‰С‘ ') + (names.length - 5) + tStr(' (РїРѕР»РЅС‹Р№ СЃРїРёСЃРѕРє РІ Р¶СѓСЂРЅР°Р»Рµ)') : '');
}

// РџСЂРѕРІРµСЂРєР° СЃРїРёСЃРєР° СЃС‚Р°РЅС†РёР№ СЃ СЂРµР·РµСЂРІР°РјРё: РєР°Р¶РґР°СЏ СЃС‚Р°РЅС†РёСЏ РїСЂРѕР±СѓРµС‚ РїРµСЂРІРёС‡РЅС‹Р№
// Р°РґСЂРµСЃ, РїСЂРё СЃР±РѕРµ вЂ” СЂРµР·РµСЂРІС‹ РїРѕ РїРѕСЂСЏРґРєСѓ. Р•СЃР»Рё РІСЃСЏ С†РµРїРѕС‡РєР° РјРѕР»С‡РёС‚, РїСЂРѕС…РѕРґ
// РїРѕРІС‚РѕСЂСЏРµС‚СЃСЏ РµС‰С‘ CHAIN_ATTEMPTS - 1 СЂР°Р· СЃ РїР°СѓР·РѕР№ CHAIN_PAUSE: СЂР°Р·РѕРІС‹Рµ
// 403 Рё С‚Р°Р№РјР°СѓС‚С‹ С‡Р°СЃС‚Рѕ РІСЂРµРјРµРЅРЅС‹Рµ, РЅРµ РїРѕРІРѕРґ РѕС‚РїСЂР°РІР»СЏС‚СЊ СЃС‚Р°РЅС†РёСЋ РІ РёР·РѕР»СЏС‚РѕСЂ.
// Р’ РїРѕРІС‚РѕСЂРЅС‹С… РїСЂРѕС…РѕРґР°С… РёСЃРїРѕР»СЊР·СѓРµС‚СЃСЏ Р±СЂР°СѓР·РµСЂРЅС‹Р№ User-Agent: С‡Р°СЃС‚СЊ СЃРµСЂРІРµСЂРѕРІ
// РѕС‚РґР°С‘С‚ 403 С‚РѕР»СЊРєРѕ РЅРµР·РЅР°РєРѕРјС‹Рј РєР»РёРµРЅС‚Р°Рј, С…РѕС‚СЏ РїРѕС‚РѕРє РґР»СЏ РїР»РµРµСЂР° СЂР°Р±РѕС‚Р°РµС‚.
// Р Р°Р±РѕС‡РёР№ Р°РґСЂРµСЃ РІРѕР·РІСЂР°С‰Р°РµС‚СЃСЏ РІ item.uri; РµСЃР»Рё СЃСЂР°Р±РѕС‚Р°Р» СЂРµР·РµСЂРІ, РІ item.primary
// РѕСЃС‚Р°С‘С‚СЃСЏ РїРµСЂРІРёС‡РЅС‹Р№ Р°РґСЂРµСЃ. РњС‘СЂС‚РІС‹Рµ РІРѕР·РІСЂР°С‰Р°СЋС‚СЃСЏ РѕС‚РґРµР»СЊРЅС‹Рј РјР°СЃСЃРёРІРѕРј deadItems

const CHAIN_ATTEMPTS = 3; // РїРѕР»РЅС‹С… РїСЂРѕС…РѕРґРѕРІ РїРѕ С†РµРїРѕС‡РєРµ Р°РґСЂРµСЃРѕРІ СЃС‚Р°РЅС†РёРё
const CHAIN_PAUSE = 8000; // РїР°СѓР·Р° РјРµР¶РґСѓ РїСЂРѕС…РѕРґР°РјРё, РјСЃ

function checkAll(items, limit, onProgress, done) {
	const alive = [];
	const deadItems = [];
	const deadNames = [];
	let index = 0;
	let finished = 0;
	let switched = 0;

	function finishOne() {
		if (finished === items.length) done(alive, deadNames, switched, deadItems);
	}

	function next() {
		if (index >= items.length) return;
		const item = items[index++];
		const uris = [item.uri].concat(item.alternates || []);
		let u = 0;
		let attempt = 0;

		function tryUri() {
			checkStream(uris[u], function (ok) {
				if (ok) {
					finished++;
					if (u > 0) {
						switched++;
						item.primary = uris[0];
					}
					item.uri = uris[u];
					alive.push(item);
					if (onProgress) onProgress(finished, items.length, item.name || item.uri, true);
					next();
					finishOne();
				} else {
					u++;
					if (u < uris.length) return tryUri();
					// РІСЃСЏ С†РµРїРѕС‡РєР° РјРѕР»С‡РёС‚: РїРѕРІС‚РѕСЂРЅС‹Р№ РїСЂРѕС…РѕРґ СЃ РїР°СѓР·РѕР№
					attempt++;
					if (attempt < CHAIN_ATTEMPTS) {
						setTimeout(function () { u = 0; tryUri(); }, CHAIN_PAUSE);
						return;
					}
					finished++;
					deadItems.push(item);
					deadNames.push(item.name || item.uri);
					if (onProgress) onProgress(finished, items.length, item.name || item.uri, false);
					next();
					finishOne();
				}
			});
		}
		tryUri();
	}

	for (let i = 0; i < limit; i++) next();
}

// Р—Р°РїРёСЃСЊ РїРѕ Р»СЋР±РѕРјСѓ Р°РґСЂРµСЃСѓ РіСЂСѓРїРїС‹ РёР· stations-data.json (РґР»СЏ merge-РїСЂРѕРІРµСЂРєРё)
function findRecordByUri(uri) {
	try {
		const d = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
		if (!d || !Array.isArray(d.stations)) return null;
		const want = String(uri).trim();
		for (const r of d.stations) {
			if (!r || !r.uri) continue;
			if (String(r.uri).trim() === want) return r;
			if (Array.isArray(r.alternates) && r.alternates.some(function (a) { return String(a).trim() === want; })) return r;
		}
	} catch (e) {}
	return null;
}

// Р“СЂСѓРїРїРёСЂРѕРІРєР° СЂРµР·РµСЂРІРЅС‹С… РїРѕС‚РѕРєРѕРІ: РѕРґРёРЅР°РєРѕРІС‹Рµ РєР°С‚РµРіРѕСЂРёСЏ Рё Р±Р°Р·РѕРІРѕРµ РёРјСЏ
// (Р±РµР· РїРѕРјРµС‚РєРё В«СЂРµР·РµСЂРІВ») вЂ” РѕРґРЅР° СЃС‚Р°РЅС†РёСЏ. РџРµСЂРІС‹Р№ Р°РґСЂРµСЃ СЃС‚Р°РЅРѕРІРёС‚СЃСЏ РѕСЃРЅРѕРІРЅС‹Рј.
// РЈР¶Рµ СЃРѕР±СЂР°РЅРЅС‹Рµ СЂРµР·РµСЂРІС‹ РІС…РѕРґРЅРѕР№ Р·Р°РїРёСЃРё СЃРѕС…СЂР°РЅСЏСЋС‚СЃСЏ: РіСЂСѓРїРїРёСЂРѕРІРєР° РјРѕР¶РµС‚
// РІС‹Р·С‹РІР°С‚СЊСЃСЏ РїРѕРІРµСЂС… РіСЂСѓРїРїРёСЂРѕРІРєРё (parseInput РІРѕР·РІСЂР°С‰Р°РµС‚ СЃРіСЂСѓРїРїРёСЂРѕРІР°РЅРЅС‹Р№
// СЃРїРёСЃРѕРє), Рё РїСЂРµРґС‹РґСѓС‰РёР№ РІС‹Р·РѕРІ РЅРµР»СЊР·СЏ С‚РµСЂСЏС‚СЊ.
// РџРѕР»Рµ origCategory (РїСЂРµР¶РЅСЏСЏ РєР°С‚РµРіРѕСЂРёСЏ РёР·РѕР»СЏС‚РѕСЂРЅРѕР№ Р·Р°РїРёСЃРё) РїРµСЂРµРЅРѕСЃРёС‚СЃСЏ
// РІ РіСЂСѓРїРїСѓ, С‡С‚РѕР±С‹ РёР·РѕР»СЏС‚РѕСЂРЅР°СЏ РёСЃС‚РѕСЂРёСЏ РЅРµ С‚РµСЂСЏР»Р°СЃСЊ РїСЂРё РіСЂСѓРїРїРёСЂРѕРІРєРµ
function groupAlternates(list) {
	const groups = [];
	const byKey = {};
	for (const s of list) {
		const base = String(s.name || s.title || '')
			.replace(/[вЂ”вЂ“-]\s*СЂРµР·РµСЂРІ.*$/i, '')
			.replace(/[,.\s]+$/, '').trim() || s.name || s.uri;
		const key = String(s.category || '') + '|' + base;
		if (!byKey[key]) {
			const g = { service: s.service || 'webradio', name: base, title: base, uri: s.uri };
			if (s.logo) g.logo = s.logo;
			if (s.category) g.category = s.category;
			if (s.catlogo) g.catlogo = s.catlogo;
			if (typeof s.origCategory === 'string') g.origCategory = s.origCategory;
			// СЂРµР·РµСЂРІС‹, СѓР¶Рµ СЃРѕР±СЂР°РЅРЅС‹Рµ РїСЂРµРґС‹РґСѓС‰РµР№ РіСЂСѓРїРїРёСЂРѕРІРєРѕР№, РїРµСЂРµРЅРѕСЃРёРј РІ РЅРѕРІСѓСЋ РіСЂСѓРїРїСѓ
			if (Array.isArray(s.alternates) && s.alternates.length) g.alternates = s.alternates.slice();
			byKey[key] = g;
			groups.push(g);
		} else {
			const g = byKey[key];
			if (s.uri !== g.uri && (!g.alternates || g.alternates.indexOf(s.uri) === -1)) {
				if (!g.alternates) g.alternates = [];
				g.alternates.push(s.uri);
			}
			// РµСЃР»Рё Сѓ РѕСЃРЅРѕРІРЅРѕРіРѕ РЅРµ Р±С‹Р»Рѕ Р»РѕРіРѕС‚РёРїР°, Р° Сѓ СЂРµР·РµСЂРІР° РµСЃС‚СЊ вЂ” Р·Р°Р±РёСЂР°РµРј
			if (!g.logo && s.logo) g.logo = s.logo;
			if (!g.origCategory && typeof s.origCategory === 'string') g.origCategory = s.origCategory;
			// СЂРµР·РµСЂРІС‹ РёР· СѓР¶Рµ СЃРіСЂСѓРїРїРёСЂРѕРІР°РЅРЅРѕР№ Р·Р°РїРёСЃРё С‚РѕР¶Рµ РІР»РёРІР°РµРј, Р±РµР· РїРѕРІС‚РѕСЂРѕРІ
			if (Array.isArray(s.alternates)) {
				for (const a of s.alternates) {
					if (a !== g.uri && (!g.alternates || g.alternates.indexOf(a) === -1)) {
						if (!g.alternates) g.alternates = [];
						g.alternates.push(a);
					}
				}
			}
		}
	}
	return groups;
}

// РџСЂРѕРІРµСЂРєР° РїРѕС‚РѕРєР° СЃСЂРµРґСЃС‚РІР°РјРё Node: GET-Р·Р°РїСЂРѕСЃ, РґРѕ 8 СЃРµРєСѓРЅРґ РЅР° РѕС‚РІРµС‚,
// РїРµСЂРµС…РѕРґ РїРѕ СЂРµРґРёСЂРµРєС‚Р°Рј РґРѕ С‚СЂС‘С… СЂР°Р·, РѕРґРёРЅ РїРѕРІС‚РѕСЂ РїСЂРё СЃР±РѕРµ.
// РџСЂРё РїРѕРІС‚РѕСЂРµ РјРµРЅСЏРµРј User-Agent РЅР° Р±СЂР°СѓР·РµСЂРЅС‹Р№: РЅРµРєРѕС‚РѕСЂС‹Рµ СЃРµСЂРІРµСЂС‹ РѕС‚РІРµС‡Р°СЋС‚
// 403 РЅРµР·РЅР°РєРѕРјС‹Рј РєР»РёРµРЅС‚Р°Рј, С…РѕС‚СЏ РїР»РµРµСЂ РїСЂРѕС…РѕРґРёС‚ СЃРІРѕР±РѕРґРЅРѕ
function checkStream(uri, cb) {
	let attempt = 0;
	function run() {
		const ua = attempt === 0
			? 'VolumioRadio/1.0'
			: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
		follow(uri, 0, function (ok) {
			if (ok || attempt >= 1) return cb(ok);
			attempt++;
			setTimeout(run, 1500);
		}, ua);
	}
	run();
}

function follow(uri, depth, cb, ua) {
	let settled = false;
	function finish(ok) {
		if (settled) return;
		settled = true;
		cb(ok);
	}
	try {
		const mod = /^https:/i.test(uri) ? https : http;
		const req = mod.get(uri, { timeout: 8000, headers: { 'User-Agent': ua || 'VolumioRadio/1.0', 'Icy-MetaData': '1' } }, function (res) {
			const code = res.statusCode || 0;
			const loc = res.headers.location;
			if ((code === 301 || code === 302 || code === 307 || code === 308) && loc && depth < 3) {
				res.resume();
				return follow(url.resolve(uri, loc), depth + 1, cb, ua);
			}
			res.destroy();
			finish(code === 200 || code === 302);
		});
		req.on('timeout', function () { req.destroy(); finish(false); });
		req.on('error', function () { finish(false); });
	} catch (e) {
		finish(false);
	}
}

// РџСЂРёРІРѕРґРёРј Р·Р°РїРёСЃСЊ Рє РЅР°С‚РёРІРЅРѕРјСѓ РІРёРґСѓ В«РњРћР Р РђР”РРћВ»: С‚РѕР»СЊРєРѕ service, name, title, uri
// (uri Р·РґРµСЃСЊ вЂ” РІС‹Р±СЂР°РЅРЅС‹Р№ РїСЂРё РїСЂРѕРІРµСЂРєРµ Р¶РёРІРѕР№ Р°РґСЂРµСЃ)
function toNative(s) {
	return {
		service: s.service || 'webradio',
		name: s.name || s.title || s.uri,
		title: s.title || s.name || s.uri,
		uri: s.uri
	};
}

// РћР±РѕРіР°С‰РµРЅРёРµ РёР· СЂР°РґРёРѕ-Р±РёР±Р»РёРѕС‚РµРєРё: РґР»СЏ РєР°Р¶РґРѕРіРѕ uri РІС‹С‡РёСЃР»СЏРµРј cat_ + md5(uri),
// РµСЃР»Рё РІ stations.json Р±РёР±Р»РёРѕС‚РµРєРё РµСЃС‚СЊ Р»РѕРіРѕС‚РёРї вЂ” РїСЂРѕСЃС‚Р°РІР»СЏРµРј РїСѓС‚СЊ Рє РєР°СЂС‚РёРЅРєРµ
function enrichFromLibrary(items) {
	try {
		const lib = JSON.parse(fs.readFileSync(STATIONS_FILE, 'utf8'));
		const logos = lib.logos || {};
		for (const s of items) {
			if (!s.uri) continue;
			const key = 'cat_' + crypto.createHash('md5').update(s.uri).digest('hex');
			const file = logos[key];
			if (!file) continue;
			const full = path.join(IMAGES_DIR, file);
			if (fs.existsSync(full)) {
				s.logo = LIB_LOGO_BASE + file;
			}
		}
	} catch (e) {}
}

// РЎРѕС…СЂР°РЅСЏРµРј СЂР°СЃС€РёСЂРµРЅРЅС‹Рµ РґР°РЅРЅС‹Рµ (Р»РѕРіРѕ, РєР°С‚РµРіРѕСЂРёРё, СЂРµР·РµСЂРІС‹) РІ stations-data.json.
// РљР»СЋС‡ Р·Р°РїРёСЃРё вЂ” РїРµСЂРІРёС‡РЅС‹Р№ Р°РґСЂРµСЃ; РІС‹Р±СЂР°РЅРЅС‹Р№ РїСЂРё РїСЂРѕРІРµСЂРєРµ Р°РґСЂРµСЃ С…СЂР°РЅРёС‚СЃСЏ
// РІ РїРѕР»Рµ active, СЂРµР·РµСЂРІС‹ вЂ” РІ РїРѕР»Рµ alternates
function saveExtended(items) {
	try {
		const dataFile = readDataFile();

		const byUri = {};
		for (const s of dataFile.stations) byUri[s.uri] = s;
		const cats = {};
		for (const c of dataFile.categories) cats[c.label || c] = c;

		for (const s of items) {
			if (!s.uri) continue;
			const primary = s.primary || s.uri;
			const rec = byUri[primary] || (byUri[primary] = { uri: primary, name: s.name });
			if (s.name) rec.name = s.name;
			if (s.logo) rec.logo = s.logo;
			if (Array.isArray(s.alternates) && s.alternates.length) rec.alternates = s.alternates;
			if (s.primary && s.uri !== s.primary) rec.active = s.uri;
			else if (s.primary) delete rec.active; // РѕСЃРЅРѕРІРЅРѕР№ РѕР¶РёР» вЂ” СЃРЅРёРјР°РµРј РїРѕРјРµС‚РєСѓ
			if (s.category) {
				rec.category = s.category;
				if (!cats[s.category]) {
					const c = { label: s.category };
					if (s.catlogo) c.image = s.catlogo;
					dataFile.categories.push(c);
					cats[s.category] = c;
				} else if (s.catlogo && !cats[s.category].image) {
					cats[s.category].image = s.catlogo;
				}
			}
		}
		dataFile.stations = Object.keys(byUri).map(function (k) { return byUri[k]; });
		writeDataFile(dataFile);
	} catch (e) {}
}

// v1.6: СЃР±РѕСЂРєР° СЃС‚Р°РЅРґР°СЂС‚РЅРѕРіРѕ M3U СЃ РєР°С‚РµРіРѕСЂРёСЏРјРё (group-title), СЃСЃС‹Р»РєР°РјРё РЅР°
// Р»РѕРіРѕС‚РёРїС‹ (tvg-logo), Р»РѕРєР°Р»СЊРЅС‹РјРё Р»РѕРіРѕС‚РёРїР°РјРё (rfm-logo) Рё РјР°СЂРєРµСЂРѕРј РґР°РЅРЅС‹С…
// #RFM-DATA РІ РїРµСЂРІРѕР№ СЃС‚СЂРѕРєРµ вЂ” СЃС‚РѕСЂРѕРЅРЅРёРµ РїР»РµРµСЂС‹ С‡РёС‚Р°СЋС‚ РµС‘ РєР°Рє РєРѕРјРјРµРЅС‚Р°СЂРёР№
function buildM3uExport(self, current, extended, lib) {
	const byUri = {};
	for (const s of extended.stations) {
		if (!s || !s.uri) continue;
		byUri[String(s.uri).trim()] = s;
		if (Array.isArray(s.alternates)) {
			for (const a of s.alternates) byUri[String(a).trim()] = s;
		}
	}
	// v2.0.9: РєР°С‚РµРіРѕСЂРёСЏ вЂ” С‚РѕР№ Р¶Рµ С†РµРїРѕС‡РєРѕР№, С‡С‚Рѕ Рё РІ JSON-СЌРєСЃРїРѕСЂС‚Рµ (categoryOf)
	const idToLabel = {};
	(lib.categories || []).forEach(function (c) { if (c && c.id) idToLabel[String(c.id)] = String(c.label || c.id); });
	const usedCats = [];
	const usedSet = {};
	const lines = ['#EXTM3U'];
	for (const s of current) {
		const uri = String(s.uri).trim();
		const ext = byUri[uri] || {};
		const cid = self.categoryOf(uri, lib) || '';
		let catLabel = '';
		if (cid === QUARANTINE_CAT_ID) catLabel = QUARANTINE_CAT;
		else if (cid) catLabel = idToLabel[cid] || cid;
		if (!catLabel) catLabel = ext.category || '';
		if (catLabel && !usedSet[catLabel]) { usedSet[catLabel] = true; usedCats.push(catLabel); }
		const attrs = [];
		if (catLabel) attrs.push('group-title="' + String(catLabel).replace(/"/g, '') + '"');
		if (ext.logo && /^https?:\/\//i.test(String(ext.logo))) {
			attrs.push('tvg-logo="' + String(ext.logo).replace(/"/g, '') + '"');
		}
		const lf = (lib.logos && lib.logos[self.encodeId(uri)]);
		if (lf) attrs.push('rfm-logo="' + String(lf).replace(/[^a-zA-Z0-9._-]/g, '') + '"');
		const nm = String(s.name || s.title || uri).replace(/[\r\n]+/g, ' ').trim();
		lines.push('#EXTINF:-1 ' + attrs.join(' ') + ',' + nm);
		lines.push(ext.uri || uri);
		if (Array.isArray(ext.alternates)) {
			ext.alternates.forEach(function (a, i) {
				lines.push('#EXTINF:-1 ' + attrs.join(' ') + ',' + nm + ' вЂ” СЂРµР·РµСЂРІ ' + (i + 1));
				lines.push(String(a).trim());
			});
		}
	}
	const meta = { format: 'radio-for-me-m3u', version: 1, generated: new Date().toISOString(), categories: usedCats };
	return lines[0] + '\n' + '#RFM-DATA:' + JSON.stringify(meta) + '\n' + lines.slice(1).join('\n') + '\n';
}

function parseInput(text) {
	text = text.trim();
	if (!text) return null;

	// JSON: СЃС‚Р°СЂС‹Р№ С„РѕСЂРјР°С‚ (РјР°СЃСЃРёРІ Р·Р°РїРёСЃРµР№) РёР»Рё РїРѕР»РЅС‹Р№ (РѕР±СЉРµРєС‚ СЃРѕ stations Рё categories)
	if (text[0] === '[' || text[0] === '{') {
		let data = null;
		try {
			data = JSON.parse(text);
		} catch (e) {
			data = null;
		}
		if (data) {
			let stations = null;
			const catMap = {};
			if (Array.isArray(data)) {
				stations = data;
			} else if (Array.isArray(data.stations)) {
				stations = data.stations;
				const cats = Array.isArray(data.categories) ? data.categories : [];
				for (const c of cats) {
					if (!c) continue;
					if (typeof c === 'string') { catMap[c] = c; continue; }
					const key = String(c.id || c.label || '');
					if (key) catMap[key] = String(c.label || c.id);
				}
			}
			if (stations) {
				const out = [];
				for (const e of stations) {
					if (!e || typeof e.uri !== 'string' || !/^https?:\/\//i.test(e.uri)) continue;
					const name = String(e.name || e.title || e.uri);
					const rec = { service: e.service || 'webradio', name: name, title: String(e.title || name), uri: e.uri };
					if (e.logo) rec.logo = String(e.logo);
					const catKey = String(e.category || '');
					const catLabel = catMap[catKey] || (typeof e.category === 'string' ? e.category : '') || String(e.categoryLabel || '');
					if (catLabel) rec.category = catLabel;
					if (e.catlogo) rec.catlogo = String(e.catlogo);
					if (e.quarantine) rec.quarantine = true;
					if (typeof e.origCategory === 'string') rec.origCategory = e.origCategory;
					if (typeof e.origLabCat === 'string') rec.origLabCat = e.origLabCat;
					if (typeof e.quarantinedAt === 'string') rec.quarantinedAt = e.quarantinedAt;
					if (typeof e.attempts === 'number') rec.attempts = e.attempts;
					if (Array.isArray(e.alternates)) {
						const alts = [];
						for (const a of e.alternates) {
							if (typeof a === 'string' && /^https?:\/\//i.test(a)) alts.push(a);
						}
						if (alts.length) rec.alternates = alts;
					}
					out.push(rec);
				}
				return out.length ? out : null;
			}
			// СЂР°Р·РѕР±СЂР°Р»РёСЃСЊ, РЅРѕ СЃРїРёСЃРєР° СЃС‚Р°РЅС†РёР№ РІРЅСѓС‚СЂРё РЅРµС‚
			return null;
		}
	}

	// M3U / M3U8: Р·Р°РїРёСЃРё #EXTINF + Р°РґСЂРµСЃ РїРѕС‚РѕРєР° РїРѕРґ РЅРёРјРё.
	// РџРѕР»Рµ РІРІРѕРґР° РІ Volumio РѕРґРЅРѕСЃС‚СЂРѕС‡РЅРѕРµ: РїСЂРё РІСЃС‚Р°РІРєРµ С„Р°Р№Р»Р° РїРµСЂРµРІРѕРґС‹ СЃС‚СЂРѕРє
	// С‚РµСЂСЏСЋС‚СЃСЏ Рё РІРµСЃСЊ РїР»РµР№Р»РёСЃС‚ СЃРєР»РµРёРІР°РµС‚СЃСЏ РІ РѕРґРЅСѓ СЃС‚СЂРѕРєСѓ. Р’РѕСЃСЃС‚Р°РЅР°РІР»РёРІР°РµРј
	// РіСЂР°РЅРёС†С‹ Р·Р°РїРёСЃРµР№ вЂ” РјР°СЂРєРµСЂ #EXTINF РІСЃРµРіРґР° РЅР°С‡РёРЅР°РµС‚ РЅРѕРІСѓСЋ СЃС‚СЂРѕРєСѓ
	if (text.indexOf('\n') === -1) {
		text = text.replace(/#EXTINF/gi, '\n#EXTINF');
	}
	if (/#EXTINF/i.test(text)) {
		const stations = [];
		let pending = null;
		const lines = text.split(/\r?\n/);
		for (const raw of lines) {
			const line = raw.trim();
			if (!line) continue;
			if (/^#EXTINF/i.test(line)) {
				pending = parseExtinf(line);
				// URL РёС‰РµРј С‚РѕР»СЊРєРѕ РІРЅРµ РєР°РІС‹С‡РµРє Р°С‚СЂРёР±СѓС‚РѕРІ, РёРЅР°С‡Рµ Р»РѕРіРѕС‚РёРї РїСЂРёРјРµРј Р·Р° РїРѕС‚РѕРє
				const lineNoAttrs = line.replace(/([A-Za-z0-9_-]+)="([^"]*)"/g, ' ');
				const inlineUrl = lineNoAttrs.match(/(https?:\/\/[^#\s]+)/i);
				if (inlineUrl) {
					// РђРґСЂРµСЃ РїСЂРёР»РёРї Рє РЅР°Р·РІР°РЅРёСЋ РїСЂРё СЃРєР»РµР№РєРµ вЂ” РѕС‚СЂРµР·Р°РµРј РµРіРѕ РѕС‚ РёРјРµРЅРё
					const uri = inlineUrl[1];
					const rawName = (pending && pending.name) || '';
					const name = rawName.replace(/https?:\/\/\S+.*$/i, '').replace(/[,.\s]+$/, '').trim();
					const attrs = pending ? pending.attrs : {};
					const rec = { service: 'webradio', name: name || uri, title: name || uri, uri: uri };
					if (attrs['tvg-logo']) rec.logo = attrs['tvg-logo'];
					if (attrs['group-title']) rec.category = attrs['group-title'];
					const catlogo = attrs['tvg-catlogo'] || attrs['catlogo'];
					if (catlogo) rec.catlogo = catlogo;
					// v1.6: РЅР°С€Рё Р°С‚СЂРёР±СѓС‚С‹ вЂ” РєР°С‚РµРіРѕСЂРёСЏ Рё Р»РѕРєР°Р»СЊРЅС‹Р№ Р»РѕРіРѕС‚РёРї
					if (attrs['rfm-cat']) rec.category = attrs['rfm-cat'];
					if (attrs['rfm-logo']) rec.rfmlogo = attrs['rfm-logo'];
					stations.push(rec);
					pending = null;
				}
			} else if (line[0] === '#') {
				continue; // РїСЂРѕС‡РёРµ РґРёСЂРµРєС‚РёРІС‹ (#EXTM3U, РєРѕРјРјРµРЅС‚Р°СЂРёРё Рё С‚. Рї.)
			} else {
				const mu = line.match(/^(https?:\/\/[^#\s]+)/i);
				if (!mu) { pending = null; continue; }
				// РђРґСЂРµСЃ Р±РµР· Р·Р°РїРёСЃРё #EXTINF РїРµСЂРµРґ РЅРёРј вЂ” С€Р°РїРєР° РёР»Рё РјСѓСЃРѕСЂ, РїСЂРѕРїСѓСЃРєР°РµРј:
				// СЃСЃС‹Р»РєР° РёР· РєРѕРјРјРµРЅС‚Р°СЂРёСЏ РЅРµ РґРѕР»Р¶РЅР° СЃС‚Р°С‚СЊ СЃС‚Р°РЅС†РёРµР№ СЃ URL РІРјРµСЃС‚Рѕ РёРјРµРЅРё
				if (!pending) continue;
				const uri = mu[1];
				const attrs = pending.attrs;
				const name = pending.name || uri;
				const rec = { service: 'webradio', name: name, title: name, uri: uri };
				if (attrs['tvg-logo']) rec.logo = attrs['tvg-logo'];
				if (attrs['group-title']) rec.category = attrs['group-title'];
				const catlogo = attrs['tvg-catlogo'] || attrs['catlogo'];
				if (catlogo) rec.catlogo = catlogo;
				// v1.6: РЅР°С€Рё Р°С‚СЂРёР±СѓС‚С‹ вЂ” РєР°С‚РµРіРѕСЂРёСЏ Рё Р»РѕРєР°Р»СЊРЅС‹Р№ Р»РѕРіРѕС‚РёРї
				if (attrs['rfm-cat']) rec.category = attrs['rfm-cat'];
				if (attrs['rfm-logo']) rec.rfmlogo = attrs['rfm-logo'];
				stations.push(rec);
				pending = null;
			}
		}
		if (stations.length) return groupAlternates(stations);
	}

	// РћРґРёРЅРѕС‡РЅС‹Р№ URL
	if (/^https?:\/\//i.test(text) && !/\s/.test(text)) {
		return [{ service: 'webradio', name: text, title: text, uri: text }];
	}

	// РЎРІРѕР±РѕРґРЅС‹Р№ С‚РµРєСЃС‚: РІС‹С‚Р°СЃРєРёРІР°РµРј URL Рё РёРјРµРЅР° РїРµСЂРµРґ РЅРёРјРё
	const stations2 = [];

	const chunks = text.split(/(?=https?:\/\/)/i);
	for (const chunk of chunks) {
		const mu = chunk.match(/(https?:\/\/[^#\s]+)/i);
		if (!mu) continue;
		const uri = mu[1];
		const pre = chunk.slice(0, chunk.indexOf(uri)).trim();
		let name = '';
		const extinf = pre.match(/#EXTINF[^,]*,(.*)$/);
		if (extinf) {
			name = extinf[1].trim();
		} else if (pre) {
			name = pre.replace(/,\s*$/, '').trim();
		}
		stations2.push({ service: 'webradio', name: name || uri, title: name || uri, uri: uri });
	}
	return stations2.length ? stations2 : null;
}

// Р Р°Р·Р±РѕСЂ СЃС‚СЂРѕРєРё #EXTINF: Р°С‚СЂРёР±СѓС‚С‹ вЂ” РґРѕ РїРµСЂРІРѕР№ Р·Р°РїСЏС‚РѕР№, РЅР°Р·РІР°РЅРёРµ вЂ” РїРѕСЃР»Рµ РЅРµС‘
function parseExtinf(line) {
	const ci = line.indexOf(',');
	const head = ci === -1 ? line : line.slice(0, ci);
	const name = ci === -1 ? '' : line.slice(ci + 1).trim();
	const attrs = {};
	const attrRe = /([A-Za-z0-9_-]+)="([^"]*)"/g;
	let m;
	while ((m = attrRe.exec(head)) !== null) attrs[m[1].toLowerCase()] = m[2];
	return { attrs: attrs, name: name };
}

