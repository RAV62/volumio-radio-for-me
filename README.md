# Radio for Me (Радио для меня)

Плагин для Volumio 3: категории и логотипы поверх нативных «Мои веб-радио» /
My Web Radio, импорт станций, автопроверка живости, экспорт и восстановление.

Версия: v2.0.4 (2026-12-06). Язык интерфейса: русский / English.

---

## Русский

### Возможности

- **Категории станций** — свои категории поверх «Мои веб-радио»: создание,
  переименование, удаление с двухшаговым подтверждением, картинки плиток.
- **Логотипы станций** — свои PNG-логотипы, привязка к станциям, импорт с флешки.
- **Импорт станций** — из M3U, JSON-экспортов и плейлистов Volumio; резервы
  адресов: если основной поток молчит, станция переключается на запасной.
- **Автопроверка живости** — без загрузки плеера: неудачные включения со
  штрафами, ИЗОЛЯТОР (QUARANTINE) для молчащих станций, прогон по списку
  после загрузки или останова музыки, автоматическая чистка привязок.
- **Экспорт и восстановление** — M3U-плейлист, JSON-выгрузка и ZIP-архив
  (станции, категории, логотипы, резервы, настройки). Архив сам записывается
  на все подключённые флешки; восстановление — из любого найденного источника.
- **Два языка интерфейса** — выбор в настройках плагина (по умолчанию English).

### Что где хранится

| Файл | Что это |
|---|---|
| stations.json | радио-библиотека: категории, привязки логотипов |
| stations-data.json | расширенные данные: резервы, ИЗОЛЯТОР, сводки |
| spb.json | набор станций по умолчанию |
| config.json | настройки плагина (язык, автопроверка) |
| images/ | логотипы станций и картинки категорий |
| export-my-radio.* | экспорт: JSON и M3U |
| radio-images-backup.zip | полный архив для восстановления |

Перед восстановлением из архива плагин сам сохраняет текущее состояние
в .bak-копии.

### Установка вручную из GitHub

Понадобится SSH-доступ к устройству (по умолчанию логин и пароль — volumio).

**1. Свежая установка:**

    ssh volumio@volumio.local

    sudo systemctl stop volumio
    cd /data/plugins/music_service
    sudo git clone https://github.com/RAV62/volumio-radio-for-me.git radio-for-me
    sudo chown -R volumio:volumio radio-for-me
    sudo systemctl start volumio

Через 40–60 секунд источник «Мои радио» появится в обзоре; настройки —
Настройки → Плагины → Radio for Me.

**2. Обновление до новой версии (данные не трогаются):**

    ssh volumio@volumio.local

    cd /data/plugins/music_service/radio-for-me
    sudo git pull
    sudo systemctl restart volumio

**3. Установка с переносом своих данных** (если библиотека уже была собрана):
сначала выполните шаг 1, затем — до запуска Volumio — верните свои данные
из бэкапа:

    cd /data/plugins/music_service/radio-for-me
    sudo cp /путь/к/бэкапу/stations.json      .
    sudo cp /путь/к/бэкапу/stations-data.json .
    sudo cp /путь/к/бэкапу/spb.json           .
    sudo cp /путь/к/бэкапу/config.json        .
    sudo rm -rf images
    sudo cp -r /путь/к/бэкапу/images          .
    sudo chown -R volumio:volumio .
    sudo systemctl start volumio

**4. Проверка после установки:**

    cd /data/plugins/music_service/radio-for-me
    node --check index.js && echo OK
    grep -o "v2\.[0-9.]*" index.js | head -1   # версия кода

### Резервная копия

Полный снимок папки плагина (код + данные + логотипы):

    cd /data/plugins/music_service
    sudo tar -czf /home/volumio/radio-for-me-$(date +%F).tar.gz radio-for-me
    md5sum /home/volumio/radio-for-me-*.tar.gz   # контрольную сумму записать

Скопируйте архив с устройства на компьютер — и страховка будет в двух местах.

---

## English

### Features

- **Station categories** — your own categories on top of My Web Radio:
  create, rename, delete with two-step confirmation, tile images.
- **Station logos** — your own PNG logos, binding to stations, import from
  a USB drive.
- **Station import** — from M3U, JSON exports and Volumio playlists; backup
  addresses: if the main stream is silent, the station switches to a backup.
- **Automatic liveness checks** — without loading the player: failed plays
  with penalties, a QUARANTINE category for silent stations, a sweep over
  the list after boot or after music stops, automatic cleanup of bindings.
- **Export and restore** — M3U playlist, JSON dump and a ZIP archive
  (stations, categories, logos, backups, settings). The archive is written
  to all connected USB drives automatically; restore from any found source.
- **Two interface languages** — chosen in the plugin settings (English
  by default).

### Where the data lives

| File | What it is |
|---|---|
| stations.json | radio library: categories, logo bindings |
| stations-data.json | extended data: backup streams, quarantine, summaries |
| spb.json | default station set |
| config.json | plugin settings (language, auto checks) |
| images/ | station logos and category images |
| export-my-radio.* | export: JSON and M3U |
| radio-images-backup.zip | full archive for restore |

Before restoring from an archive, the plugin saves the current state to
.bak copies automatically.

### Manual installation from GitHub

SSH access to the device is required (default login and password: volumio).

**1. Fresh installation:**

    ssh volumio@volumio.local

    sudo systemctl stop volumio
    cd /data/plugins/music_service
    sudo git clone https://github.com/RAV62/volumio-radio-for-me.git radio-for-me
    sudo chown -R volumio:volumio radio-for-me
    sudo systemctl start volumio

After 40–60 seconds the My Radio source appears in Browse; the settings are
in Settings → Plugins → Radio for Me.

**2. Updating to a new version (your data is not touched):**

    ssh volumio@volumio.local

    cd /data/plugins/music_service/radio-for-me
    sudo git pull
    sudo systemctl restart volumio

**3. Installation with your own data carried over** (if the library was
already built): do step 1 first, then — before starting Volumio — put your
data back from a backup:

    cd /data/plugins/music_service/radio-for-me
    sudo cp /path/to/backup/stations.json      .
    sudo cp /path/to/backup/stations-data.json .
    sudo cp /path/to/backup/spb.json           .
    sudo cp /path/to/backup/config.json        .
    sudo rm -rf images
    sudo cp -r /path/to/backup/images          .
    sudo chown -R volumio:volumio .
    sudo systemctl start volumio

**4. Check after installation:**

    cd /data/plugins/music_service/radio-for-me
    node --check index.js && echo OK
    grep -o "v2\.[0-9.]*" index.js | head -1   # code version

### Backup

A full snapshot of the plugin folder (code + data + logos):

    cd /data/plugins/music_service
    sudo tar -czf /home/volumio/radio-for-me-$(date +%F).tar.gz radio-for-me
    md5sum /home/volumio/radio-for-me-*.tar.gz   # note the checksum down

Copy the archive from the device to a computer — then the safety net lives
in two places.

---

## Version history (кратко)

- **v2.0.4** — untranslated.txt no longer logs station/category names
  (known names come from stations.json and the native My Web Radio list,
  refreshed automatically after import); the deletion toast is now translated.
- **v2.0.3** — ИЗОЛЯТОР → QUARANTINE in the English UI; summaries and restore
  toasts translated; untranslated.txt logs Cyrillic lines only;
  lang-debug.txt no longer written.
- **v2.0** — full interface translation (RU/EN), language section in settings.
- **v1.7.x** — auto checks, quarantine, sweep after boot/stop, export to all
  USB drives, restore from archive, restart Volumio from settings.
