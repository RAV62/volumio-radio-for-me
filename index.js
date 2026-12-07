'use strict';

// radio-for-me v1.4: объединённый плагин «Радио для меня»
// Состав: radio-importer v3.8 (импорт, проверка живости, изолятор, экспорт,
// восстановление) + радио-библиотека (дерево категорий «Мои радио»,
// логотипы, картинки категорий, настройки категорий).
// Все данные — в папке плагина: stations.json, stations-data.json, images/
// Сортировка категорий — по алфавиту, ИЗОЛЯТОР всегда в конце списка
// (перед служебными «Без категории» и «Все станции»).
// Проверка версии: grep -c "radio-for-me v1.4" index.js должно давать 2
// v1.6.3: удаление отмеченных станций (псевдопункт в «Назначении категорий»),
// сортировка списков, переименования секций экспорта/восстановления (в рантайме)
// v1.6.4: секция «Удаление отмеченных» убрана, вместо неё — выключатель
// «Подтверждаю удаление» в «Назначении категорий» (двухшаговое подтверждение)
// v1.6.5: исправлен поиск помеченных станций — ключи меток приведены к виду
// «cat_<hash>» (encodeId); старые метки мигрируют при первом сохранении
// v1.7.0: три секции категорий объединены в одну «Категории» (селект + имя +
// выключатель подтверждения), секция «Удаление станций» убрана (удалять станции
// можно через пометку в «Назначении категорий»), «О плагине» — в конце списка,
// версия и дата релиза — константами PLUGIN_VERSION / PLUGIN_RELEASE_DATE
// v1.7.1: секция «Назначение категорий» переименована в
// «Назначение Категорий и удаление станций» (описание дополнено про удаление)
// v1.7.2: секция «Автопроверка станций» — штрафы станциям, которые не заиграли
// (с проверкой интернета), проверка в простое после загрузки, автоочистка
// сирот в том же прогоне; наблюдение за плеером через socket.io pushState
// v1.7.3: штрафы только при повторной неудаче той же станции в пределах
// «Окна повтора»; листание списков больше не создаёт неудач — любое начало
// v1.7.4: триггер «после остановки» — прогон через окно тишины после
// настоящего останова воспроизведения (не паузы); версия в package.json
// v1.7.5: пиктограммы статических секций (импорт, проверка, экспорт,
// восстановление); описание восстановления дополнено про свои логотипы
// воспроизведения снимает висящую попытку
// v1.7.6: восстановление — png из корня флешки копируются в images/ (существующие
// имена не перезаписываются), «свой» ZIP узнаётся по манифесту — имя архива любое
// v1.7.7: переключатель источника восстановления (флешка / Volumio / везде),
// читатель ZIP понимает deflate, при неудаче тост перечисляет проверенные файлы
// v1.7.8: экспорт сразу копирует свежий архив на все подключённые флешки —
// скачивание по ссылке больше не нужно
// v1.7.9: носители — по /proc/mounts (настоящие USB), отчёт операций —
// в restore-report.txt, перезапуск Volumio — из настроек
// v1.7.10: копирование на носители — через чтение/запись содержимого:
// copyFileSync на FAT/exFAT падает с EPERM при попытке сохранить
// права доступа и время модификации, которые там не поддерживаются
// v1.7.11: секции «Восстановить из архива» и «Источник восстановления»
// объединены; источники архива — выпадающий список с датами, кнопка «Поиск»
// пересканирует; описания — без упоминаний переупаковки и ручного скачивания
// v1.7.12: «Восстановить» — секционная кнопка внизу секции; её нажатие
// передаёт выбранное значение списка источников (кнопки внутри содержимого
// значений не передают — потому и выходил тост «выберите источник»
// v2.0: полный перевод интерфейса; словарь — в lang-en.js;
// по умолчанию English, явный выбор — в секции «Язык интерфейса»)
// v2.0.5: снимок нативного списка «Мои веб-радио» (native-my-web-radio.json) живёт
// в папке плагина и обновляется после каждого изменения списка; самозасев
// на чистой системе — сначала из снимка, затем посев из библиотеки stations.json
// v2.0.6: секция «Обновления» — проверка версии и установка обновления с GitHub;
// обновляются только файлы кода (index.js, lang-en.js, package.json, README.md,
// .gitignore), данные плагина физически не участвуют в операции
// v2.0.7: тост проверки обновлений показывает обе версии (локальную и GitHub);
// перед обновлением файлы кода сохраняются в .bak-копии (откат — командой cp)
// v2.0.8: починена сломанная запись словаря — описание секции «Обновления»
// v2.0.9: экспорт JSON и M3U берёт категорию станции той же цепочкой, что и
// интерфейс: categoryOf (ИЗОЛЯТОР, ручные назначения config.json, карта и записи
// библиотеки stations.json), запасной источник — stations-data.json
// v2.0.11: тап-переключение через перехват commandRouter.play: повторный тап
// по играющей станции — следующий поток цепочки по кругу; тап по неиграющей —
// последний выбранный поток (сессионная память). Сравнение версий в модуле
// обновлений понимает любое число сегментов (было — только первые три)
// v2.0.12: тап не срабатывал — вызов воспроизведения из решётки идёт через
// commandRouter.playerPlay, а не commandRouter.play (журнал: обёртка не видела
// вызовов). Перехват установлен на оба метода; фильтр по service снят (тап
// приходит со service mywebradio); вход перехвата и тихие ветки логируются
// (play-вход / tap-пропуск); первая подача при переключении — тоже playerPlay
// v2.0.13: путь тапа найден по журналам Volumio: воспроизведение из решётки
// идёт через volumioReplaceandPlayItems (play/playerPlay тапом не вызываются).
// Логика тапа добавлена в обёртку volumioReplaceandPlayItems: адрес подменяется
// мутированием запроса — переключение делает само ядро (ClearQueue → play)
// v2.0.14: перехват volumioReplaceandPlayItems не вставал — в момент загрузки
// плагина метода на commandRouter ещё нет (ядро определяет его позже). Установка
// отложенная: попытка каждые 500 мс до появления метода
// v2.0.15: метод не находится на экземпляре commandRouter даже когда ядро
// его вызывает. Обёртка ставится и на экземпляр, и на прототип класса (класс
// ищется в require.cache), имена кандидатов — по подстрокам play/replace без
// учёта регистра; diag печатает конструктор объекта и найденные методы
// v2.0.16: вход перехвата логируется безусловно (строка play-вход раньше
// стояла ПОСЛЕ фильтра http — тихий пропуск выглядел как отсутствие вызова).
// Добавлена сеть на методы очереди (addQueueItems / pushQueueItems /
// clearAddPlayItems): ядро зовёт их внутри replaceAndPlay по живой ссылке
// this.*, и они всегда проходят через обёртку, даже если сам replaceAndPlay
// вызван по заранее захваченной (bound) ссылке мимо прототипа
// v2.0.17: перехват работает — обёртка очереди видит каждый тап (4 пары
// play-вход на 4 тапа), но в логе uri пустой: первым по цепочке идёт
// clearAddPlayItems («Preload queue cleared») с пустым объектом — он съедал
// 250-мс дебаунс, и настоящий addQueueItems молча пропускался. Теперь тап-
// логика живёт ТОЛЬКО на addQueueItems (там уже готовый uri из решётки),
// остальные методы очереди — диагностический лог без дебаунса; в лог добавлены
// имя метода и предпросмотр аргумента при пустом uri
// v2.0.18: адресат реальных добавлений найден — CoreStateMachine (живой
// журнал тапа: CoreStateMachine::addQueueItems, следом «Adding Item to
// queue: http://…»). Обёртка на commandRouter.addQueueItems тапов не видит —
// ядро зовёт stateMachine напрямую. Обёртка ставится прямо на экземпляр
// stateMachine: addQueueItems — тап-логика, clearAddPlayItems — наблюдение;
// если stateMachine в момент загрузки ещё не создан — попытки каждые 500 мс
// v2.0.19: цикл тапа замирал на резерве — после переключения следующий
// тап повторял последний выбор вместо следующего потока. Причина: sameStation
// сравнивал записи по ссылке, а findRecordByUri каждый раз парсит файл и
// возвращает НОВЫЙ объект — сравнение ссылок всегда ложно (на основном
// потоке спасало прямое сравнение адресов, на резерве его нет). Теперь
// записи сравниваются по первичному адресу; в ветке «не та станция» —
// диагностика: статус и uri играющего
// v2.0.20: цикл тапа шагал через один — каждое переключение ставило замок
// _tapBusy на 5 секунд, а тап внутри замка глотался молча (наследие времён,
// когда логика жила на нескольких обёртках; теперь она в одном месте).
// Замок сокращён до 400 мс — глотает только дубли одного тапа; пропуск
// замка логируется
// v2.0.21: мёртвый поток клинил процесс — красный тост ядра и тишина.
// Сторож markPlayAttempt: если за 10 секунд после добавления в очередь
// станция не заиграла (чужая игра попытку не снимает), поток считается
// мёртвым — авто-переход на следующий поток цепочки, как у тапа. Погибшие
// адреса держатся в сессионном наборе и повторно не пробуются; мертва вся
// цепочка — учёт неудачи штатным механизмом (окно повтора, штраф, ИЗОЛЯТОР).
// Во время прогона автопроверки сторож не работает — у прогона своя проверка
// v2.0.22: повторные тапы по мёртвому потоку сбрасывали окно сторожа
// (каждый тап заново ставил 10-секундное ожидание — автопереход откладывался,
// пока пользователь продолжает тапать). Повторная попытка ТОГО ЖЕ адреса
// окно не сбрасывает. Тап обходит погибшие адреса: и в ветке «последний
// выбор», и в цикле перебора резервов; живых нет — играем запрошенное как есть
// v2.0.23: первая подача playUriWithRetry падала с ошибкой — на этом ядре
// нет ни playerPlay, ни play (diag печатает undefined с v2.0.15); сокет —
// первый путь подачи. Окна попыток сторожа — по адресам: переключение на
// другой поток не отменяет окно предыдущего (320-й Европы Плюс не объявлялся
// мёртвым). Окно снимает только звук собственной попытки; звучит другой поток
// той же станции — попытка помечается мёртвой без переключения. Мертва вся
// цепочка — уход на живую станцию той же категории (нет живых в категории —
// из любых, кроме ИЗОЛЯТОРА); пять уходов подряд без звука — стоп с тостом
// про интернет. Тосты «Резервов нет» в обеих ветках тапа (раньше — только
// строка в журнале)
// v2.0.24: каскад ложных смертей — тап увёл с потока, а окно попытки
// оставалось заведённым: сторож объявлял покинутый тапом поток мёртвым и
// переключал дальше (журнал: 128 → 320 → 256 → 8030 объявлены мёртвыми
// подряд при живой станции). Намеренная смена потока снимает окно попытки
// (cancelPlayAttempt в шести точках тап-логики); попытка той же станции
// в состоянии stop остаётся под наблюдением
// v2.0.26: «переход не подтвердился» не хоронил адрес — исход решала
// гонка с тапами (окно попытки могло быть отменено сменой потока).
// Провал подтверждения идёт по общему пути погибшего потока:
// continueAfterBurial — похороны, следующий живой, при пустом выборе
// вердикт «вся цепочка» и уход на другую станцию
// v2.0.25: ложный уход на другую станцию при играющей станции: статус
// плеера мигает при переключениях (буферизация MPD — в живом журнале видны
// связки play/stop/play в одну секунду), а окна остаются от заброшенных
// попыток. Вердикт «вся цепочка не отвечает» принимается только по свежему
// состоянию (freshPlaying) с перепроверкой через 1,2 секунды; если станция
// звучит — окна и метки сняты, штрафа и ухода нет
// v2.0.27: уход на другую станцию убран — выбор станции за пользователем.
// Мёртвая цепочка даёт тост «Нет рабочих потоков» и штатный учёт (штраф,
// при повторах — ИЗОЛЯТОР; из него станцию выведет автопроверка)
// v2.0.28: семь тостов уходили в интерфейс мимо словаря: два тап-тоста
// («Возврат на основной поток» / «Переключено на резерв» — условие с
// литералами не оборачивалось в tStr, хотя записи в R_EN_PREFIX есть) и пять
// одиночных (метки не найдены, возврат из ИЗОЛЯТОРА, три тоста настроек
// автопроверки). Все обёрнуты в tStr, словарь пополнен пятью записями
// v2.0.29: ложноположительное подтверждение перехода: playUriWithRetry
// объявлял «подтверждён» по совпадению uri в состоянии плеера, а MPD при
// этом не подключался — миг play при буферизации, затем stop (журнал:
// «переход подтверждён → ic4», следом тап видит stop — звука нет, нужен
// был ручной тап). Подтверждение — устойчивый звук: uri совпал И статус
// play, перепроверка через 2,5 секунды; не подтвердилось — повторная
// подача тем же путём (эквивалент тапа), затем похороны continueAfterBurial
// v2.0.30: каскад похорон живых потоков: дубль синхронного хвоста в
// playUriWithRetry (наследие v2.0.29) перезапускал подачу мгновенно и
// завершал подтверждение «не подтвердился» раньше асинхронной перепроверки
// — ни один переход не подтверждался, живые потоки хоронились каскадом.
// Хвост удалён; похороны — только по факту сети: врата gateBurial (проба
// интернета, проба адреса мимо MPD); живой по пробе поток не хоронится —
// повторная подача до двух раз, не стартовал — тост-подсказка без похорон
// и штрафа
// v2.0.31: «жив по пробе, но не стартует»: сокет-подача «play» не пробивается
// в состоянии stop после смерти потока — звук даёт только тап (полный путь
// ядра: перестройка очереди). Вторая попытка подачи идёт через
// clearAddPlayItems машины состояний (эквивалент тапа); после честной
// остановки каскада — минута тишины без новых циклов проб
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

// v1.7.0: версия и дата релиза — показываются в секции «О плагине»
const PLUGIN_VERSION = 'v2.0.31'; // v2.0.31: вторая подача — полный путь тапа через ядро; минута тишины после остановки каскада
const PLUGIN_RELEASE_DATE = '2026-12-07';
// ---------- i18n (v2.0): русский и английский ----------
// Словарь — в lang-en.js; переводятся только точные совпадения строк,
// имена станций и категории пользователя не затрагиваются.
// Правило языка: нет выбора — English; выбрал в настройках — тот и работает.
let CURRENT_LANG = 'en';
let R_EN = {};
try { R_EN = require('./lang-en'); } catch (e) { R_EN = {}; }
const R_EN_PREFIX = [['Ошибка: ', 'Error: '], ['Файл не читается: ', 'Cannot read the file: '], ['Язык сохранён: ', 'Language saved: '], ['Категории сохранены. К удалению помечено: ', 'Categories saved. Marked for deletion: '], ['О плагине — ', 'About the plugin — '],
	['Переключено на резерв: ', 'Switched to backup: '],
	['Возврат на основной поток: ', 'Back to primary stream: '],
	['Поток не отвечает — перехожу на резерв: ', 'Stream not responding — switching to backup: '],
	['Поток не отвечает — резервов больше нет: ', 'Stream not responding — no more backups: '],
	// v2.0.23: тост «резервов нет»; v2.0.27: «нет рабочих потоков»
	['Резервов нет: ', 'No backups: '],
	['Резервов нет — остаюсь на текущем потоке', 'No backups — staying on the current stream'],
	['Нет рабочих потоков: ', 'No working streams: '],
	// v2.0.28: тосты, раньше уходившие в интерфейс по-русски (7 мест)
	['Помеченные станции не найдены — метки сняты', 'No marked stations found — labels removed'],
	['Станция заиграла — выведена из ИЗОЛЯТОРА в прежнюю категорию', 'The station is playing again — moved from QUARANTINE to its previous category'],
	['Пробный адрес должен начинаться с http:// или https:// — оставлен прежний', 'The test URL must start with http:// or https:// — kept the previous one'],
	['Настройки автопроверки сохранены. Откройте настройки заново (F5)', 'Auto-check settings saved. Reopen the settings (F5)'],
	['Ошибка сохранения настроек автопроверки', 'Error saving auto-check settings'],
	// v2.0.30: каскад остановлен честно — живой по пробе поток не стартовал
	['Поток не стартовал — тапните по станции ещё раз', 'The stream did not start — tap the station once more']];
const SUM_RULES = [
	['Проверка прервана — играет музыка (обработано ', 'Check aborted — music is playing (processed '],
	['Автопроверка (', 'Auto check ('],
	['простое после загрузки', 'idle after boot'],
	['тишина после останова', 'silence after stop'],
	['): живых ', '): alive '],
	[', штрафов ', ', penalties '],
	[', вернулось из ИЗОЛЯТОРА ', ', returned from QUARANTINE '],
	[', переключено на резерв ', ', switched to backup: '],
	[', переведено в ИЗОЛЯТОР ', ', moved to QUARANTINE '],
	['. В ИЗОЛЯТОР переведено: ', '. Moved to QUARANTINE: '],
	['Резервов задействовано: ', 'Backups used: '],
	['Загружено станций: ', 'Stations loaded: '],
	['Дубликатов в списке пропущено: ', 'Duplicates skipped in the list: '],
	['Добавлено станций: ', 'Stations added: '],
	['. Всего в списке: ', '. Total in the list: '],
	['Импорт отменён: ни одна станция не отвечает — похоже, проблема с интернетом (', 'Import cancelled: no station responds — it looks like an internet problem ('],
	['ИЗОЛЯТОР', 'QUARANTINE'],
	[' из ', ' of ']
];
// v2.0.3: старые русские сводки (до v2.0.3) переводятся на показе;
// правило применяется, только если строка начинается как сводка операции
const SUM_HEADS = /^(Автопроверка \(|Резервов задействовано|Проверка прервана|Импорт отменён|Импорт \()/;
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
	// v2.0.4: в журнал не попадают имена станций и категорий (из stations.json
	// и нативного списка «Мои веб-радио») — только настоящие непереведённые строки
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
// v2.0.4: известные имена (станции и категории) — фильтр журнала untranslated.txt.
// Два набора: _knownNames — из stations.json (обновляется по времени файла),
// _learnedNames — выученные из нативного списка «Мои веб-радио» (живут постоянно,
// перечитывание stations.json их не затирает).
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
		['ИЗОЛЯТОР', 'Без категории', 'Все станции'].forEach(function (n) { names.add(n); });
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
	// v2.0: автоматики нет — по умолчанию English, явный выбор из настроек
	CURRENT_LANG = (this.config && String(this.config.ui_lang || '').toLowerCase() === 'ru') ? 'ru' : 'en';
	// v2.0.3: журнал lang-debug.txt больше не ведётся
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
	// v2.0: применяем язык до первых тостов
	this.applyLanguage();
	return libQ.resolve();
};

RadioForMe.prototype.onStart = function () {
	this.commandRouter.volumioAddToBrowseSources(this.defineBrowseSources());
	// v1.7.2: наблюдение за плеером (штрафы станциям) и окно простоя
	this.initPlayWatch();
	// v2.0.11: перехват воспроизведения — распознавание тапа по станции
	this.installPlayInterceptor();
	this.scheduleIdleCheck();
	return this.migrateSeed();
};

RadioForMe.prototype.onStop = function () {
	try {
		this.commandRouter.volumioRemoveToBrowseSources(ROOT);
	} catch (e) {}
	// v1.7.2: снимаем таймеры и отключаем слежение за плеером
	if (this._idleTimer) { try { clearTimeout(this._idleTimer); } catch (e) {} this._idleTimer = null; }
	if (this._stopTimer) { try { clearTimeout(this._stopTimer); } catch (e) {} this._stopTimer = null; }
	if (this._pendingFail) { try { clearTimeout(this._pendingFail.timer); } catch (e) {} this._pendingFail = null; }
	if (this._deadTimer) { try { clearTimeout(this._deadTimer); } catch (e) {} this._deadTimer = null; }
	this._playAttempt = null;
	this._playAttempts = {};
	if (this._sock) {
		try { this._sock.off('pushState', this._stateHandler); this._sock.close(); } catch (e) {}
		this._sock = null;
	}
	return libQ.resolve();
};

RadioForMe.prototype.getConfigurationFiles = function () {
	return ['config.json', 'UIConfig.json'];
};

// Свежий конфиг с диска: после «Сохранить» файл перезаписывается
RadioForMe.prototype.readConfig = function () {
	try {
		const f = this.commandRouter.pluginManager.getConfigurationFile(this.context, 'config.json');
		return JSON.parse(fs.readFileSync(f, 'utf8') || '{}');
	} catch (e) {
		return {};
	}
};

// Стабильный id поля настроек для uri станции (без коллизий)
RadioForMe.prototype.encodeId = function (uri) {
	return 'cat_' + crypto.createHash('md5').update(String(uri)).digest('hex');
};

// Из payload значение может прийти строкой или объектом {value, label}
RadioForMe.prototype.plainValue = function (v) {
	if (v && typeof v === 'object' && v.value !== undefined) return v.value;
	return v;
};

RadioForMe.prototype.toast = function (kind, msg) {
	try {
		this.commandRouter.pushToastMessage(kind, tStr('Мои радио'), tStr(msg));
	} catch (e) {}
};

// Правильные окончания: 1 станция, 2 станции, 5 станций
RadioForMe.prototype.stationWord = function (n) {
	const a = n % 10;
	const b = Math.floor((n % 100) / 10);
	if (a === 1 && b !== 1) return tStr('станция');
	if (a >= 2 && a <= 4 && b !== 1) return tStr('станции');
	return tStr('станций');
};

// Сравнение строк по алфавиту (русский, без учёта регистра)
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

// ---------- Логотипы ----------

// Имя файла логотипа без расширения: хэш от uri станции
RadioForMe.prototype.logoFileBase = function (uri) {
	return 'logo_' + crypto.createHash('md5').update(String(uri)).digest('hex');
};

// Локальный файл логотипа (перебираем расширения) или null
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

// Ссылка для albumart в элементах списка или null
RadioForMe.prototype.volumioLogoUrl = function (uri) {
	const f = this.localLogoFile(uri);
	return f ? '/albumart?sourceicon=music_service/radio-for-me/images/' + path.basename(f) : null;
};

// ---------- Ручные логотипы ----------

// Список файлов картинок в папке images (по расширению)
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

// Логотип по коду станции (ключ = encodeId(uri)) или null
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

// Сохранение логотипов из настроек: payload { rl_logo_<код>: "имя_файла.png" }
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
		self.logger.info('[radio-for-me] сохранено привязок логотипов: ' + changed);
		self.toast('success', tStr('Логотипы сохранены. Обновите список станций (F5)'));
		defer.resolve({});
	} catch (e) {
		self.logger.error('[radio-for-me] saveLogos: ' + e.stack);
		self.toast('error', tStr('Ошибка сохранения логотипов'));
		defer.reject(e);
	}
	return defer.promise;
};


// Картинка категории: файл из настроек (catImages) или null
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

// Сохранение картинок категорий из настроек: payload { rl_catimg_<id>: "имя_файла.png" }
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
		self.logger.info('[radio-for-me] сохранено картинок категорий: ' + changed);
		self.toast('success', tStr('Картинки категорий сохранены. Обновите список (F5)'));
		defer.resolve({});
	} catch (e) {
		self.logger.error('[radio-for-me] saveCatImages: ' + e.stack);
		self.toast('error', tStr('Ошибка сохранения картинок категорий'));
		defer.reject(e);
	}
	return defer.promise;
};

// v2.0: сохранение языка интерфейса {ui_lang: ru|en}
RadioForMe.prototype.saveLanguage = function (payload) {
	const self = this;
	const defer = libQ.defer();
	try {
		let val = String(self.plainValue(payload.ui_lang) || '').toLowerCase();
		if (val !== 'ru' && val !== 'en') val = '';
		if (!val) {
			self.toast('info', tStr('Выберите язык: Русский или English'));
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
		self.toast('success', tStr('Язык сохранён: ') + (val === 'en' ? 'English' : 'Русский') + tStr('. Обновите страницу (F5), чтобы перевести все секции'));
		self.logger.info('[radio-for-me] язык интерфейса: ' + val);
		defer.resolve({});
	} catch (e) {
		self.logger.error('[radio-for-me] saveLanguage: ' + e.stack);
		self.toast('error', tStr('Ошибка сохранения языка'));
		defer.reject(e);
	}
	return defer.promise;
};
// v1.7.9: перезапуск Volumio из настроек (двухшаговое подтверждение)
RadioForMe.prototype.saveRestartCheck = function (payload) {
	const self = this;
	const defer = libQ.defer();
	try {
		const confirmOn = (payload && payload.rstart_confirm !== undefined) ? !!self.plainValue(payload.rstart_confirm) : false;
		if (!confirmOn) {
			self.toast('info', tStr('Для перезапуска включите выключатель «Подтверждаю перезапуск» и нажмите «Сохранить»'));
			defer.resolve({});
			return defer.promise;
		}
		self.toast('info', tStr('Перезапуск Volumio через несколько секунд. Воспроизведение будет прервано'));
		self.logger.info('[radio-for-me] перезапуск Volumio запрошен из настроек');
		setTimeout(function () {
			try {
				require('child_process').exec('sudo systemctl restart volumio');
			} catch (eE) {
				self.logger.error('[radio-for-me] перезапуск не удался: ' + eE.message);
			}
		}, 5000);
		defer.resolve({});
	} catch (e) {
		self.logger.error('[radio-for-me] saveRestartCheck: ' + e.stack);
		self.toast('error', tStr('Ошибка перезапуска'));
		defer.reject(e);
	}
	return defer.promise;
};

// ---------- Конфигурация ----------
// ---------- Конфигурация ----------

RadioForMe.prototype.getUIConfig = function () {
	const self = this;
	const defer = libQ.defer();

	// v2.0: актуализируем язык перед построением страницы
	self.applyLanguage();

	let uiconf;
	try {
		uiconf = JSON.parse(fs.readFileSync(path.join(__dirname, 'UIConfig.json'), 'utf8'));
	} catch (e) {
		uiconf = {
			id: 'radio-for-me',
			name: 'Мои радио',
			description: 'Категории радиостанций поверх «Мои веб-радио»',
			sections: []
		};
	}

	// Значения полей статических секций импортера
	if (uiconf.sections && uiconf.sections.length >= 4) {
		uiconf.sections[0].content[0].value = '';
		uiconf.sections[0].content[1].value = this.config.merge_mode === true;
		uiconf.sections[2].content[0].value = this.config.export_url || EXPORT_URL;
		uiconf.sections[2].content[1].value = this.config.archive_url || ARCHIVE_URL;
		// v1.6: ссылка на плейлист M3U — только для чтения
		uiconf.sections[2].content.push({
			id: 'export_m3u_url',
			type: 'text',
			element: 'text',
			label: tStr('Плейлист M3U (стандартный формат с категориями)'),
			description: M3U_URL
		});
	}

	// v1.7.11: секция «Источник восстановления» упразднена — выбор источника
	// теперь в выпадающем списке секции «Восстановление из архива»


	const data = this.loadData();

	// Результаты последних операций — из расширенных данных (stations-data.json)
	let lastCheckInfo = tStr('проверок ещё не было');
	let lastImportInfo = tStr('импортов ещё не было');
	try {
		const dd = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
		if (dd && dd.lastCheck) lastCheckInfo = String(dd.lastCheck);
		if (dd && dd.lastImport) lastImportInfo = String(dd.lastImport);
	} catch (e) {}

	this.getNativeStations().then(function (stations) {
		// Счётчики станций по категориям — единый источник для всех секций
		const counts = {};
		stations.forEach(function (s) {
			const c = self.categoryOf(s.uri, data) || 'unsorted';
			counts[c] = (counts[c] || 0) + 1;
		});

				// статические секции импортера остаются, библиотечные дописываются после них

		// v1.7.0: единая секция «Категории» — добавление, переименование, удаление
		const pcat = (data.pendingCatDelete && typeof data.pendingCatDelete === 'object') ? data.pendingCatDelete : {};
		const catOptions = [{ value: '', label: tStr('— выберите —') }].concat(
			data.categories.slice().sort(function (a, b) { return self.cmpRu(a.label, b.label); }).map(function (c) {
				const n = counts[c.id] || 0;
				const mark = pcat[c.id] ? '🗑 ' : '';
				return { value: String(c.id || ''), label: mark + c.label + ' — ' + n + ' ' + self.stationWord(n) };
			})
		);
		catOptions.push({ value: '__new_cat__', label: tStr('➕ Новая категория') });
		uiconf.sections.push({
			id: 'radio_library_section_cats',
			element: 'section',
			label: tStr('Категории'),
			icon: 'fa fa-tags',
			description: tStr('Добавить: «➕ Новая категория» + имя. Переименовать: категория + новое имя. Удалить: категория + пустое имя + «Подтверждаю удаление», затем «Сохранить» ещё раз в течение минуты. ИЗОЛЯТОР удалить и переименовать нельзя; категории с привязанными станциями не удаляются. После операции откройте настройки заново (F5).'),
			content: [
				{
					id: 'combo_sel',
					type: 'select',
					element: 'select',
					label: tStr('Категория или действие'),
					value: { value: '', label: tStr('— выберите —') },
					options: catOptions
				},
				{
					id: 'combo_name',
					type: 'text',
					element: 'input',
					label: tStr('Название (новое имя или имя новой категории)'),
					value: ''
				},
				{
					id: 'combo_confirm',
					type: 'switch',
					element: 'switch',
					label: tStr('Подтверждаю удаление'),
					description: tStr('Только для удаления категории: выберите её в списке выше, оставьте «Название» пустым и нажмите «Сохранить». Затем, не выключая выключатель, нажмите «Сохранить» ещё раз в течение минуты.'),
					value: false
				}
			],
			onSave: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'categoryComboSave' },
			saveButton: { label: tStr('Сохранить'), data: ['combo_sel', 'combo_name', 'combo_confirm'] }
		});

		// Секция назначения категорий
		const sec = {
			id: 'radio_library_section_assign',
			element: 'section',
			label: tStr('Назначение Категорий и удаление станций'),
			icon: 'fa fa-microphone',
			description: tStr('Для каждой станции выберите категорию и нажмите «Сохранить». Для удаления пометьте станцию пунктом «🗑 Удалить станцию» и нажмите «Сохранить», затем включите «Подтверждаю удаление» и нажмите «Сохранить» ещё раз в течение минуты.'),
			content: [],
			onSave: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'saveCategories' },
			saveButton: { label: tStr('Сохранить'), data: [] }
		};

		if (!stations.length) {
			sec.content.push({
				id: 'rl_no_stations',
				type: 'text',
				element: 'text',
				label: 'Внимание',
				description: tStr('Станций пока нет. Добавьте их в разделе «Мои веб-радио» через «+».')
			});
		} else {
			// v1.6.3: сортировка строк — по категории (алфавит), внутри категории — по названию;
			// «Без категории» — в конце списка
			const catLabelOf = function (st) {
				const c = self.categoryOf(st.uri, data) || 'unsorted';
				if (c === 'unsorted') return tStr('Без категории');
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
				const options = [{ value: 'unsorted', label: 'Без категории' }];
				data.categories.forEach(function (c) {
					options.push({ value: c.id, label: c.label });
				});
				// v1.6.3: категории в выпадающем списке — по алфавиту (ИЗОЛЯТОР в конце)
				const rest = options.splice(1, options.length - 1);
				rest.sort(function (a, b) { return self.cmpRu(a.label, b.label); });
				options.push.apply(options, rest);
				// v1.6.3: псевдопункт удаления — пометка станции, удаляет кнопка секции ниже
				options.push({ value: '__delete__', label: tStr('🗑 Удалить станцию') });

				let current = self.categoryOf(s.uri, data) || 'unsorted';
				let knownLabel = 'Без категории';
				options.forEach(function (o) { if (o.value === current) knownLabel = o.label; });
				if (current !== 'unsorted' && knownLabel === 'Без категории') current = 'unsorted';

				const fid = self.encodeId(s.uri);
				// v1.6.3: помеченная к удалению станция показывает псевдопункт
				if (data.pendingDelete && data.pendingDelete[fid]) {
					current = '__delete__';
					knownLabel = tStr('🗑 Удалить станцию');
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

		// v1.6.4: выключатель подтверждения удаления — виден всегда, по умолчанию выключен
		sec.content.push({
			id: 'rl_del_confirm',
			type: 'switch',
			element: 'switch',
			label: tStr('Подтверждаю удаление'),
			description: tStr('Пометите станции пунктом «🗑 Удалить станцию» и нажмите «Сохранить». Затем включите этот выключатель и нажмите «Сохранить» ещё раз в течение минуты — помеченные станции будут удалены. После удаления выключите его.'),
			value: false
		});
		sec.saveButton.data.push('rl_del_confirm');

		uiconf.sections.push(sec);

		// Секция «Логотипы станций» — выбор файла из папки images
		if (stations.length) {
			const files = self.imageFiles();
			const logoOptions = [{ value: '', label: tStr('— без логотипа —') }].concat(
				files.map(function (f) { return { value: f, label: f }; })
			);
			const logsec = {
				id: 'radio_library_section_logos',
				element: 'section',
				label: tStr('Логотипы станций'),
				icon: 'fa fa-image',
				description: files.length
					? tStr('Чтобы добавить новые логотипы станций, положите файлы PNG 1000×1000 пикселей в корень USB-носителя и нажмите «Восстановить»: они попадут в папку images плагина (файлы с существующими именами не заменяются). Затем привяжите файлы к станциям в списках ниже и нажмите «Сохранить». «Без логотипа» — убрать ручной логотип.')
					: tStr('В папке images пока нет картинок. Чтобы добавить новые, положите файлы PNG 1000×1000 пикселей в корень USB-носителя и нажмите «Восстановить» в секции «Восстановление из архива».'),
				content: [],
				onSave: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'saveLogos' },
				saveButton: { label: tStr('Сохранить'), data: [] }
			};
			// v1.6.3: список логотипов отсортирован по названию станции
			stations.slice().sort(function (a, b) { return self.cmpRu(a.name, b.name); }).forEach(function (s) {
				const fid = 'rl_logo_' + self.encodeId(s.uri);
				const cur = String((data.logos && data.logos[fid.slice(8)]) || '');
				let curLabel = tStr('— без логотипа —');
				if (cur) {
					const known = files.filter(function (f) { return f === cur; })[0];
					if (known) {
						curLabel = known;
					} else {
						logoOptions.push({ value: cur, label: cur + tStr(' (файла нет)') });
						curLabel = cur + tStr(' (файла нет)');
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

		// Секция «Картинки категорий» — выбор файла из папки images для плиток в сетке
		if (data.categories.length) {
			const files = self.imageFiles();
			const catOptions = [{ value: '', label: tStr('— без картинки —') }].concat(
				files.map(function (f) { return { value: f, label: f }; })
			);
			const cimg = (data.catImages && typeof data.catImages === 'object') ? data.catImages : {};
			const cimgsec = {
				id: 'radio_library_section_catimages',
				element: 'section',
				label: tStr('Картинки категорий'),
				icon: 'fa fa-picture-o',
				description: files.length
					? tStr('Выберите картинку для плитки категории в виде «Сетка». «Без картинки» — вернёт иконку микрофона. Из интернета ничего не скачивается.')
					: tStr('В папке images пока нет картинок. Положите туда файлы (png, ico, svg, jpg, gif) и зайдите в настройки плагина заново.'),
				content: [],
				onSave: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'saveCatImages' },
				saveButton: { label: tStr('Сохранить'), data: [] }
			};
			const catsSorted = data.categories.slice().sort(function (a, b) {
				return self.cmpRu(a.label, b.label);
			});
			catsSorted.forEach(function (cat) {
				const fid = 'rl_catimg_' + cat.id;
				const cur = String(cimg[cat.id] || '');
				let curLabel = tStr('— без картинки —');
				if (cur) {
					const known = files.filter(function (f) { return f === cur; })[0];
					if (known) {
						curLabel = known;
					} else {
						catOptions.push({ value: cur, label: cur + tStr(' (файла нет)') });
						curLabel = cur + tStr(' (файла нет)');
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
		// v1.7.2: секция «Автопроверка станций» — методы и числовые условия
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
			label: tStr('Автопроверка станций'),
			icon: 'fa fa-heartbeat',
			description: tStr('Проверка живости без нагрузки на плеер: повторная неудача станции (с проверкой интернета) ведёт в ИЗОЛЯТОР, прогон по списку после загрузки или после останова музыки (окно тишины), автоочистка осиротевших привязок. Листание списков штрафов не создаёт. Проверка обрывает соединение сразу после заголовков ответа — эфир не читается.'),
			content: [
				{ id: 'chk_enabled', type: 'switch', element: 'switch', label: tStr('Автопроверка включена'), description: tStr('Выключатель всей автоматики. Ручная кнопка проверки в разделе импорта работает независимо.'), value: !!chk.chk_enabled },
				{ id: 'chk_on_play', type: 'switch', element: 'switch', label: tStr('Неудачные включения станций'), description: tStr('Ткнули — не заиграла: пробуется интернет. Есть сеть — попытка фиксируется тихо. Снова ткнули в ту же станцию в пределах окна повтора и опять не заиграла — штраф; набран порог — ИЗОЛЯТОР. Листание списков штрафов не создаёт. Заиграла — штрафы обнуляются, из ИЗОЛЯТОРА станция возвращается сразу.'), value: !!chk.chk_on_play },
				{ id: 'chk_idle', type: 'switch', element: 'switch', label: tStr('Проверка в простое после загрузки'), description: tStr('Если после загрузки системы музыку не включили, плагин прогонит проверку по списку: сначала ИЗОЛЯТОР, затем остальные. Включение музыки мгновенно останавливает прогон.'), value: !!chk.chk_idle },
				{ id: 'chk_orphans', type: 'switch', element: 'switch', label: tStr('Автоочистка осиротевших привязок'), description: tStr('В конце прогона удаляются привязки категорий и логотипов, чьих станций больше нет в «Мои веб-радио».'), value: !!chk.chk_orphans },
				mkSel('chk_strikes', tStr('Порог ареста (неудач до ИЗОЛЯТОРА)'), tStr('Сколько неудач накапливается до перевода станции в ИЗОЛЯТОР. Больше — больше прощения тоннелям и паркингам.'), [2, 3, 4, 5], chk.chk_strikes),
				mkSel('chk_idle_wait', tStr('Окно простоя после загрузки (минут)'), tStr('Сколько минут тишины после старта системы ждать перед фоновым прогоном. Включите музыку раньше — окно захлопнется без прогона.'), [2, 3, 5, 10], chk.chk_idle_wait),
				mkSel('chk_timeout', tStr('Таймаут ответа потока (секунд)'), tStr('Сколько ждать ответа сервера станции при проверке.'), [5, 8, 12], chk.chk_timeout),
				mkSel('chk_pause', tStr('Пауза между станциями (секунд)'), tStr('Пауза между последовательными проверками в прогоне.'), [1, 2, 5], chk.chk_pause),
				mkSel('chk_limit', tStr('Максимум станций за прогон'), tStr('Чтобы не расходовать мобильный трафик. 0 — проверять все станции.'), [10, 25, 50, 0], chk.chk_limit, tStr('все станции')),
				mkSel('chk_retap', tStr('Окно повтора (минут)'), tStr('Сколько минут тап по той же станции после её неудачи считается повторным: только повторная неудача даёт штраф. Первая — тихая пометка без штрафа.'), [5, 15, 30, 60], chk.chk_retap),
				{ id: 'chk_after_stop', type: 'switch', element: 'switch', label: tStr('Проверка после остановки музыки'), description: tStr('Плагин услышал настоящий останов воспроизведения (не паузу) — через окно тишины запускается прогон по списку: удобно, когда музыка выключена на время разговора или стоянки. Включение музыки раньше окна гасит таймер без прогона.'), value: !!chk.chk_after_stop },
				mkSel('chk_stop_wait', tStr('Окно тишины после останова (минут)'), tStr('Сколько минут тишины после останова музыки ждать перед прогоном. Пауза остановом не считается — только настоящий останов потока.'), [5, 10, 15, 30], chk.chk_stop_wait),
				{ id: 'chk_probe_url', type: 'text', element: 'input', label: tStr('Пробный адрес для проверки интернета'), description: tStr('Любой URL, который отвечает быстро. Менять стоит, только если сеть блокирует дефолтный адрес.'), value: String(chk.chk_probe_url || '') }
			],
			onSave: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'autoCheckSave' },
			saveButton: { label: tStr('Сохранить'), data: ['chk_enabled', 'chk_on_play', 'chk_idle', 'chk_orphans', 'chk_strikes', 'chk_idle_wait', 'chk_timeout', 'chk_pause', 'chk_limit', 'chk_retap', 'chk_stop_wait', 'chk_after_stop', 'chk_probe_url'] }
		});

		// v1.7.9: секция «Обслуживание» — перезапуск Volumio с подтверждением
		uiconf.sections.push({
			id: 'radio_library_section_maint',
			element: 'section',
			label: 'Обслуживание',
			icon: 'fa fa-power-off',
			description: tStr('Перезапуск службы Volumio без терминала: включите выключатель и нажмите «Сохранить». Рестарт прервёт воспроизведение; интерфейс оживёт сам через 20–40 секунд.'),
			content: [
				{ id: 'rstart_confirm', type: 'switch', element: 'switch', label: tStr('Подтверждаю перезапуск'), description: tStr('После сохранения рестарт произойдёт через 5 секунд. При следующем открытии настроек выключатель верните в выключенное состояние.'), value: false }
			],
			onSave: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'saveRestartCheck' },
			saveButton: { label: tStr('Сохранить'), data: ['rstart_confirm'] }
		});

		// v2.0: секция «Язык интерфейса» — по умолчанию English, выбор сохраняется
		uiconf.sections.push({
			id: 'radio_library_section_lang',
			element: 'section',
			label: tStr('Язык интерфейса'),
			icon: 'fa fa-language',
			description: tStr('По умолчанию — English. Выберите язык и нажмите «Сохранить», затем обновите страницу (F5).'),
			content: [
				{
					id: 'ui_lang',
					type: 'select',
					element: 'select',
					label: tStr('Язык интерфейса'),
					value: { value: CURRENT_LANG, label: CURRENT_LANG === 'en' ? 'English' : 'Русский' },
					options: [
						{ value: 'ru', label: 'Русский' },
						{ value: 'en', label: 'English' }
					]
				}
			],
			onSave: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'saveLanguage' },
			saveButton: { label: 'Сохранить', data: ['ui_lang'] }
		});

		// v1.7.0: «О плагине» — в самом конце списка секций, с версией и датой релиза
		const relDate = PLUGIN_RELEASE_DATE.split('-').reverse().join('.');

		// v2.0.6: секция «Обновления» — перед «О плагине»
		const upInfo = (function () {
			try {
				const f = self.commandRouter.pluginManager.getConfigurationFile(self.context, 'config.json');
				const cfg = JSON.parse(fs.readFileSync(f, 'utf8') || '{}');
				return (cfg && cfg.upd_github && cfg.upd_github.version) ? cfg.upd_github : null;
			} catch (e) { return null; }
		})();
		const upNote = upInfo
			? tStr('На GitHub: ') + upInfo.version + (upInfo.date ? tStr(' от ') + upInfo.date.split('-').reverse().join('.') : '')
			: tStr('ещё не проверяли');
		uiconf.sections.push({
			id: 'radio_library_section_updates',
			element: 'section',
			label: tStr('Обновления'),
			icon: 'fa fa-refresh',
			description: tStr('Обновление из GitHub заменяет только файлы кода: станции, категории, логотипы и настройки не затрагиваются. «Проверить обновления» показывает обе версии — локальную и на GitHub с датой релиза, «Обновить» — сохраняет прежние файлы кода в .bak-копии и заменяет файлы кода; затем перезапустите Volumio в секции «Обслуживание».'),
			content: [
				{ id: 'upd_local_ver', type: 'text', element: 'text', label: tStr('Установлена'), description: PLUGIN_VERSION + tStr(' от ') + relDate },
				{ id: 'upd_github_ver', type: 'text', element: 'text', label: tStr('На GitHub'), description: upNote },
				{ id: 'upd_check_btn', type: 'button', element: 'button', label: tStr('Проверить обновления'), value: tStr('Проверить обновления'), onClick: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'checkUpdates' } },
				{ id: 'upd_install_btn', type: 'button', element: 'button', label: tStr('Обновить'), value: tStr('Обновить'), onClick: { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'updateNow' } }
			]
		});
		uiconf.sections.push({
			id: 'radio_library_section_info',
			element: 'section',
			label: 'О плагине — ' + PLUGIN_VERSION + ' (' + relDate + ')',
			icon: 'fa fa-info-circle',
			description: tStr('Станции хранятся в нативных «Мои веб-радио». Управление категориями — секция «Категории», назначения и удаление станций — секция «Назначение Категорий и удаление станций». После каждой операции зайдите в настройки заново (F5), чтобы увидеть свежие списки.'),
			content: [
				{ id: 'radio_library_info_0', type: 'text', element: 'text', label: 'Версия', description: PLUGIN_VERSION + tStr(' от ') + relDate },
				{ id: 'radio_library_info_1', type: 'text', element: 'text', label: tStr('Станций в базе'), description: String(stations.length) },
				{ id: 'radio_library_info_2', type: 'text', element: 'text', label: 'Категорий', description: String(data.categories.length) },
				{ id: 'radio_library_info_3', type: 'text', element: 'text', label: tStr('Список категорий'), description: data.categories.map(function (c) { return c.label; }).join(', ') || tStr('нет') },
				{ id: 'radio_library_info_4', type: 'text', element: 'text', label: tStr('Последняя проверка'), description: lastCheckInfo },
				{ id: 'radio_library_info_5', type: 'text', element: 'text', label: tStr('Последний импорт'), description: lastImportInfo }
			]
		});

		// v1.6.3: названия секций и кнопок задаём в рантайме — UIConfig.json не трогаем
		try {
			uiconf.sections.forEach(function (secR) {
				if (!secR) return;
				let blob = '';
				try { blob = JSON.stringify(secR); } catch (e) {}
				// v1.7.5: пиктограммы статических секций — в UIConfig.json их не было;
				// подбираем по методу секции, остальным — нейтральная шестерёнка
				// v1.7.5b: иконка в UIConfig.json могла прийти без префикса «fa » —
				// такой класс не отрисовывается; дополняем префикс, если его нет
				if (secR.icon && String(secR.icon).indexOf('fa ') !== 0) { secR.icon = 'fa ' + secR.icon; }
				else if (!secR.icon) {
					if (blob.indexOf('savePlaylist') !== -1) secR.icon = 'fa fa-download';
					else if (blob.indexOf('checkExisting') !== -1) secR.icon = 'fa fa-check-circle-o';
					else if (blob.indexOf('exportList') !== -1) secR.icon = 'fa fa-upload';
					else if (blob.indexOf('restoreLibrary') !== -1) secR.icon = 'fa fa-undo';
					else secR.icon = 'fa fa-cog';
				}
				if (blob.indexOf('exportList') !== -1) {
					secR.label = tStr('Экспортировать Play-List и Backup');
					secR.description = tStr('Создаёт плейлист M3U, JSON-выгрузку и ZIP-архив: станции «МОИ РАДИО», категории, логотипы, резервы и настройки. Ссылки на файлы — в полях ниже, их можно открыть и сохранить.');
					(secR.content || []).forEach(function (it) {
						if (it && it.element === 'button') {
							it.value = tStr('Экспорт');
							if ('label' in it) it.label = tStr('Экспорт');
						}
					});
				}
				if (blob.indexOf('restoreLibrary') !== -1) {
					secR.label = tStr('Восстановление из архива');
					secR.description = tStr('Возвращает снимок библиотеки из ZIP-архива экспорта: станции «МОИ РАДИО», категории, логотипы, резервы и настройки. Вставьте USB-носитель с архивом — он появится в списке источников (или нажмите «Поиск»), выберите источник и нажмите «Восстановить». Архив создаётся кнопкой «Экспорт» и сам записывается на все подключённые носители (radio-images-backup.zip в корне). Текущее состояние библиотеки перед восстановлением сохраняется в резервные копии .bak. Подробности операций — в файле restore-report.txt в папке плагина. После «Поиск» обновите страницу (F5), чтобы новые источники появились в списке.');
					(secR.content || []).forEach(function (it) {
						if (it && it.element === 'button') {
							it.value = tStr('Восстановить');
							if ('label' in it) it.label = tStr('Восстановить');
						}
					});
					// v1.7.12: кнопка «Восстановить» — секционная (внизу секции),
					// её нажатие отправляет и выбранное значение списка источников
					for (let bi = secR.content.length - 1; bi >= 0; bi--) {
						if (secR.content[bi] && secR.content[bi].element === 'button') secR.content.splice(bi, 1);
					}
					const srcs = self.scanArchiveSources();
					let savedId = '';
					try { savedId = String(self.readConfig().restore_source_id || ''); } catch (eS2) {}
					const srcOpts = [];
					let curOpt = { value: '', label: srcs.length ? tStr('— выберите источник —') : tStr('— архивов нет: вставьте носитель и нажмите «Поиск» —') };
					for (let si = 0; si < srcs.length; si++) {
						srcOpts.push({ value: srcs[si].id, label: srcs[si].label });
						if (srcs[si].id === savedId) curOpt = { value: srcs[si].id, label: srcs[si].label };
					}
					secR.content.push({
						id: 'rl_restore_source',
						type: 'select',
						element: 'select',
						label: tStr('Источник архива'),
						value: curOpt,
						options: [curOpt].concat(srcOpts.filter(function (o) { return o.value !== curOpt.value; }))
					});
					secR.onSave = { type: 'controller', endpoint: 'music_service/radio-for-me', method: 'restoreLibrary' };
					secR.saveButton = { label: tStr('Восстановить'), data: ['rl_restore_source'] };
					secR.content.push({
						id: 'rl_rescan_btn',
						type: 'button',
						element: 'button',
						label: tStr('Поиск'),
						value: tStr('Поиск'),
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

// ---------- Методы сохранения ----------

// v1.7.0: единое сохранение секции «Категории» (добавление / переименование / удаление)
// payload: {combo_sel, combo_name, combo_confirm}
// Правила: ИЗОЛЯТОР нельзя удалить и переименовать; категорию с привязанными
// станциями удалить нельзя — проверка выполняется на обоих шагах подтверждения.
RadioForMe.prototype.categoryComboSave = function (payload) {
	const self = this;
	const defer = libQ.defer();
	try {
		const sel = String(self.plainValue(payload.combo_sel) || '').trim();
		const name = String(self.plainValue(payload.combo_name) || '').trim();
		const confirmOn = (payload && payload.combo_confirm !== undefined) ? !!self.plainValue(payload.combo_confirm) : false;
		const nowTs = Date.now();

		if (!sel) {
			self.toast('info', tStr('Выберите категорию или «➕ Новая категория»'));
			defer.resolve({});
			return defer.promise;
		}

		const sd = self.loadData();
		sd.pendingCatDelete = (sd.pendingCatDelete && typeof sd.pendingCatDelete === 'object') ? sd.pendingCatDelete : {};

		// Новая категория
		if (sel === '__new_cat__') {
			if (!name) {
				self.toast('info', tStr('Впишите имя новой категории и нажмите «Сохранить»'));
				defer.resolve({});
				return defer.promise;
			}
			if (sd.categories.some(function (c) { return c.label === name; })) {
				self.toast('error', tStr('Категория «') + name + tStr('» уже есть'));
				defer.resolve({});
				return defer.promise;
			}
			if (confirmOn) {
				self.toast('info', tStr('Выключатель «Подтверждаю удаление» включён, а создаётся категория — выключите его'));
			}
			const id = 'c' + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
			sd.categories.push({ id: id, label: name });
			fs.writeFileSync(STATIONS_FILE, JSON.stringify(sd, null, 2) + '\n');
			self.logger.info('[radio-for-me] категория добавлена: ' + name);
			self.toast('success', tStr('Категория «') + name + tStr('» добавлена. Откройте настройки плагина заново (F5)'));
			defer.resolve({});
			return defer.promise;
		}

		const cat = sd.categories.filter(function (c) { return String(c.id) === sel; })[0];
		if (!cat) {
			self.toast('error', tStr('Категория не найдена. Обновите страницу настроек'));
			defer.resolve({});
			return defer.promise;
		}

		const isQuarantine = (cat.id === QUARANTINE_CAT_ID) || (cat.label === QUARANTINE_CAT);

		// Удаление: выключатель включён, название пустое
		if (confirmOn && !name) {
			if (isQuarantine) {
				self.toast('error', tStr('Категорию ИЗОЛЯТОР удалить нельзя'));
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
						self.toast('info', tStr('«') + cat.label + tStr('» не удалена: в ней ') + used[cat.id] + ' ' + self.stationWord(used[cat.id]) + tStr('. Сначала переведите ') + (used[cat.id] === 1 ? tStr('её') : tStr('их')) + tStr(' в другую категорию'));
						defer.resolve({});
						return;
					}
					const pend = sd.pendingCatDelete;
					const ts = pend[cat.id];
					if (typeof ts === 'number' && nowTs - ts <= 60000) {
						// подтверждение — удаляем (по образцу прежнего deleteCategorySave)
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
						self.logger.info('[radio-for-me] категория удалена: ' + cat.label);
						self.toast('success', tStr('Категория «') + cat.label + tStr('» удалена. Откройте настройки плагина заново (F5)'));
						defer.resolve({});
						return;
					}
					// первая фаза: пометка (или обновление устаревшей пометки)
					pend[cat.id] = nowTs;
					fs.writeFileSync(STATIONS_FILE, JSON.stringify(sd, null, 2) + '\n');
					self.toast('info', tStr('Категория «') + cat.label + tStr('» помечена к удалению. Нажмите «Сохранить» ещё раз в течение минуты для подтверждения'));
					defer.resolve({});
				} catch (e) {
					self.logger.error('[radio-for-me] categoryComboSave: ' + e.stack);
					self.toast('error', tStr('Ошибка удаления категории'));
					defer.resolve({});
				}
			}).fail(function () {
				self.toast('error', tStr('Не удалось получить список станций'));
				defer.resolve({});
			});
			return defer.promise;
		}

		// Переименование
		if (isQuarantine && name && name !== cat.label) {
			self.toast('error', tStr('Категорию ИЗОЛЯТОР переименовывать нельзя'));
			defer.resolve({});
			return defer.promise;
		}
		if (!name || name === cat.label) {
			if (confirmOn) {
				self.toast('info', tStr('Выключатель «Подтверждаю удаление» включён: выберите категорию и оставьте «Название» пустым, чтобы пометить её к удалению. Если удалять нечего — выключите выключатель'));
			} else {
				self.toast('info', tStr('Изменений нет. Новая категория — «➕ Новая категория» + имя; переименование — категория + новое имя; удаление — категория + пустое имя + «Подтверждаю удаление»'));
			}
			defer.resolve({});
			return defer.promise;
		}
		if (sd.categories.some(function (c) { return String(c.id) !== cat.id && c.label === name; })) {
			self.toast('error', tStr('Имя «') + name + tStr('» уже занято'));
			defer.resolve({});
			return defer.promise;
		}
		const oldLabel = cat.label;
		cat.label = name;
		delete sd.pendingCatDelete[cat.id];
		fs.writeFileSync(STATIONS_FILE, JSON.stringify(sd, null, 2) + '\n');
		self.logger.info('[radio-for-me] категория переименована: ' + oldLabel + ' -> ' + name);
		self.toast('success', tStr('Категория «') + oldLabel + tStr('» переименована в «') + name + tStr('». Откройте настройки плагина заново (F5)'));
		defer.resolve({});
	} catch (e) {
		this.logger.error('[radio-for-me] categoryComboSave: ' + e.stack);
		this.toast('error', tStr('Ошибка сохранения категории'));
		defer.reject(e);
	}
	return defer.promise;
};

// Сохранение назначений категорий: payload вида {cat_<hash>: 'categoryId', ...}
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
		// v1.6.4: метки «🗑 Удалить станцию» идут в stations.json (pendingDelete,
		// со временем первой пометки); в config.json они не попадают
		const sd = self.loadData();
		sd.pendingDelete = (sd.pendingDelete && typeof sd.pendingDelete === 'object') ? sd.pendingDelete : {};
		// v1.6.5: старые метки могли храниться под «голым» хэшем (без cat_) —
		// переводим их на полный ключ, чтобы совпадали с encodeId(uri)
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
			const enc = String(k); // v1.6.5: полный ключ «cat_<hash>» — совпадает с encodeId(uri)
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
		self.logger.info('[radio-for-me] сохранено назначений: ' + applied + ', помечено к удалению: ' + marked + ', снято меток: ' + unmarked + ', подтверждение: ' + (confirmOn ? 'вкл' : 'выкл'));
		if (confirmOn) {
			// v1.6.4: выключатель включён — работает подтверждение удаления
			const pend = sd.pendingDelete;
			const encs = Object.keys(pend);
			if (!encs.length) {
				self.toast('info', tStr('Выключатель «Подтверждаю удаление» включён, но помеченных станций нет — выключите его'));
			} else {
				const stale = encs.filter(function (e) {
					return typeof pend[e] !== 'number' || nowTs - pend[e] > 60000;
				});
				if (stale.length === encs.length) {
					// пометки старше минуты: перезапоминаем, удаление — на следующем нажатии
					encs.forEach(function (e) { pend[e] = nowTs; });
					fs.writeFileSync(STATIONS_FILE, JSON.stringify(sd, null, 2) + '\n');
					self.toast('info', tStr('Пометки сделаны больше минуты назад. Нажмите «Сохранить» ещё раз для подтверждения удаления'));
				} else {
					self.deleteMarkedSave({ encs: encs });
				}
			}
		} else if (marked) {
			self.toast('info', tStr('Категории сохранены. К удалению помечено: ') + marked + ' ' + self.stationWord(marked) + tStr(' — включите «Подтверждаю удаление» и нажмите «Сохранить»'));
		} else if (unmarked) {
			self.toast('success', tStr('Категории сохранены. Сняты пометки к удалению: ') + unmarked);
		} else {
			self.toast('success', tStr('Категории сохранены. Откройте настройки плагина заново, чтобы увидеть счётчики'));
		}
		defer.resolve({});
	} catch (e) {
		this.logger.error('[radio-for-me] saveCategories: ' + e.stack);
		this.toast('error', tStr('Не удалось сохранить категории'));
		defer.reject(e);
	}
	return defer.promise;
};

// ---------- Удаление станций ----------

// Полная зачистка следов станции по её uri: назначение категории в
// системном конфиге, запись в библиотеке, логотип, запись расширенных
// данных (резервы, история изолятора). Вызывается после штатного удаления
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
				self.logger.info('[radio-for-me] убрана запись станции из библиотеки');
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
				self.logger.info('[radio-for-me] убрана запись станции из расширенных данных');
			}
		}
	} catch (e) {
		self.logger.error('[radio-for-me] purgeStationData data: ' + e.message);
	}
};

// Удаление отмеченных станций (v1.6.4): вызывается из saveCategories,
// когда включён выключатель «Подтверждаю удаление» и пометки свежие.
// payload {encs: [код uri, ...]}. Удаление штатное: removeMyWebRadio +
// purgeStationData, метки после удаления снимаются.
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
					// подчистка зависших меток: станция уже удалена вне настроек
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
					self.toast('info', tStr('Помеченные станции не найдены — метки сняты'));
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
						self.toast('success', tStr('Удалено станций: ') + targets.length + tStr('. Выключите «Подтверждаю удаление» и переоткройте настройки (F5)'));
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
						self.logger.info('[radio-for-me] отмеченная станция удалена: ' + st.name);
						next();
					};
					if (p && typeof p.then === 'function') p.then(doneOne).fail(doneOne);
					else doneOne();
				};
				next();
			} catch (e) {
				self.logger.error('[radio-for-me] deleteMarkedSave: ' + e.stack);
				self.toast('error', tStr('Ошибка удаления отмеченных'));
				defer.resolve({});
			}
		}).fail(function () {
			defer.resolve({});
		});
	} catch (e) {
		self.logger.error('[radio-for-me] deleteMarkedSave: ' + e.stack);
		self.toast('error', tStr('Ошибка удаления отмеченных'));
		defer.reject(e);
	}
	return defer.promise;
};

// Автоподчистка хвостов: если станцию удалили в «Мои веб-радио», при
// следующем открытии дерева выметаются её следы — записи без живых uri,
// логотипы, назначения категорий. Изолированные станции не трогаются: их
// записи осознанно живут вне нативного списка (карантин импорта).
// Резервы живых станций защищены — uri из их списков alternates сохраняются.
// Очистка не чаще раза в минуту
RadioForMe.prototype.sweepOrphans = function (stations) {
	const self = this;
	// v1.7.2: подчистка сирот под управлением настройки «Автоочистка сирот»
	if (!self.readCheckCfg().chk_orphans) return;
	const now = Date.now();
	if (self._lastSweep && now - self._lastSweep < 60000) return;
	if (!Array.isArray(stations) || !stations.length) {
		self.logger.warn('[radio-for-me] sweepOrphans: нативный список недоступен — подчистка пропущена');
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

		// uri, живущие как резервы живых станций: их трогать нельзя
		const reserved = {};
		((data && data.stations) || []).forEach(function (s) {
			if (s && s.uri && native[String(s.uri).trim()] && Array.isArray(s.alternates)) {
				s.alternates.forEach(function (a) {
					const t = String(a).trim();
					if (t) reserved[t] = true;
				});
			}
		});

		// библиотека: осиротевшие записи и их логотипы
		const removedLab = [];
		if (lab && Array.isArray(lab.stations)) {
			lab.stations = lab.stations.filter(function (s) {
				if (!s || !s.uri) return true;
				const u = String(s.uri).trim();
				if (s.offList) return true; // v1.5: сохранена при замене списка
				if (s.category === QUARANTINE_CAT_ID) return true; // v1.5: карантин живёт вне списка намеренно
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
				self.logger.info('[radio-for-me] автоподчистка: убрано записей из библиотеки: ' + removedLab.length);
			}
		}

		// системный конфиг: назначения осиротевших станций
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

		// расширенные данные: убираем только записи, у которых мёртв и
		// первичный uri, и все резервы. Резервы живых станций не трогаем —
		// за их живость отвечает проверка станций
		if (data && Array.isArray(data.stations)) {
			const before = data.stations.length;
			data.stations = data.stations.filter(function (s) {
				if (!s || !s.uri) return true;
				const u = String(s.uri).trim();
				if (s.offList) return true; // v1.5: сохранена при замене списка
				if (s.category === QUARANTINE_CAT) return true; // v1.5: карантин не трогаем — как в комментарии
				if (native[u] || reserved[u]) return true;
				if (Array.isArray(s.alternates) && s.alternates.some(function (a) {
					return native[String(a).trim()] || reserved[String(a).trim()];
				})) return true;
				return false;
			});
			if (data.stations.length !== before) {
				fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n');
				self.logger.info('[radio-for-me] автоподчистка: убрано записей из расширенных данных: ' + (before - data.stations.length));
			}
		}
	} catch (e) {
		self.logger.error('[radio-for-me] sweepOrphans: ' + e.message);
	}
};

// v1.7.2: === Автопроверка станций ===
// Триггеры: тап по станции (штраф за то, что не заиграла) и окно простоя
// после загрузки; ручная кнопка проверки в разделе импорта остаётся как была.
// Каждое действие начинается с пробы интернета: без сети штрафы не начисляются
// и прогоны не начинаются («режим сети»). Прогон останавливается, если заиграла
// музыка. Движок: GET-запрос, соединение обрывается сразу после заголовков —
// эфир не читается, память и трафик не расходуются.

// Настройки по умолчанию (config.json, ключи chk_*)
const CHK_DEFAULTS = {
	chk_enabled: true,   // главный выключатель автопроверки
	chk_on_play: true,   // штраф станциям, которые не заиграли
	chk_idle: true,      // проверка в простое после загрузки
	chk_orphans: true,   // автоочистка осиротевших привязок в конце прогона
	chk_strikes: 3,      // неудач до отправки в ИЗОЛЯТОР
	chk_idle_wait: 3,    // минут тишины после загрузки перед прогоном
	chk_timeout: 8,      // секунд на ответ потока
	chk_pause: 2,        // секунд между станциями в прогоне
	chk_limit: 0,        // максимум станций за прогон (0 — все)
	chk_retap: 15,       // минут до «повторной неудачи» (штраф)
	chk_after_stop: true, // прогон после настоящего останова воспроизведения
	chk_stop_wait: 15,   // минут тишины после останова перед прогоном
	chk_probe_url: 'http://ya.ru'
};

// Длительность ожидания «заиграла или нет» после тапа по станции
const CHK_FAIL_WAIT = 12000;
// v2.0.21: сколько секунд ждать начала воспроизведения после добавления в
// очередь, прежде чем поток считать мёртвым
const DEAD_STREAM_WAIT = 10000;


// Свежие настройки автопроверки: config.json поверх значений по умолчанию.
// Кэш на 5 секунд: readCheckCfg вызывается на каждом pushState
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

// Проба интернета: один быстрый запрос. Любой ответ (даже 404) — сеть есть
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

// Играет ли музыка: свежее состояние от socket.io, затем stateMachine;
// если узнать нельзя — null, и вызывающий не рискует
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

// Лёгкая проверка потока: GET, ответ обрывается после заголовков,
// редиректы до трёх раз, таймаут из настроек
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

// v2.0.30: проба адреса мимо MPD — живость решает сеть, а не мигания плеера
RadioForMe.prototype.probeUriAlive = function (uri, cb) {
	this.probeStream(String(uri).trim(), this.readCheckCfg().chk_timeout * 1000, cb);
};

// v2.0.30: живой по пробе поток не хоронится — пауза 2,5 секунды (плеер
// успокаивается, как перед тапом) и повторная подача того же потока —
// эквивалент тапа. До двух раз; не стартовал — честная остановка каскада:
// без похорон, без вердикта, без штрафа, указатель остаётся на потоке
RadioForMe.prototype.replayAliveStream = function (primary, rec, chain, attemptUri) {
	const self = this;
	const key = String(attemptUri).trim();
	self._replayCount = self._replayCount || {};
	const n = self._replayCount[key] || 0;
	if (n >= 2) {
		delete self._replayCount[key];
		self._deadBusy = false;
		// v2.0.31: минута тишины после остановки каскада — иначе окно попытки
		// перезапускает циклы проб и подач каждые ~10 секунд (журнал: остановка,
		// затем снова «повторная подача (1-я)»); тап при этом ничем не скован
		self._replayStop = self._replayStop || {};
		self._replayStop[key] = Date.now();
		if (self._playAttempts) delete self._playAttempts[key];
		self.logger.warn('[radio-for-me] сторож потока: ' + key.slice(0, 90) + ' жив по пробе, но не стартует — каскад остановлен без похорон и штрафа');
		self.toast('error', tStr('Поток не стартовал — тапните по станции ещё раз'));
		return;
	}
	self._replayCount[key] = n + 1;
	self._tapPointers = self._tapPointers || {};
	self._tapPointers[primary] = key;
	self.logger.warn('[radio-for-me] сторож потока: ' + key.slice(0, 90) + ' жив по пробе — пауза и повторная подача (' + (n + 1) + '-я)');
	setTimeout(function () {
		self.markPlayAttempt(key);
		self.playUriWithRetry(key, rec.name || key, function (ok) {
			self._deadBusy = false;
			if (ok) self.logger.info('[radio-for-me] сторож потока: повторная подача подтверждена → ' + key);
			else self.replayAliveStream(primary, rec, chain, key);
		});
	}, 2500);
};

// v2.0.30: врата похорон — похороны только по факту сети. Сначала проба
// интернета (сети нет — каскад остановлен, ничего не хоронится и не
// штрафуется), затем проба адреса мимо MPD: мёртв — похороны и следующий
// живой; жив — повторная подача. Вердикт «вся цепочка не отвечает»
// поднимается только когда все пробы согласились
RadioForMe.prototype.gateBurial = function (primary, rec, chain, attemptUri) {
	const self = this;
	// v2.0.31: сразу после честной остановки каскада (жив по пробе, но не
	// стартовал) — минута тишины: циклы проб не заводятся, тап остаётся
	// главным путём запуска
	const kStop = String(attemptUri || '').trim();
	if (self._replayStop && self._replayStop[kStop] && Date.now() - self._replayStop[kStop] < 60000) {
		if (self._playAttempts) delete self._playAttempts[kStop];
		return;
	}
	if (self._checkRunning || self._deadBusy) return;
	self._deadBusy = true;
	self.probeInternet(function (net) {
		if (!net) {
			self._networkMode = true;
			self._networkModeTs = Date.now();
			self._deadBusy = false;
			self.logger.warn('[radio-for-me] сторож потока: сети нет — похороны отменены, каскад остановлен');
			return;
		}
		self.probeUriAlive(attemptUri, function (alive) {
			if (alive) self.replayAliveStream(primary, rec, chain, attemptUri);
			else self.buryAndContinue(primary, rec, chain, attemptUri);
		});
	});
};

// v2.0.30: похороны подтверждены пробой — адрес в сессионный набор, следующий
// живой поток; живых нет — вердикт «вся цепочка» (со свежей перепроверкой)
RadioForMe.prototype.buryAndContinue = function (primary, rec, chain, attemptUri) {
	const self = this;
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
		// v2.0.25: вердикт только по свежему состоянию с перепроверкой
		self._deadBusy = false;
		self.confirmChainDead(primary, rec, chain);
		return;
	}
	self._tapPointers = self._tapPointers || {};
	self._tapPointers[primary] = target;
	self.logger.warn('[radio-for-me] сторож потока: ' + String(attemptUri).slice(0, 90) + ' похоронен → перехожу на ' + target);
	self.toast('error', tStr('Поток не отвечает — перехожу на резерв: ') + (rec.name || target));
	self.markPlayAttempt(target);
	self.playUriWithRetry(target, rec.name || target, function (ok) {
		self._deadBusy = false;
		if (ok) self.logger.info('[radio-for-me] сторож потока: переход подтверждён → ' + target);
		else self.gateBurial(primary, rec, chain, target);
	});
};

// v2.0.6: секция «Обновления» — проверка и установка обновления с GitHub
// Скачиваем package.json репозитория (raw) и сравниваем версии; обновление —
// git checkout только файлов кода, данные плагина не затрагиваются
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

// Ссылка на raw-файлы репозитория и имя ветки — из локального git (клона);
// если папка не git — оба значения пустые, работают типовые ветки master/main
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

// Сравнение версий (любое число сегментов): 1 — a новее, -1 — b новее, 0 — равны
// v2.0.11: раньше сравнивались только первые три сегмента (2.0.10.1 == 2.0.10)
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

// Проверка обновлений: версия и дата релиза — из package.json репозитория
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
				self.logger.warn('[radio-for-me] проверка обновлений не удалась: GitHub недоступен или плагин не из git');
				self.toast('info', tStr('Обновления проверить не удалось: GitHub недоступен или плагин установлен не из git'));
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
				const gd = pkg.releaseDate ? tStr(' от ') + String(pkg.releaseDate).split('-').reverse().join('.') : '';
				const cmp = vcmp(gv, PLUGIN_VERSION);
				if (cmp > 0) {
					self.toast('info', tStr('Доступно обновление: локально ') + PLUGIN_VERSION + tStr(' — на GitHub ') + gv + gd + tStr('. Нажмите «Обновить» в секции «Обновления»'));
				} else if (cmp === 0) {
					self.toast('success', tStr('Обновлений нет: локально ') + PLUGIN_VERSION + tStr(' — на GitHub ') + gv + gd);
				} else {
					self.toast('info', tStr('На GitHub ') + gv + gd + tStr(', а локально ') + PLUGIN_VERSION + tStr(' — установленная новее, обновление не требуется'));
				}
				self.saveUpdInfo({ version: gv, date: pkg.releaseDate || '', ts: Date.now() });
			});
		};
		attempt();
	});
};

// Обновление: сверяем версию в репозитории, затем git fetch + checkout только
// файлов кода. stations.json, stations-data.json, config.json, снимок списка
// и images/ физически не участвуют — конфликтов с данными не бывает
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
				self.toast('error', tStr('Обновление не удалось: файлы кода не заменились. Попробуйте обновить через SSH (см. README)'));
				return;
			}
			let nv = '';
			try { nv = 'v' + String(JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8')).version).replace(/^v/i, ''); } catch (e) {}
			if (nv) self.toast('success', tStr('Обновлено до ') + nv + tStr('. Перезапустите Volumio в секции «Обслуживание»') + tStr('. Прежние файлы кода сохранены в *.bak'));
			else self.toast('success', tStr('Файлы кода обновлены. Перезапустите Volumio в секции «Обслуживание»') + tStr('. Прежние файлы кода сохранены в *.bak'));
			self.logger.info('[radio-for-me] обновление с GitHub применено: ' + nv);
		}
		const attempt = function () {
			if (idx >= urls.length) {
				self.toast('error', tStr('Обновление не удалось: GitHub недоступен. Попробуйте позже или обновите через SSH (см. README)'));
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
				const gd = pkg.releaseDate ? tStr(' от ') + String(pkg.releaseDate).split('-').reverse().join('.') : '';
				if (vcmp(gv, PLUGIN_VERSION) <= 0) {
					self.toast('info', tStr('На GitHub ') + gv + gd + tStr(', а локально ') + PLUGIN_VERSION + tStr(' — обновление не требуется'));
					return;
				}
				run('git fetch origin', function (errF) {
					if (errF) {
						self.toast('error', tStr('Обновление не удалось: GitHub недоступен. Попробуйте позже или обновите через SSH (см. README)'));
						return;
					}
					// v2.0.7: .bak-копии файлов кода перед заменой (откат — командой cp)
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
							self.toast('error', tStr('Обновление не удалось: не удалось определить ветку репозитория. Обновите через SSH (см. README)'));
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


// Кэш uri станций: не читаем список на каждый pushState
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

// Слежение за плеером: socket.io на localhost:3000
RadioForMe.prototype.initPlayWatch = function () {
	const self = this;
	if (self._sock) return;
	try {
		let ioMod = null;
		try { ioMod = require('/volumio/node_modules/socket.io-client'); }
		catch (e1) { try { ioMod = require('socket.io-client'); } catch (e2) {} }
		if (!ioMod) {
			self.logger.warn('[radio-for-me] socket.io-client недоступен — штрафы при включении отключены');
			return;
		}
		self._stateHandler = function (state) { self.onPlayerState(state); };
		self._sock = ioMod.connect('http://localhost:3000');
		self._sock.on('pushState', self._stateHandler);
		self.logger.info('[radio-for-me] playWatch: слежу за состоянием плеера');
	} catch (e) {
		self.logger.error('[radio-for-me] initPlayWatch: ' + e.message);
	}
};

// Обработка pushState: любое начало воспроизведения снимает висящую попытку —
// пользователь переключился, а не станция умерла. Неиграющее состояние станции
// запускает таймер: если музыка так и не началась, попытка фиксируется тихо.
// Штраф — только при повторной неудаче той же станции в пределах окна повтора
RadioForMe.prototype.onPlayerState = function (state) {
	const self = this;
	const uri = String((state && state.uri) || '').trim();
	const status = String((state && state.status) || '');
	self._lastPushTs = Date.now();
	self._lastStatus = status;
	self._lastStateUri = uri;

	const cfg = self.readCheckCfg();
	if (!cfg.chk_enabled) return;

	// «Режим сети» не вечен: через 10 минут снимается сам
	if (self._networkMode && self._networkModeTs && Date.now() - self._networkModeTs > 600000) {
		self._networkMode = false;
		self._networkModeTs = 0;
	}

	// v1.7.4: настоящий останов — окно тишины; игра — таймер гасится
	if (status === 'stop' && cfg.chk_after_stop) {
		if (self._stopTimer) { try { clearTimeout(self._stopTimer); } catch (e) {} }
		self._stopTimer = setTimeout(function () {
			self._stopTimer = null;
			self.runCheckRound(tStr('тишина после останова'));
		}, (cfg.chk_stop_wait || 15) * 60000);
	}
	if (status === 'play' && self._stopTimer) {
		try { clearTimeout(self._stopTimer); } catch (e) {}
		self._stopTimer = null;
	}
	if (status === 'play') {
		// Заиграло что угодно: висящая попытка любой станции — не провал,
		// пользователь просто переключился или музыка всё-таки началась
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
	// Станция только что играла: стоп/пауза — действие пользователя или конец
	// эфира, а не провал подключения. Не считаем попыткой 5 минут после игры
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

// Станция заиграла: снимаем штрафы и след неудачи, выводим из ИЗОЛЯТОРА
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
				if (revived) self.toast('success', tStr('Станция заиграла — выведена из ИЗОЛЯТОРА в прежнюю категорию'));
			}
		} catch (e) {}
	});
};

// v2.0.18: перехват на самой машине состояний — настоящий адресат добавлений
// в очередь (живой журнал тапа: CoreStateMachine::addQueueItems, следом
// «Adding Item to queue: http://…»). Обёртка на commandRouter.addQueueItems
// реальных тапов не видит: ядро зовёт stateMachine напрямую. Если stateMachine
// ещё не создан в момент загрузки плагина — попытка каждые 500 мс до 2 минут
RadioForMe.prototype.installStateMachineHook = function () {
	const self = this;
	const cr = this.commandRouter;
	const ATTEMPTS = 240; // 240 × 500 мс = 2 минуты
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
					self.logger.info('[radio-for-me] play-перехват установлен: sm/' + name);
				} catch (e) {}
			};
			wrapSm('addQueueItems');
			wrapSm('clearAddPlayItems');
		} catch (e) {}
	};
	tryWrap();
};

// v2.0.11: тап-переключение по перехвату воспроизведения.
// Каждый тап по PLAY (и по любому пункту наших списков) проходит через
// commandRouter.play — обёртка видит адрес и решает:
//   • тап по УЖЕ играющей станции — сдвиг указателя потока по кругу
//     (основной → резерв 1 → … → снова основной), тост и запись в журнал;
//   • тап по станции, когда играет другая или тишина — играет последний
//     выбранный поток этой станции (сессионная память указателей);
//   • станций без резервов тап не касается (цифра остаётся «1»).
// Перехват прозрачен: всё, что не распознано как тап-переключение, идёт в
// штатный вызов без изменений; любая ошибка в логике — штатное поведение
RadioForMe.prototype.installPlayInterceptor = function () {
	const self = this;
	const cr = this.commandRouter;
	try {
		if (!cr || cr.__rfmTapPatched) return;
		cr.__rfmTapPatched = true;
		// v2.0.18: машина состояний — настоящий адресат добавлений в очередь
		self.installStateMachineHook();
		// v2.0.15: перехват вешаем и на экземпляр, и на прототип класса
		// commandRouter (ядро может вызывать метод через другой экземпляр).
		// Кандидаты ищутся по подстрокам play/replace без учёта регистра,
		// класс дополнительно достаётся из require.cache. Диагностика (diag)
		// печатает всё, что доступно, — тихих путей больше нет
		const proto = Object.getPrototypeOf(cr) || {};
		const isReplaceName = function (n) {
			if (/replace/i.test(n) && /play/i.test(n)) return true;
			// v2.0.16: методы построения очереди — точка подмены адреса до
			// того, как uri уйдёт в MPD (потом менять поздно)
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
		// v2.0.16: очередь — тоже цель перехвата: внутренние вызовы ядра
		// (this.addQueueItems / playQueue.addQueueItems) идут динамически
		try {
			const pq = cr.stateMachine && cr.stateMachine.playQueue;
			if (pq) { scan(Object.getPrototypeOf(pq) || {}); self._rfmPQ = pq; }
		} catch (e) {}
		// класс commandRouter — по require.cache: экземпляр у ядра может быть
		// другим, а прототип у класса общий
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
		// диагностика: что реально доступно на экземпляре, прототипе и классе
		setTimeout(function () {
			try {
				const cName = (cr && cr.constructor && cr.constructor.name) || '?';
				const cls = crClass ? (crClass.name || 'anon') : 'не найден';
				self.logger.info('[radio-for-me] diag: commandRouter=' + cName +
					'; класс=' + cls +
					'; replace-методы=[' + names.filter(isReplaceName).join(', ') + ']' +
					'; typeof: play=' + (typeof cr.play) +
					', playerPlay=' + (typeof cr.playerPlay) +
					', volumioReplaceandPlayItems=' + (typeof cr.volumioReplaceandPlayItems) +
					' (прототип: ' + (typeof proto.volumioReplaceandPlayItems) + ')' +
					' (класс: ' + (crClass ? typeof crClass.prototype.volumioReplaceandPlayItems : '-') + ')');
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
			// v2.0.16: нижний уровень — очередь воспроизведения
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
			self.logger.info('[radio-for-me] play-перехват установлен: ' + wrapped.join(', '));
		} else {
			let rTry = 0;
			const rTimer = setInterval(function () {
				rTry++;
				if (tick() || rTry > 240) {
					clearInterval(rTimer);
					if (pending.length) self.logger.warn('[radio-for-me] перехват не встал за 2 минуты — не найдены: ' + pending.join(', ') + ' (см. diag выше)');
					else self.logger.info('[radio-for-me] play-перехват установлен: ' + wrapped.join(', '));
				}
			}, 500);
		}
	} catch (e) {
		self.logger.error('[radio-for-me] installPlayInterceptor: ' + e.message);
	}
};

// v2.0.21: сторож мёртвого потока. markPlayAttempt фиксирует ожидание начала
// воспроизведения после добавления в очередь; если за DEAD_STREAM_WAIT секунд
// наша станция так и не заиграла (красный тост ядра, статус stop), поток
// считается мёртвым — автоматический переход на следующий поток цепочки,
// как при тапе. Погибшие адреса держатся в сессионном наборе и повторно не
// пробуются; мертва вся цепочка — учёт неудачи штатным механизмом
// (onPlayFail: окно повтора, штраф, ИЗОЛЯТОР). «Play» чужой станции попытку
// не снимает — подтверждать должен именно поток нашей записи
RadioForMe.prototype.markPlayAttempt = function (uri) {
	const self = this;
	const u = String(uri || '').trim();
	if (!u || u.indexOf('http') !== 0) return;
	if (self._checkRunning) return; // у прогона автопроверки своя проверка живости
	if (self._deadBusy) return; // авто-переход уже в деле
	// v2.0.22: повторная попытка того же адреса не сбрасывает окно ожидания —
	// иначе частые тапы по мёртвому потоку бесконечно откладывали автопереход
	// v2.0.23: окна попыток — по адресам (карта вместо одной ячейки):
	// переключение на другой поток не отменяет окно предыдущего — мёртвый
	// поток будет объявлен погибшим даже посреди быстрых тапов
	self._playAttempts = self._playAttempts || {};
	if (self._playAttempts[u]) return;
	self._playAttempts[u] = { uri: u, ts: Date.now() };
	setTimeout(function () {
		try { self.checkDeadStream(u); } catch (e) {}
	}, DEAD_STREAM_WAIT);
};

// v2.0.24: снять окно попытки адреса — намеренная смена потока не должна
// оставлять висящее ожидание, которое потом объявит покинутый тапом поток
// мёртвым (каскад ложных смертей из журнала v2.0.23)
RadioForMe.prototype.cancelPlayAttempt = function (uri) {
	const u = String(uri || '').trim();
	if (!u || !this._playAttempts) return;
	if (this._playAttempts[u]) delete this._playAttempts[u];
};

// v2.0.25: свежее состояние плеера: кэш сокета, если моложе 15 секунд,
// иначе прямой запрос к машине состояний — на случай отставания кэша
RadioForMe.prototype.freshPlaying = function (cb) {
	const now = Date.now();
	if (this._lastPushTs && now - this._lastPushTs < 15000) {
		return cb(String(this._lastStatus || ''), String(this._lastStateUri || '').trim());
	}
	try {
		const st = this.commandRouter.stateMachine.getState();
		return cb(String((st && st.status) || ''), String((st && st.uri) || '').trim());
	} catch (e) {
		return cb('', '');
	}
};

// v2.0.25: снять все окна и метки станции — вердикт «вся цепочка не
// отвечает» оказался ошибочным, станция играет; метки не переживают реальность
RadioForMe.prototype.cancelStationAttempts = function (primary) {
	const self = this;
	const p = String(primary || '').trim();
	self._playAttempts = self._playAttempts || {};
	for (const k of Object.keys(self._playAttempts)) {
		const recK = findRecordByUri(k);
		if (recK && String(recK.uri || '').trim() === p) delete self._playAttempts[k];
	}
	if (self._deadStreams && self._deadStreams[p]) delete self._deadStreams[p];
};

// v2.0.25: подтверждение вердикта «вся цепочка не отвечает» перед учётом
// и уходом: статус плеера мигает при переключениях (буферизация MPD — в
// живом журнале видны связки play/stop/play в одну секунду), а окна могли
// остаться от заброшенных переключений. Вердикт принимается только по
// свежему состоянию, перепроверенному через 1,2 секунды; если станция
// звучит — окна и метки сняты, вердикта, штрафа и ухода нет
RadioForMe.prototype.confirmChainDead = function (primary, rec, chain) {
	const self = this;
	const alive = function (nowUri) {
		if (nowUri && chain.some(function (c) { return String(c).trim() === nowUri; })) {
			self.cancelStationAttempts(primary);
			self.logger.warn('[radio-for-me] сторож потока: станция «' + (rec.name || primary) + '» играет (' + nowUri.slice(0, 90) + ') — вердикт снят, окна и метки очищены');
		} else {
			self.logger.warn('[radio-for-me] сторож потока: играет другая станция — вердикт «вся цепочка не отвечает» отменён');
		}
	};
	const verdict = function () {
		self.logger.warn('[radio-for-me] сторож потока: вся цепочка «' + (rec.name || primary) + '» не отвечает (' + chain.length + ' шт.)');
		self.toast('error', tStr('Нет рабочих потоков: ') + (rec.name || primary));
		self.onPlayFail(primary);
		// v2.0.27: выбор следующей станции — за пользователем; ИЗОЛЯТОР сделает автопроверка
	};
	self.freshPlaying(function (st, nowUri) {
		if (st === 'play') { alive(nowUri); return; }
		// перепроверка через 1,2 секунды: статус мог мигнуть на мгновение
		setTimeout(function () {
			self.freshPlaying(function (st2, nowUri2) {
				if (st2 === 'play') { alive(nowUri2); return; }
				verdict();
			});
		}, 1200);
	});
};

RadioForMe.prototype.checkDeadStream = function (attemptUri) {
	const self = this;
	const au = String(attemptUri || '').trim();
	self._playAttempts = self._playAttempts || {};
	if (!self._playAttempts[au]) return;
	// v2.0.23: окно снимает только конкретный адрес; подтверждать попытку
	// должен именно её звук — чужая игра окно не снимает
	const clearWin = function () { delete self._playAttempts[au]; };
	if (self._lastStatus === 'play') {
		const nowUri = String(self._lastStateUri || '').trim();
		if (nowUri === au) { clearWin(); return; }
		const recNow = findRecordByUri(au);
		const precNow = nowUri ? findRecordByUri(nowUri) : null;
		if (recNow && precNow && String(precNow.uri || '').trim() === String(recNow.uri || '').trim()) {
			// играет другой поток той же станции: эта попытка не звучит —
			// помечаем мёртвым, но звучащее не трогаем (переключений нет)
			clearWin();
			self._deadStreams = self._deadStreams || {};
			const prNow = String(recNow.uri || '').trim();
			const dsNow = self._deadStreams[prNow] = self._deadStreams[prNow] || {};
			dsNow[au] = true;
			self.logger.warn('[radio-for-me] сторож потока: ' + au.slice(0, 90) + ' молчит — играет другой поток станции, помечен мёртвым без переключения');
			return;
		}
		clearWin();
		self.logger.info('[radio-for-me] сторож потока: играет другая станция — наблюдение снято');
		return;
	}
	const rec = findRecordByUri(au);
	if (!rec) { clearWin(); return; }
	clearWin();
	const chain = self.tapChain(rec);
	const primary = String(rec.uri).trim();
	self._tapPointers = self._tapPointers || {};
	self._tapPointers[primary] = String(attemptUri).trim();
	// v2.0.30: похороны только по факту сети — через врата gateBurial
	self.gateBurial(primary, rec, chain, attemptUri);
};

// v2.0.23: уход на другую станцию, когда вся цепочка мертва. Цель — живая
// станция той же категории (нет живых в категории — из любых, кроме ИЗОЛЯТОРА).
// Защита от «всё мертво»: пять уходов подряд без подтверждённого звука — стоп
// с тостом про интернет; успешный звук счётчик сбрасывает

// v2.0.26: общий путь после похорон потока — следующий живой или вердикт
// «вся цепочка» (со свежей перепроверкой v2.0.25). Зовётся и из ветки
// «не отвечает», и из провала подтверждения перехода; рекурсия сходится:
// каждый провал хоронит свой адрес, живых нет — confirmChainDead
// v2.0.30: прежний общий путь после похорон теперь стоит за вратами —
// пробы решают, похороны это или повторная подача живого потока
RadioForMe.prototype.continueAfterBurial = function (primary, rec, chain, attemptUri) {
	this.gateBurial(primary, rec, chain, attemptUri);
};

// Указатель потока станции (сессионный): основной адрес → текущий адрес
RadioForMe.prototype.tapPointer = function (primaryUri) {
	this._tapPointers = this._tapPointers || {};
	return this._tapPointers[String(primaryUri).trim()];
};

// Цепочка потоков записи: основной + резервы (без повторов)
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

// Фильтр воспроизведения: решает, что играть вместо запрошенного адреса
RadioForMe.prototype.tapFilterPlay = function (data) {
	const self = this;
	// v2.0.16: вход логируется всегда — volumioPlay вызывается индексом (числом)
	self.logger.info('[radio-for-me] play-вход(play): тип=' + typeof data +
		(data && typeof data === 'object' ? ' uri=' + String(data.uri || '').slice(0, 120) : ''));
	if (!data || typeof data !== 'object') return data;
	if (self._switchBusy) return data; // своя собственная подача — без логики
	const uri = String(data.uri || '').trim();
	if (!uri) return data;
	// v2.0.12: фильтр по service снят — тап из решётки приходит со своим
	// значением service (mywebradio и т.п.); принадлежность станции
	// надёжно определяется адресом через findRecordByUri
	if (uri.indexOf('http') !== 0) return data;
	self.logger.info('[radio-for-me] play-вход: service=' + String(data.service || '') + ' uri=' + uri.slice(0, 120));

	const rec = findRecordByUri(uri);
	if (!rec) {
		self.logger.info('[radio-for-me] tap-пропуск: запись не найдена');
		return data; // не наша станция — пропускаем как есть
	}
	const chain = self.tapChain(rec);
	const primary = String(rec.uri).trim();
	const playingUri = String(self._lastStateUri || '').trim();
	const playing = (self._lastStatus === 'play' && playingUri);
	const recOfPlaying = playing ? (findRecordByUri(playingUri) || null) : null;
	// v2.0.19: записи сравниваем по первичному адресу — findRecordByUri каждый
// раз парсит файл и возвращает новый объект, сравнение ссылок всегда ложно
		const sameStation = playing && (playingUri === uri ||
			(recOfPlaying && String(recOfPlaying.uri || '').trim() === primary));
	const cur = self.tapPointer(primary) || primary;

	if (sameStation) {
		// Повторный тап по играющей станции: следующий поток цепочки
		if (chain.length < 2) {
			self.logger.info('[radio-for-me] тап: резервов нет — ' + (rec.name || uri));
			self.toast('info', tStr('Резервов нет: ') + (rec.name || uri));
			return data;
		}
		if (self._tapBusy) {
			self.logger.info('[radio-for-me] тап-пропуск: замок тапа (400 мс)');
			return data;
		}
		self._tapBusy = true;
		setTimeout(function () { self._tapBusy = false; }, 400);
		let idx = chain.indexOf(cur);
		if (idx === -1) idx = 0;
		// v2.0.22: в цикле перебора пропускаем погибшие адреса
		const deadMap = (self._deadStreams && self._deadStreams[primary]) || null;
		let next = -1;
		for (let k = 1; k < chain.length; k++) {
			const ni = (idx + k) % chain.length;
			if (deadMap && deadMap[String(chain[ni]).trim()]) continue;
			next = ni; break;
		}
		if (next === -1) {
			self.logger.info('[radio-for-me] тап: живых резервов нет — остаюсь на текущем потоке');
			for (const cu of chain) { if (String(cu).trim() !== primary) self.cancelPlayAttempt(cu); }
			self.toast('info', tStr('Резервов нет — остаюсь на текущем потоке'));
			return data;
		}
		const target = chain[next];
		self._tapPointers = self._tapPointers || {};
		self._tapPointers[primary] = target;
		// v2.0.24: покидаемый поток больше не под наблюдением
		self.cancelPlayAttempt(cur);
		const label = rec.name || uri;
		const isBack = next === 0;
		self.playUriWithRetry(target, label, function (ok) {
			if (ok) {
				self.logger.info('[radio-for-me] тап-переключение: ' + label + ' → ' + target);
				self.toast('success', tStr(isBack ? 'Возврат на основной поток: ' : 'Переключено на резерв: ') + target);
			} else {
				self.logger.warn('[radio-for-me] тап-переключение не подтвердилось: ' + target);
			}
		});
		return { __rfmSkip: true };
	}

	// v2.0.24: играет чужая станция (пользователь ушёл сам) — её попытка снята
	if (playing && !sameStation) self.cancelPlayAttempt(playingUri);
	// Неиграющая станция (или играющая другая): подставляем последний выбор
	// v2.0.22: если последний выбор погиб (сторож объявил), идём к следующему живому
	self._tapPointers = self._tapPointers || {};
	const deadMapLc = (self._deadStreams && self._deadStreams[primary]) || null;
	let target = cur;
	let allDead = false;
	if (deadMapLc && deadMapLc[String(cur).trim()]) {
		allDead = true;
		const idxLc = Math.max(0, chain.indexOf(String(cur).trim()));
		for (let k = 1; k <= chain.length; k++) {
			const cand = chain[(idxLc + k) % chain.length];
			if (!deadMapLc[String(cand).trim()]) { target = cand; allDead = false; break; }
		}
		if (allDead) self.logger.info('[radio-for-me] тап: вся цепочка станции не отвечает — играю запрошенное как есть');
		else self.logger.info('[radio-for-me] тап: последний выбор не отвечает — перехожу на ' + target);
	}
	if (!allDead) {
		self._tapPointers[primary] = target;
		if (target !== uri) {
			data = Object.assign({}, data, { uri: target });
			self.logger.info('[radio-for-me] тап: играем последний выбор — ' + (rec.name || uri) + ' → ' + target);
		}
	}
	return data;
};

// v2.0.13: тап из решётки проходит через volumioReplaceandPlayItems.
// Данные могут прийти как объект-элемент, массив элементов или {list: [...]}.
// Для каждой станции из нашего хранилища подменяем адрес той же логикой,
// что и в tapFilterPlay, и делаем это мутированием — ядро само очистит
// очередь и сыграет нужный поток (никакой второй подачи)
RadioForMe.prototype.tapFilterReplaceItems = function (data, name) {
	const self = this;
	// v2.0.17: тап-логика живёт только на addQueueItems — в его аргументе
	// уже готовый uri из решётки (живой журнал: «Adding Item to queue: http://…»).
	// clearAddPlayItems и pushQueueItems — только наблюдение: их вызовы приходят
	// с пустым объектом и раньше съедали дебаунс, пропуская настоящий вызов
	const isQueue = name === 'addQueueItems' || name === 'sm.addQueueItems'; // v2.0.18: и на машине состояний
	if (!isQueue) {
		self.logger.info('[radio-for-me] play-вход(' + (name || '?') + '): наблюдение — обработка только на addQueueItems');
		return;
	}
	if (!data) return;
	if (self._switchBusy) return; // автопроверка переключает сама — не мешаем
	const nowTap = Date.now();
	if (self._tapDebounce && nowTap - self._tapDebounce < 250) return; // один тап — одна обработка
	self._tapDebounce = nowTap;
	const items = [];
	if (Array.isArray(data)) { for (const it of data) if (it && typeof it === 'object') items.push(it); }
	else if (Array.isArray(data.list)) { for (const it of data.list) if (it && typeof it === 'object') items.push(it); }
	else if (Array.isArray(data.items)) { for (const it of data.items) if (it && typeof it === 'object') items.push(it); }
	else if (typeof data === 'object') items.push(data);
	if (!items.length) return;
	for (const it of items) {
		const uri = String(it.uri || '').trim();
		// v2.0.16: вход логируется всегда — раньше строка стояла после фильтра
		// http, и тихий пропуск выглядел как «обёртку не вызвали»
		self.logger.info('[radio-for-me] play-вход(addQueueItems): service=' + String(it.service || '') + ' uri=' + (uri ? uri.slice(0, 120) : '<пусто>'));
		if (!uri) {
			// v2.0.17: предпросмотр аргумента — если uri снова пуст, увидим
			// реальную форму данных (ключи и начало JSON) без догадок
			try {
				const ks = Object.keys(it).slice(0, 10).join(',');
				self.logger.info('[radio-for-me] play-вход: пустой uri, ключи=' + (ks || '<нет>') + ' arg=' + JSON.stringify(it).slice(0, 200));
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
		// v2.0.19: записи сравниваем по первичному адресу — findRecordByUri каждый
// раз парсит файл и возвращает новый объект, сравнение ссылок всегда ложно
		const sameStation = playing && (playingUri === uri ||
			(recOfPlaying && String(recOfPlaying.uri || '').trim() === primary));
		const cur = self.tapPointer(primary) || primary;
		self._tapPointers = self._tapPointers || {};
		if (sameStation) {
			if (chain.length < 2) {
				self.logger.info('[radio-for-me] тап: резервов нет — ' + (rec.name || uri));
				self.toast('info', tStr('Резервов нет: ') + (rec.name || uri));
				continue;
			}
			if (self._tapBusy) {
				self.logger.info('[radio-for-me] тап-пропуск: замок тапа (400 мс)');
				continue;
			}
			self._tapBusy = true;
			setTimeout(function () { self._tapBusy = false; }, 400);
			let idx = chain.indexOf(cur);
			if (idx === -1) idx = 0;
			// v2.0.22: в цикле перебора пропускаем погибшие адреса
			const deadMap = (self._deadStreams && self._deadStreams[primary]) || null;
			let next = -1;
			for (let k = 1; k < chain.length; k++) {
				const ni = (idx + k) % chain.length;
				if (deadMap && deadMap[String(chain[ni]).trim()]) continue;
				next = ni; break;
			}
			if (next === -1) {
				self.logger.info('[radio-for-me] тап: живых резервов нет — остаюсь на текущем потоке');
				for (const cu of chain) { if (String(cu).trim() !== primary) self.cancelPlayAttempt(cu); }
				self.toast('info', tStr('Резервов нет — остаюсь на текущем потоке'));
				continue;
			}
			const target = chain[next];
			self._tapPointers[primary] = target;
			// v2.0.24: покидаемый поток больше не под наблюдением
			self.cancelPlayAttempt(cur);
			it.uri = target;
			const label = rec.name || uri;
			const isBack = next === 0;
			self.logger.info('[radio-for-me] тап-переключение: ' + label + ' → ' + target);
			self.toast('success', tStr(isBack ? 'Возврат на основной поток: ' : 'Переключено на резерв: ') + target);
		} else {
			// Неиграющая станция: играет последний выбранный поток (сессия)
			// v2.0.19: диагностика — почему ветка сработала (статус/uri играющего)
			self.logger.info('[radio-for-me] тап: не та станция — статус=' + self._lastStatus + ' играет=' + (playingUri || '<пусто>'));
			if (playing) self.cancelPlayAttempt(playingUri);
			// v2.0.22: если последний выбор погиб (сторож объявил), идём к следующему живому
			const deadMapLc = (self._deadStreams && self._deadStreams[primary]) || null;
			let target = cur;
			let allDead = false;
			if (deadMapLc && deadMapLc[String(cur).trim()]) {
				allDead = true;
				const idxLc = Math.max(0, chain.indexOf(String(cur).trim()));
				for (let k = 1; k <= chain.length; k++) {
					const cand = chain[(idxLc + k) % chain.length];
					if (!deadMapLc[String(cand).trim()]) { target = cand; allDead = false; break; }
				}
				if (allDead) self.logger.info('[radio-for-me] тап: вся цепочка станции не отвечает — играю запрошенное как есть');
				else self.logger.info('[radio-for-me] тап: последний выбор не отвечает — перехожу на ' + target);
			}
			if (!allDead) {
				self._tapPointers[primary] = target;
				if (target !== uri) {
					it.uri = target;
					self.logger.info('[radio-for-me] тап: играем последний выбор — ' + (rec.name || uri) + ' → ' + target);
				}
			}
		}
		self.markPlayAttempt(String(it.uri || '').trim());
	}
};

// v2.0.10: подача воспроизведения на заданный адрес с контролем по pushState:
// если за 3,5 секунды адрес не сменился — повторная подача другим путём (socket)
// v2.0.29: подтверждение — устойчивый звук: uri совпал И статус play, перепроверка 2,5 с
RadioForMe.prototype.playUriWithRetry = function (uri, label, cb) {
	const self = this;
	let done = false;
	let i = 0;
	self._switchBusy = true; // пока идёт переключение — обёртка тапа пропускает всё как есть
	const finish = function (ok) {
		if (done) return;
		done = true;
		self._switchBusy = false;
		if (ok && self._replayCount) delete self._replayCount[String(uri).trim()];
		if (ok && self._replayStop) delete self._replayStop[String(uri).trim()];
		cb(ok);
	};
	const attempt = function () {
		const at = i++;
		self.markPlayAttempt(uri);
		try {
			// v2.0.31: вторая попытка — полный путь тапа через ядро: перестройка
			// очереди (очистка → добавление → игра). Живой журнал v2.0.30: сокет-
			// подача «play» стартует звук, только когда плеер уже играет (тап-
			// переключения на 320 и 256 подтвердились), а в состоянии stop после
			// смерти потока она не пробивается: проба говорила «жив», две подачи
			// прошли мимо, звук дал только тап
			const smQ = (self.commandRouter && self.commandRouter.stateMachine) || null;
			if (at > 0 && smQ && typeof smQ.clearAddPlayItems === 'function') {
				self.logger.info('[radio-for-me] подача через ядро (перестройка очереди): ' + String(uri).slice(0, 90));
				smQ.clearAddPlayItems([{ uri: uri, service: 'webradio', title: label }]);
			} else if (self._sock) {
				self._sock.emit('play', { uri: uri, title: label, service: 'webradio' });
			} else {
				const d = { uri: uri, service: 'webradio', title: label };
				if (typeof self.commandRouter.playerPlay === 'function') self.commandRouter.playerPlay(d);
				else self.commandRouter.play(d);
			}
		} catch (e) {
			self.logger.error('[radio-for-me] play: ' + e.message);
		}
		setTimeout(function () {
			if (done) return;
			// v2.0.29: подтверждение — только устойчивый звук. Раньше хватало совпадения
			// uri в состоянии: MPD ставит uri в очередь, но не подключается (миг play
			// при буферизации, потом stop) — «переход подтверждён», а звука нет.
			// Теперь: uri совпал И статус play — перепроверка через 2,5 секунды;
			// не подтвердилось — повторная подача (эквивалент тапа), затем похороны
			self.freshPlaying(function (st, nowUri) {
				if (nowUri === uri && st === 'play') {
					setTimeout(function () {
						if (done) return;
						self.freshPlaying(function (st2, nowUri2) {
							if (nowUri2 === uri && st2 === 'play') finish(true);
							else finish(false);
						});
					}, 2500);
					return;
				}
				if (at < 1) attempt();
				else finish(false);
			});
		}, 3500);
	};
	attempt();
};

// Станция не заиграла: проба интернета, затем учёт попытки. Первая неудача —
// тихая пометка. Штраф и тост — только если пользователь снова ткнул в ту же
// станцию в пределах окна повтора и она опять не заиграла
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
			self.logger.info('[radio-for-me] сети нет — попытка не учитывается');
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
					self.logger.info('[radio-for-me] станция не заиграла (первая попытка, без штрафа): ' + label);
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
					self.toast('error', tStr('Станция «') + label + tStr('» не заиграла ') + cfg.chk_strikes + tStr(' раз(а) — переведена в ИЗОЛЯТОР'));
				} else {
					writeDataFile(data);
					self.toast('info', tStr('Станция «') + label + tStr('» не заиграла. Штраф ') + rec.strikes + tStr(' из ') + cfg.chk_strikes);
				}
			}).fail(function () {});
		} catch (e) {
			self.logger.error('[radio-for-me] onPlayFail: ' + e.message);
		}
	});
};

// Окно простоя: после загрузки ждём chk_idle_wait минут тишины и гоним прогон
RadioForMe.prototype.scheduleIdleCheck = function () {
	const self = this;
	if (self._idleTimer) { clearTimeout(self._idleTimer); self._idleTimer = null; }
	const cfg = self.readCheckCfg();
	if (!cfg.chk_enabled || !cfg.chk_idle) return;
	self._idleTimer = setTimeout(function () {
		self._idleTimer = null;
		self.runCheckRound(tStr('простое после загрузки'));
	}, (cfg.chk_idle_wait || 3) * 60000);
	self.logger.info('[radio-for-me] автопроверка в простое запланирована через ' + (cfg.chk_idle_wait || 3) + ' мин');
};

// Старт прогона: не идёт ли уже проверка, играет ли музыка, есть ли интернет
RadioForMe.prototype.runCheckRound = function (reason) {
	const self = this;
	if (self._checkRunning) {
		self.logger.info('[radio-for-me] проверка уже идёт — пропуск');
		return;
	}
	const cfg = self.readCheckCfg();
	if (!cfg.chk_enabled) return;
	self._checkRunning = true;
	self.isPlaying(function (playing) {
		if (playing !== false) {
			self._checkRunning = false;
			self.logger.info('[radio-for-me] автопроверка отменена — играет музыка или состояние неизвестно');
			return;
		}
		self.probeInternet(function (net) {
			if (!net) {
				self._checkRunning = false;
				self.logger.info('[radio-for-me] автопроверка отменена — нет интернета');
				return;
			}
			self.checkRoundDo(cfg, reason);
		});
	});
};

// Сам прогон: ИЗОЛЯТОР первым, по одной станции, с паузами. Мёртвым — штраф,
// набравшим порог — ИЗОЛЯТОР; живым из ИЗОЛЯТОРА — прежняя категория
RadioForMe.prototype.checkRoundDo = function (cfg, reason) {
	const self = this;
	let current = [];
	try {
		const arr = JSON.parse(fs.readFileSync(FAVOURITES_FILE, 'utf8'));
		if (Array.isArray(arr)) current = arr;
	} catch (e) {}
	if (!current.length) {
		self._checkRunning = false;
		self.toast('info', tStr('Список «МОИ РАДИО» пуст — проверять нечего'));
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
			if (synced) self.logger.info('[radio-for-me] библиотека синхронизирована: изменений ' + synced);
		}
		if (!aborted && cfg.chk_orphans) self.sweepOrphans(current);
		let summary;
		if (aborted) {
			summary = tStr('Проверка прервана — играет музыка (обработано ') + idx + tStr(' из ') + items.length + ')';
		} else {
			summary = tStr('Автопроверка (') + reason + tStr('): живых ') + aliveN + tStr(' из ') + items.length;
			if (struck) summary += tStr(', штрафов ') + struck;
			if (revived) summary += tStr(', вернулось из ИЗОЛЯТОРА ') + revived;
			if (quarantined) summary += tStr(', переведено в ИЗОЛЯТОР ') + quarantined;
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

// Сохранение секции «Автопроверка станций»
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
			else self.toast('error', tStr('Пробный адрес должен начинаться с http:// или https:// — оставлен прежний'));
		}
		fs.writeFileSync(f, JSON.stringify(cfg, null, 2));
		self._chkCacheTs = 0;
		self.toast('success', tStr('Настройки автопроверки сохранены. Откройте настройки заново (F5)'));
		self.scheduleIdleCheck();
		defer.resolve({});
	} catch (e) {
		self.logger.error('[radio-for-me] autoCheckSave: ' + e.stack);
		self.toast('error', tStr('Ошибка сохранения настроек автопроверки'));
		defer.reject(e);
	}
	return defer.promise;
};

// ---------- Обзор ----------

RadioForMe.prototype.defineBrowseSources = function () {
	return {
		name: tStr('Мои радио'),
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

// Единый источник правды — нативное хранилище «Мои веб-радио»
RadioForMe.prototype.getNativeStations = function () {
	const self = this;
	const defer = libQ.defer();
	try {
		self.commandRouter.playListManager.getMyWebRadioContent().then(function (data) {
			// v2.0.4: узнаём имена нативного списка — они не должны попадать в журнал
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

// Приоритет: ИЗОЛЯТОР из stations.json перекрывает ручное назначение из конфига
// (станция в карантине должна быть видна в ИЗОЛЯТОРе, даже если у неё есть cat_-ключ),
// затем — выбор из настроек (config.json), затем stations.json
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

// v2.0.5: снимок нативного списка — копия файла «Мои веб-радио» в папке плагина;
// пишется после каждого изменения списка, читается при самозасеве
RadioForMe.prototype.saveNativeSnapshot = function () {
	try {
		if (!fs.existsSync(FAVOURITES_FILE)) return;
		const raw = fs.readFileSync(FAVOURITES_FILE, 'utf8');
		JSON.parse(raw); // пишем только валидный JSON
		if (!raw.trim()) return;
		fs.writeFileSync(SNAPSHOT_FILE, raw);
	} catch (e) {
		try { this.logger.error('[radio-for-me] saveNativeSnapshot: ' + e.message); } catch (e2) {}
	}
};

// Одноразовый перенос станций в нативное хранилище: v2.0.5 — сначала снимок
// из папки плагина (все станции разом), затем прежний посев из stations.json
RadioForMe.prototype.migrateSeed = function () {
	const self = this;
	return this.getNativeStations().then(function (native) {
		if (native.length) { self.saveNativeSnapshot(); return libQ.resolve(); }
		// снимок нативного списка из папки плагина
		try {
			const raw = fs.readFileSync(SNAPSHOT_FILE, 'utf8');
			const snap = JSON.parse(raw);
			if (Array.isArray(snap) && snap.length) {
				fs.mkdirSync(path.dirname(FAVOURITES_FILE), { recursive: true });
				const tmp = FAVOURITES_FILE + '.tmp';
				fs.writeFileSync(tmp, raw);
				fs.renameSync(tmp, FAVOURITES_FILE);
				self.logger.info('[radio-for-me] «Мои веб-радио» засеяны из снимка: ' + snap.length);
				return libQ.resolve();
			}
		} catch (e) {}
		// прежний путь: посев из библиотеки stations.json
		const data = self.loadData();
		const seed = (data.stations || []).filter(function (s) { return s.name && s.uri; });
		if (!seed.length) return libQ.resolve();
		let chain = libQ.resolve();
		seed.forEach(function (s) {
			chain = chain.then(function () {
				return self.commandRouter.playListManager.addToMyWebRadio('webradio', s.name, s.uri);
			});
		});
		self.logger.info('[radio-for-me] перенесено в «Мои веб-радио»: ' + seed.length);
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
					title: tStr(cat.label) + ' — ' + n + ' ' + self.stationWord(n),
					artist: '',
					album: '',
					uri: ROOT + '/category/' + cat.id
				};
				// Картинка в сетке и иконка несовместимы: иконку отдаём только без картинки
				if (art) item.albumart = art;
				else item.icon = 'fa fa-microphone';
				return item;
			});
			items.push({
				type: 'folder',
				title: tStr('Без категории') + ' — ' + (counts.unsorted || 0),
				artist: '',
				album: '',
				icon: 'fa fa-inbox',
				uri: ROOT + '/category/unsorted'
			});
			items.push({
				type: 'folder',
				title: tStr('Все станции') + ' — ' + stations.length,
				artist: '',
				album: '',
				icon: 'fa fa-list',
				uri: ROOT + '/category/all'
			});
			return {
				navigation: {
					prev: { uri: 'music-library' },
					lists: [{ title: tStr('Мои радио'), availableListViews: ['list', 'grid'], items: items }]
				}
			};
		} catch (e) {
			self.logger.error('[radio-for-me] listRoot: ' + e.stack);
			return { navigation: { prev: { uri: 'music-library' }, lists: [{ title: tStr('Мои радио'), availableListViews: ['list', 'grid'], items: [] }] } };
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
				// В сетке иконка рисуется поверх обложки — отдаём её только станциям без логотипа
				if (!art) item.icon = 'fa fa-microphone';
				return item;
			});


			const title = catId === 'all' ? tStr('Все станции') : (catId === 'unsorted' ? tStr('Без категории') : (cat ? tStr(cat.label) : catId));
			return {
				navigation: {
					prev: { uri: ROOT },
					lists: [{ title: title, availableListViews: ['list', 'grid'], items: items }]
				}
			};
		} catch (e) {
			self.logger.error('[radio-for-me] listCategory: ' + e.stack);
			return { navigation: { prev: { uri: ROOT }, lists: [{ title: tStr('Категория'), availableListViews: ['list', 'grid'], items: [] }] } };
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
		this.logger.error('[radio-for-me] не удалось прочитать stations.json: ' + e.message);
	}
	return { categories: [], stations: [], map: {} };
};
// === Дополнение: ИЗОЛЯТОР всегда в конце списка категорий ===
// Оборачиваем штатную функцию сравнения cmpRu. ВАЖНО: cmpRu вызывается
// с метками категорий (строками), поэтому проверяем и строки, и объекты.
// Категория «ИЗОЛЯТОР» (карантин мёртвых станций из radio-importer)
// уходит в конец любого сортированного списка категорий. Служебные
// пункты «Без категории» и «Все станции» добавляются после сортировки
// и остаются самыми последними
(function () {
	var origCmp = RadioForMe.prototype.cmpRu;
	RadioForMe.prototype.cmpRu = function (a, b) {
		var la = (a && typeof a === 'object') ? a.label : a;
		var lb = (b && typeof b === 'object') ? b.label : b;
		var ia = la === 'ИЗОЛЯТОР';
		var ib = lb === 'ИЗОЛЯТОР';
		if (ia && !ib) return 1;
		if (!ia && ib) return -1;
		return origCmp.call(this, a, b);
	};
})();

const http = require('http');
const https = require('https');
const url = require('url');
const FAVOURITES_FILE = '/data/favourites/my-web-radio';
// v2.0.5: снимок нативного списка — копия в папке плагина (попадает в tar и ZIP)
const SNAPSHOT_FILE = path.join(__dirname, 'native-my-web-radio.json');
// Расширенные данные (логотипы, категории, резервные потоки, изолятор)
// храним рядом с плагином: в нативный файл «МОИ РАДИО» пишем только базовые поля
const DATA_FILE = path.join(__dirname, 'stations-data.json');
const EXPORT_FILE = path.join(__dirname, 'export-my-radio.json');
const ARCHIVE_FILE = path.join(__dirname, 'radio-images-backup.zip');

// Имя категории-изолятора. Создаётся по умолчанию и восстанавливается
// при каждом обращении к данным — удалять её бессмысленно
const QUARANTINE_CAT = 'ИЗОЛЯТОР';
// Идентификатор этой категории в радио-библиотеке (stations.json): постоянный,
// чтобы перемещения туда-обратно не плодили категории
const QUARANTINE_CAT_ID = 'quarantine';

// Радио-библиотека — источник логотипов и хозяин дерева категорий в интерфейсе
const LIB_LOGO_BASE = '/albumart?sourceicon=music_service/radio-for-me/images/';

// Постоянные ссылки на выгрузки (показываем в полях на странице плагина)
const EXPORT_URL = 'http://volumio.local/albumart?sourceicon=music_service/radio-for-me/export-my-radio.json';
const ARCHIVE_URL = 'http://volumio.local/albumart?sourceicon=music_service/radio-for-me/radio-images-backup.zip';
const M3U_FILE = path.join(__dirname, 'export-my-radio.m3u');
const M3U_URL = 'http://volumio.local/albumart?sourceicon=music_service/radio-for-me/export-my-radio.m3u';

// Места поиска архива, если пользователь не указал путь: домашняя папка и сам плагин.
// Флешки в /mnt функция restoreLibrary обыщет отдельно — путь к ним заранее не известен
const RESTORE_ZIP_CANDIDATES = ['/home/volumio/radio-images-backup.zip', ARCHIVE_FILE];












// === Чтение и запись расширенных данных ===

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

// Гарантируем существование категории ИЗОЛЯТОР: в чём бы ни была причина
// её потери, при следующем обращении к данным она будет на месте
function ensureQuarantineCategory(data) {
	if (!Array.isArray(data.categories)) data.categories = [];
	for (const c of data.categories) {
		if (c && (c.label === QUARANTINE_CAT || c === QUARANTINE_CAT)) return;
	}
	data.categories.push({ label: QUARANTINE_CAT, protected: true });
}

// Найти запись станции по любому её адресу или создать новую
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

// Попытка восстановить прежнюю категорию по имени станции:
// «Radio Club 80 — Latino Hits…» → «Radio Club 80», если такая категория есть.
// Спасает записи старого карантина, у которых origCategory не сохранился
function guessOrigCategory(data, rec) {
	const guess = String(rec.name || '').split(' — ')[0].trim();
	if (!guess) return '';
	for (const c of (data.categories || [])) {
		const label = (typeof c === 'string') ? c : (c && c.label);
		if (label === guess) return guess;
	}
	return '';
}

// Перевод станций в изолятор: категория меняется на ИЗОЛЯТОР, прежняя
// сохраняется в origCategory. Счётчик попыток растёт при каждом провале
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

// Возврат станции из изолятора в прежнюю категорию. true — была в изоляторе
function restoreRecCategory(rec, data) {
	if (rec.category !== QUARANTINE_CAT) return false;
	rec.category = rec.origCategory || guessOrigCategory(data, rec) || '';
	delete rec.origCategory;
	delete rec.quarantinedAt;
	delete rec.attempts;
	return true;
}

// === Синхронизация с радио-библиотекой ===
// Интерфейс рисует дерево категорий из stations.json радио-библиотеки,
// поэтому перемещения в ИЗОЛЯТОР (и обратно) должны быть видны и там.
// Категория ИЗОЛЯТОР создаётся в библиотеке с постоянным id 'quarantine'.
// Станции сопоставляются по адресу; если станции в библиотеке нет, а она
// в изоляторе — добавляем, чтобы папка была видна и наполнена.
// Прежняя категория библиотеки сохраняется в поле origLabCat и возвращается
// при выходе из изолятора. Если прежняя категория библиотеки неизвестна,
// пробуем метку из origCategory; при отсутствии такой категории в библиотеке
// создаём её. Библиотека пишется только при реальных изменениях, с .bak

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
			if (!quar) continue; // живые станции в библиотеку не дублируем
			ls = { name: rec.name || rec.uri, uri: rec.uri, category: QUARANTINE_CAT_ID };
			lab.stations.push(ls);
			laborByUri[String(rec.uri).trim()] = ls;
			changes++;
			continue;
		}

		if (quar) {
			if (ls.category !== QUARANTINE_CAT_ID) {
				// запоминаем, где станция жила в библиотеке, чтобы вернуть на место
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
					// категории в библиотеке нет — создаём, чтобы возврат был честным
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



// === Импорт ===

RadioForMe.prototype.savePlaylist = function (data) {
	const self = this;
	try {
		const content = String((data && data.playlist_content) || '').trim();
		// v1.5: страховка — состояние до импорта. Файлы .pre-import
		// возвращают всё одной командой cp, если импорт пошёл не так
		try {
			for (const f of [DATA_FILE, STATIONS_FILE]) {
				if (fs.existsSync(f)) fs.copyFileSync(f, f + '.pre-import');
			}
		} catch (e) {}
		const merge = (data && data.merge_mode !== undefined) ? !!data.merge_mode : true;

		if (!content) {
			self.commandRouter.pushToastMessage('error', tStr('Импорт радио'), tStr('Поле пустое — вставьте список'));
			return;
		}
		const parsed = parseInput(content);
		if (!parsed || !parsed.length) {
			self.commandRouter.pushToastMessage('error', tStr('Импорт радио'), tStr('Не удалось распознать ни одной станции'));
			return;
		}
		// v1.6: битые категории (символы 0x80–0x9F и 0xFFFD в живом тексте не
		// встречаются) в базу не попадают. Известная метка — остаётся; иначе
		// мусорная метка от ИЗОЛЯТОРА сопоставляется по длине (она вдвое
		// длиннее оригинала); без однозначного совпадения — «Без категории»
		const knownCats = readDataFile().categories.map(function (c) { return c.label; });
		for (const it of parsed) {
			if (!it || !it.category) continue;
			if (/[\u0080-\u009F\uFFFD]/.test(it.category) && knownCats.indexOf(it.category) === -1) {
				const half = knownCats.filter(function (k) { return k.length * 2 === it.category.length; });
				it.category = (half.length === 1) ? half[0] : '';
				if (!it.category) self.logger.warn('[radio-for-me] импорт: битая категория отброшена, станция — в «Без категории»');
			}
		}

		// Записи с флагом quarantine (из старых бэкапов) — сразу в категорию
		// ИЗОЛЯТОР с сохранением прежней категории; проверим их на общих
		// основаниях: вдруг за время хранения они ожили
		const flagged = parsed.filter(function (s) { return s.quarantine; });
		const normalRaw = parsed.filter(function (s) { return !s.quarantine; });
		for (const f of flagged) {
			f.category = QUARANTINE_CAT;
			if (typeof f.origCategory !== 'string') f.origCategory = '';
		}

		// Резервные потоки: записи с одинаковой категорией и одинаковым именем
		// (без пометки «резерв») склеиваются в одну станцию — первый адрес
		// становится основным, остальные идут в запас.
		// ВАЖНО: parseInput для m3u уже возвращает сгруппированный список с
		// alternates — здесь группировка вызывается ещё раз лишь для JSON-вставок,
		// где группировка ещё не была сделана. Функция при этом сохраняет
		// уже собранные резервы (g.alternates копируется, а не теряется)
		const all = groupAlternates(grouped(normalRaw).concat(flagged));

		// Дубликаты по любому адресу группы: оставляем последнюю запись.
		// Совпадение хотя бы по одному адресу — значит, станция та же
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
			self.commandRouter.pushToastMessage('error', tStr('Импорт радио'), tStr('Не удалось распознать ни одной станции'));
			return;
		}

		let totalStreams = 0;
		for (const s of unique) totalStreams += 1 + (s.alternates ? s.alternates.length : 0);
		let flaggedCount = 0;
		for (const s of unique) if (s.category === QUARANTINE_CAT) flaggedCount++;

		self.commandRouter.pushToastMessage('info', tStr('Импорт радио'),
			tStr('Проверяю доступность ') + unique.length + tStr(' станций (') + totalStreams + tStr(' потоков)') +
			(dupCount ? tStr(' (дубликатов в списке: ') + dupCount + ')' : '') +
			(flaggedCount ? tStr(' (в ИЗОЛЯТОРЕ из бэкапа: ') + flaggedCount + ')' : ''));

		const checkStart = Date.now();
		let checkDone = 0;
		let checkTotalN = 0;
		let checkLastName = '';
		// Пульс: тост обновляется каждые 2 секунды независимо от того,
		// завершилась ли какая-то станция — окно прогресса больше не исчезает,
		// и по «Прошло» всегда видно, что процесс жив
		const checkHb = setInterval(function () {
			const el = Math.round((Date.now() - checkStart) / 1000);
			if (el > 3600) { clearInterval(checkHb); return; }
			const t = el < 60 ? (el + tStr(' с')) : (Math.floor(el / 60) + tStr(' мин ') + (el % 60) + tStr(' с'));
			self.commandRouter.pushToastMessage('info',
				tStr('Проверка станций: ') + checkDone + tStr(' из ') + (checkTotalN || '…'),
				tStr('Прошло: ') + t + (checkLastName ? tStr('. Последняя: ') + checkLastName : ''),
				null, 2000);
		}, 2000);

		checkAll(unique, 4,
			function (n, total, name, ok) {
				self.logger.info('[radio-for-me] проверка ' + n + '/' + total + ' → ' + (ok ? 'OK' : 'FAIL') + ' ' + name);
				checkDone = n;
				checkTotalN = total;
				checkLastName = String(name || '').slice(0, 60) + (ok ? '' : tStr(' — не отвечает'));
			},
			function (alive, deadNames, switched, deadItems) {
				clearInterval(checkHb);
				if (!alive.length) {
					try {
						const d2 = readDataFile();
						d2.lastImport = tStr('Импорт отменён: ни одна станция не отвечает — похоже, проблема с интернетом (') + new Date().toLocaleString('ru-RU') + ')';
						writeDataFile(d2);
					} catch (e) {}
					self.commandRouter.pushToastMessage('error', tStr('Импорт радио'),
						tStr('Ни одна станция не отвечает — похоже, проблема с интернетом. Импорт отменён'));
					return;
				}

				// Ожившие записи из старого бэкапа возвращаем в прежнюю категорию
				for (const it of alive) {
					if (it.category === QUARANTINE_CAT && typeof it.origCategory === 'string') {
						it.category = it.origCategory;
					}
				}

				// Не ответившие — в категорию ИЗОЛЯТОР, но в список они войдут:
				// так мёртвые с импорта видны в интерфейсе и оживают сами
				const data = readDataFile();
				if (deadItems.length) quarantineMark(data, deadItems);

				let current = [];
				try {
					const arr = JSON.parse(fs.readFileSync(FAVOURITES_FILE, 'utf8'));
					if (Array.isArray(arr)) current = arr;
				} catch (e) {}

				// Обогащаем логотипами из радио-библиотеки (cat_ + md5(uri)),
				// расширенные данные (включая резервы) — в stations-data.json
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
						// у существующих станций тоже учитываем резервы — дублей не будет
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

				// v1.6: локальные логотипы из нашего M3U (rfm-logo) — в библиотеку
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
						self.logger.info('[radio-for-me] привязано локальных логотипов из M3U: ' + logoCh);
					}
				} catch (eLogo) {}

				const synced = syncLabor(data);
				if (synced) self.logger.info('[radio-for-me] библиотека синхронизирована: изменений ' + synced);

				self.config.playlist_content = content;
				self.config.merge_mode = merge;
				try {
					fs.writeFileSync(path.join(__dirname, 'config.json'), JSON.stringify(self.config, null, 2) + '\n');
				} catch (e) {}

				let summary;
				if (dupCount) summary = tStr('Дубликатов в списке пропущено: ') + dupCount + '. ';
				else summary = '';
				if (switched) summary += tStr('Резервов задействовано: ') + switched + '. ';
				if (merge) {
					summary += tStr('Добавлено станций: ') + (result.length - current.length) + tStr('. Всего в списке: ') + result.length;
				} else {
					summary += tStr('Загружено станций: ') + result.length;
				}
				if (deadItems.length) {
					summary += tStr('. В ИЗОЛЯТОР переведено: ') + deadItems.length + briefNames(deadItems.map(function (i) { return i.name || i.uri; }));
				}
				try {
					const d2 = readDataFile();
					// v1.5: при замене списка станции, ушедшие из «МОИ РАДИО»,
					// сохраняют данные — пометка offList запрещает sweepOrphans
					// их удалять. Полное удаление — через «Удалить станцию»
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
				self.commandRouter.pushToastMessage('success', tStr('Импорт завершён'), summary, null, 86400000);
			});
	} catch (e) {
		self.commandRouter.pushToastMessage('error', tStr('Импорт радио'), tStr('Ошибка: ') + e.message);
	}
};

// Вспомогательная: группировка без изменения исходного массива
function grouped(list) {
	return groupAlternates(list);
}

// === Проверка уже загруженного списка ===
// Каждая станция проверяется по цепочке: первичный адрес, затем резервы,
// до трёх проходов. Мёртвые не удаляются — перемещаются в категорию
// ИЗОЛЯТОР (запись в «МОИ РАДИО» остаётся на своём месте). Станции из
// ИЗОЛЯТОРА проверяются на общих основаниях: ожили — автоматически
// возвращаются в прежнюю категорию. Если не ответил ни один поток —
// считаем это проблемой интернета и ничего не меняем

RadioForMe.prototype.checkExisting = function () {
	const self = this;
	try {
		let current = [];
		try {
			const arr = JSON.parse(fs.readFileSync(FAVOURITES_FILE, 'utf8'));
			if (Array.isArray(arr)) current = arr;
		} catch (e) {}

		if (!current.length) {
			self.commandRouter.pushToastMessage('error', tStr('Импорт радио'), tStr('Список «МОИ РАДИО» пуст — проверять нечего'));
			return;
		}

		const data = readDataFile();

		// dataMap: любой адрес (первичный или резерв) ведёт к записи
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
					uri: rec.uri, // проверка всегда начинается с первичного адреса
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

		self.commandRouter.pushToastMessage('info', tStr('Импорт радио'),
			tStr('Проверяю ') + items.length + tStr(' станций (в ИЗОЛЯТОРЕ: ') + quarCount0 + ')');

		const checkStart = Date.now();
		let checkDone = 0;
		let checkTotalN = 0;
		let checkLastName = '';
		// Пульс: тост обновляется каждые 2 секунды независимо от того,
		// завершилась ли какая-то станция — окно прогресса больше не исчезает,
		// и по «Прошло» всегда видно, что процесс жив
		const checkHb = setInterval(function () {
			const el = Math.round((Date.now() - checkStart) / 1000);
			if (el > 3600) { clearInterval(checkHb); return; }
			const t = el < 60 ? (el + tStr(' с')) : (Math.floor(el / 60) + tStr(' мин ') + (el % 60) + tStr(' с'));
			self.commandRouter.pushToastMessage('info',
				tStr('Проверка станций: ') + checkDone + tStr(' из ') + (checkTotalN || '…'),
				tStr('Прошло: ') + t + (checkLastName ? tStr('. Последняя: ') + checkLastName : ''),
				null, 2000);
		}, 2000);

		checkAll(items, 4,
			function (n, total, name, ok) {
				self.logger.info('[radio-for-me] проверка ' + n + '/' + total + ' → ' + (ok ? 'OK' : 'FAIL') + ' ' + name);
				checkDone = n;
				checkTotalN = total;
				checkLastName = String(name || '').slice(0, 60) + (ok ? '' : tStr(' — не отвечает'));
			},
			function (alive, deadNames, switched, deadItems) {
				clearInterval(checkHb);
				if (!alive.length) {
					const msg = tStr('Не ответил ни один поток (') + items.length + tStr(' проверено) — похоже, проблема с интернетом. Ничего не менял');
					try {
						const d2 = readDataFile();
						d2.lastCheck = msg + ' (' + new Date().toLocaleString('ru-RU') + ')';
						writeDataFile(d2);
					} catch (e) {}
					self.commandRouter.pushToastMessage('error', tStr('Импорт радио'), msg);
					return;
				}

				// Список «МОИ РАДИО» не меняется по составу — только адреса живых
				for (const e of current) {
					const it = items.find(function (i) { return i._entry === e; });
					if (it && alive.indexOf(it) !== -1) {
						e.uri = it.uri; // выбранный живой адрес
					}
				}

				fs.writeFileSync(FAVOURITES_FILE + '.bak', JSON.stringify(current, null, 2) + '\n');
				const tmp = FAVOURITES_FILE + '.tmp';
				fs.writeFileSync(tmp, JSON.stringify(current, null, 2) + '\n');
				fs.renameSync(tmp, FAVOURITES_FILE);
				self.saveNativeSnapshot();

				// Мёртвые — в категорию ИЗОЛЯТОР (запись остаётся в списке)
				if (deadItems.length) quarantineMark(data, deadItems);

				// Живые: обновление данных; вернувшиеся из ИЗОЛЯТОРА — в прежнюю категорию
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
					else if (it.primary) delete rec.active; // основной ожил — снимаем пометку
					if (it.logo) rec.logo = it.logo;
					if (it.catlogo) rec.catlogo = it.catlogo;
				}
				writeDataFile(data);

				const synced = syncLabor(data);
				if (synced) self.logger.info('[radio-for-me] библиотека синхронизирована: изменений ' + synced);

				enrichFromLibrary(alive);
				saveExtended(alive);

				let finalQuar = 0;
				for (const r of data.stations) {
					if (r && r.category === QUARANTINE_CAT && current.some(function (e) { return e && String(e.uri).trim() === String(r.uri).trim(); })) finalQuar++;
				}

				let summary = tStr('Живых: ') + alive.length + tStr(' из ') + items.length + '.';
				if (revived) summary += tStr(' Вернулось из ИЗОЛЯТОРА: ') + revived + '.';
				if (switched) summary += tStr(' Переключено на резерв: ') + switched + '.';
				if (deadItems.length) {
					summary += tStr(' В ИЗОЛЯТОР переведено: ') + deadItems.length + briefNames(deadItems.map(function (i) { return i.name || i.uri; }));
				}
				summary += tStr(' Всего в ИЗОЛЯТОРЕ: ') + finalQuar + '.';
				if (synced) summary += tStr(' Библиотека обновлена: изменений ') + synced + '.';
				// Итог сохраняется в расширенные данные — его можно прочитать
				// в секции «О плагине» настроек, тост в интерфейсе недолговечен
				try {
					const d2 = readDataFile();
					d2.lastCheck = summary + ' (' + new Date().toLocaleString('ru-RU') + ')';
					writeDataFile(d2);
				} catch (e) {}
				self.commandRouter.pushToastMessage('success', tStr('Проверка завершена'), summary, null, 86400000);
			});
	} catch (e) {
		self.commandRouter.pushToastMessage('error', tStr('Импорт радио'), tStr('Ошибка: ') + e.message);
	}
};

// === Возврат всех записей из изолятора ===
// Без проверки: все станции категории ИЗОЛЯТОР возвращают прежнюю категорию.
// Список «МОИ РАДИО» не меняется — порядок и адреса остаются как были.
// Синхронизация с радио-библиотекой вернёт станции и в её дерево категорий.
// Если какая-то из возвращённых снова мертва, следующая проверка вернёт
// её в ИЗОЛЯТОР

RadioForMe.prototype.restoreQuarantine = function () {
	const self = this;
	try {
		const data = readDataFile();
		let restored = 0;
		for (const r of data.stations) {
			if (r && r.category === QUARANTINE_CAT && restoreRecCategory(r, data)) restored++;
		}

		if (!restored) {
			self.commandRouter.pushToastMessage('info', tStr('Возврат из изолятора'), tStr('В ИЗОЛЯТОРЕ никого нет — возвращать нечего'));
			return;
		}

		writeDataFile(data);

		const synced = syncLabor(data);
		if (synced) self.logger.info('[radio-for-me] библиотека синхронизирована: изменений ' + synced);

		let summary = tStr('Возвращено в прежние категории: ') + restored + '.';
		if (synced) summary += tStr(' Библиотека обновлена: изменений ') + synced + '.';
		summary += tStr(' Если какая-то снова мертва, следующая проверка вернёт её в ИЗОЛЯТОР.');
		self.commandRouter.pushToastMessage('success', tStr('Возврат из изолятора'), summary, null, 86400000);
	} catch (e) {
		self.commandRouter.pushToastMessage('error', tStr('Возврат из изолятора'), tStr('Ошибка: ') + e.message);
	}
};

// === Удаление дубликатов ===
// Строгое сравнение по точному uri (после trim): для каждого URL остаётся
// последняя запись. Категория ИЗОЛЯТОР — обычная категория, её станции
// участвуют на общих основаниях. Ничего по подстрокам не ищем —
// в тройняшки-FLAC не путаемся.

RadioForMe.prototype.removeDuplicates = function () {
	const self = this;
	try {
		let current = [];
		try {
			const arr = JSON.parse(fs.readFileSync(FAVOURITES_FILE, 'utf8'));
			if (Array.isArray(arr)) current = arr;
		} catch (e) {}

		if (!current.length) {
			self.commandRouter.pushToastMessage('error', tStr('Импорт радио'), tStr('Список «МОИ РАДИО» пуст — чистить нечего'));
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
			self.commandRouter.pushToastMessage('success', tStr('Удаление дубликатов'),
				tStr('Было: ') + current.length + tStr('. Удалено дублей: ') + removed + tStr('. Осталось: ') + out.length, null, 86400000);
		} else {
			self.commandRouter.pushToastMessage('success', tStr('Удаление дубликатов'),
				tStr('Дубликатов не найдено — все ') + out.length + tStr(' станций уникальны'), null, 86400000);
		}
	} catch (e) {
		self.commandRouter.pushToastMessage('error', tStr('Импорт радио'), tStr('Ошибка: ') + e.message);
	}
};

// === Экспорт списка и архива логотипов ===
// Список пишется в формате, который сам импортер принимает на вход:
// {format, version, categories, stations} — туда-обратно без потерь.
// Станции из ИЗОЛЯТОРА экспортируются как есть, со своей категорией —
// при восстановлении из бэкапа они вернутся туда же, в ИЗОЛЯТОР.
// Заодно собирается ZIP: папка images радио-библиотеки плюс stations.json и spb.json.

// ---------- Импорт с носителя (v1.6) ----------

// Ищем плейлисты и экспорты: домашняя папка, папка плагина, /data/INTERNAL
// и флешки (/mnt, два уровня вглубь). Тип определяем по содержимому —
// имя файла не важно, albumart.json тоже подойдёт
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
			if (head.slice(0, 2) === 'PK') continue; // архив — восстановление отдельной кнопкой
			if (/#EXTM3U|#EXTINF/i.test(head)) type = tStr('плейлист M3U');
			else {
				let j = null;
				try { j = JSON.parse(fs.readFileSync(full, 'utf8')); } catch (e) {}
				if (j && j.format === 'radio-importer-data') type = tStr('наш экспорт (категории применятся сами)');
				else if (j) type = tStr('JSON (неизвестный формат)');
				else if (/https?:\/\//i.test(head)) type = tStr('список ссылок');
				else continue;
			}
			out.push({ path: full, label: f + ' — ' + type + ' — ' + Math.round(size / 1024) + tStr(' КБ') });
		}
	}
	out.sort(function (a, b) { return a.path < b.path ? -1 : 1; });
	return out.slice(0, 50);
};

// Импорт выбранного файла: читаем и отдаём в общий конвейер savePlaylist.
// Путь ограничен /mnt, /data, /home и папкой плагина
RadioForMe.prototype.importFileSave = function (payload) {
	const self = this;
	const defer = libQ.defer();
	try {
		const p = String(self.plainValue(payload && payload.import_file) || '').trim();
		if (!p) { self.toast('error', tStr('Файл не выбран')); defer.resolve({}); return defer.promise; }
		const okRoot = ['/mnt/', '/data/', '/home/'];
		const allowed = okRoot.some(function (r) { return p.indexOf(r) === 0; }) || p.indexOf(__dirname) === 0;
		if (!allowed) { self.toast('error', tStr('Недопустимый путь файла')); defer.resolve({}); return defer.promise; }
		let buf;
		try { buf = fs.readFileSync(p); } catch (e) {
			self.toast('error', tStr('Файл не читается: ') + e.message);
			defer.resolve({});
			return defer.promise;
		}
		if (buf.slice(0, 2).toString('latin1') === 'PK') {
			self.toast('info', tStr('Это архив библиотеки — используйте кнопку «Восстановить» в секции «Восстановление из архива»'));
			defer.resolve({});
			return defer.promise;
		}
		const content = buf.toString('utf8').trim();
		if (!content) { self.toast('error', tStr('Файл пустой')); defer.resolve({}); return defer.promise; }
		if (content.indexOf('#RFM-DATA:') !== -1) {
			self.toast('info', tStr('Найден плейлист нашего формата — категории и логотипы применятся автоматически'));
		}
		self.logger.info('[radio-for-me] импорт с носителя: ' + p);
		self.savePlaylist({ playlist_content: content });
		defer.resolve({});
	} catch (e) {
		self.logger.error('[radio-for-me] importFileSave: ' + e.stack);
		self.toast('error', tStr('Ошибка импорта файла'));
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
			self.commandRouter.pushToastMessage('error', tStr('Импорт радио'), tStr('Список «МОИ РАДИО» пуст — экспортировать нечего'));
			return;
		}

		// Расширенные данные: категории, логотипы и резервы по любому uri группы
		const extended = readDataFile();
		// v2.0.9: библиотека — для categoryOf и картинок категорий
		const lib = self.loadData();

		const byUri = {};
		for (const s of extended.stations) {
			if (!s || !s.uri) continue;
			byUri[String(s.uri).trim()] = s;
			if (Array.isArray(s.alternates)) {
				for (const a of s.alternates) byUri[String(a).trim()] = s;
			}
		}
		// v2.0.9: категория экспорта — та же цепочка, что и в интерфейсе:
		// categoryOf(uri, lib): ИЗОЛЯТОР из библиотеки, затем ручные назначения
		// (config.json, ключи cat_<hash>), затем карта и записи библиотеки;
		// запасной источник — stations-data.json (категория из импорта)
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
			const primary = ext.uri || uri; // текущий адрес может быть резервом — экспортируем первичный
			const rec = {
				name: s.name || s.title || primary,
				uri: primary,
				category: catOfStation(uri, ext) // v2.0.9: полная цепочка categoryOf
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
				if (imgByLabel[rec.category]) c.image = imgByLabel[rec.category]; // v2.0.9: картинки из библиотеки и stations-data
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
		// v1.6: рядом с JSON — плейлист M3U со стандартными атрибутами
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

		// Архив логотипов: важная часть, но не повод ронять экспорт списка
		let archiveNote = '';
		try {
			const arch = createImagesArchive();
			if (arch) {
				archiveNote = tStr('. Архив логотипов: ') + arch.count + tStr(' файлов, ') + Math.round(arch.size / 1024) + ' КБ' + ((arch.usbCopied || arch.usbFailed) ? tStr('. Копия архива на флешках: записано ') + arch.usbCopied + (arch.usbFailed ? tStr(', не удалось: ') + arch.usbFailed : '') : '');
			} else {
				archiveNote = tStr('. Архив логотипов не создан: папка images не найдена');
			}
		} catch (e) {
			self.logger.error('[radio-for-me] ошибка создания архива: ' + e.message);
			archiveNote = tStr('. Архив логотипов не создан (подробности в журнале)');
		}

		self.commandRouter.pushToastMessage('success', tStr('Экспорт готов'),
			tStr('Станций: ') + stations.length + (quarCount ? tStr(' (в ИЗОЛЯТОРЕ: ') + quarCount + ')' : '') +
			tStr(', категорий: ') + usedCats.length + archiveNote +
			tStr('. Ссылки — в полях секции «Экспорт» (обновите страницу, если поля пустые)'),
			null, 86400000);
	} catch (e) {
		self.commandRouter.pushToastMessage('error', tStr('Импорт радио'), tStr('Ошибка: ') + e.message);
	}
};

// === Восстановление радио-библиотеки из архива ===
// v1.7.11: секция «Восстановление из архива» — источник выбирается в выпадающем
// списке. Источники: настоящие USB-носители (по /proc/mounts) и папки Volumio,
// в списке — только те, где найден «свой» ZIP (манифест), с датами снимков.
// Кнопка «Поиск» пересканирует и обновляет настройки. png копируются из корня
// выбранного USB-источника (существующие имена не заменяются).
// Итоги экспорта и восстановления — в restore-report.txt в папке плагина.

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

// v1.7.11: лёгкий читатель манифеста — EOCD и центральный каталог ZIP,
// сам архив целиком не читается. Возвращает {ok, created} или null.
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

// читает manifest.json из буфера (для совместимости с прежними вызовами)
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

// Дд.ММ чч:мм для подписей источников
RadioForMe.prototype.fmtDate = function (ts) {
    try {
        const d = new Date(ts);
        const p = function (x) { return (x < 10 ? '0' : '') + x; };
        return p(d.getDate()) + '.' + p(d.getMonth() + 1) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
    } catch (e) { return ''; }
};

// Скан папки: «свои» ZIP, самый свежий по манифесту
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

// Список источников с архивами: USB-носители + папки Volumio
RadioForMe.prototype.scanArchiveSources = function () {
    const out = [];
    const usbs = this.usbMountDirs();
    for (let i = 0; i < usbs.length; i++) {
        const d = usbs[i];
        const r = this.scanDirArchives(d);
        if (!r.best) continue;
        let label = path.basename(d) + tStr(' — архив от ') + this.fmtDate(r.bestDate);
        if (r.count > 1) label = path.basename(d) + tStr(' — архивов: ') + r.count + tStr(', свежий от ') + this.fmtDate(r.bestDate);
        out.push({ id: 'usb|' + d, kind: 'usb', dir: d, label: label, file: r.best, created: r.bestDate, count: r.count });
    }
    const vols = [['/home/volumio', 'Volumio (/home/volumio)'], [__dirname, tStr('Volumio (папка плагина)')]];
    for (let j = 0; j < vols.length; j++) {
        const r = this.scanDirArchives(vols[j][0]);
        if (!r.best) continue;
        let label = vols[j][1] + tStr(' — архив от ') + this.fmtDate(r.bestDate);
        if (r.count > 1) label = vols[j][1] + tStr(' — архивов: ') + r.count + tStr(', свежий от ') + this.fmtDate(r.bestDate);
        out.push({ id: 'vol|' + vols[j][0], kind: 'volumio', dir: vols[j][0], label: label, file: r.best, created: r.bestDate, count: r.count });
    }
    return out;
};

// v1.7.11: кнопка «Поиск» — пересканировать носители и обновить настройки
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
        self.toast('success', tStr('Поиск завершён: источников с архивами — ') + n + tStr('. Обновите страницу (F5), чтобы новые источники появились в списке'));
        self.logger.info('[radio-for-me] Поиск источников: найдено ' + n);
        defer.resolve({});
    } catch (e) {
        self.logger.error('[radio-for-me] rescanArchiveSources: ' + e.stack);
        self.toast('error', tStr('Ошибка поиска источников'));
        defer.reject(e);
    }
    return defer.promise;
};

// png из корня одного носителя -> images/, существующие имена пропускаем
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
            // v1.7.10: записываем содержимым — FAT/exFAT не держит метаданные
            fs.writeFileSync(dest, fs.readFileSync(srcFile));
            copied++;
            this.logger.info('[radio-for-me] png с носителя скопирован: ' + n);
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
            if (sel) msg = tStr('Выбранный источник недоступен: носитель выдернут или архив удалён. Нажмите «Поиск» и выберите источник заново');
            else if (sources.length) msg = tStr('Выберите источник архива в выпадающем списке и нажмите «Восстановить»');
            else msg = tStr('Наш архив не найден: вставьте USB-носитель с архивом и нажмите «Поиск»');
            self.toast('error', msg);
            try {
                fs.appendFileSync(path.join(__dirname, 'restore-report.txt'),
                    '=== Восстановление ' + new Date().toISOString() + ' ===\nОтказ: ' + msg + '\n\n');
            } catch (eRep) {}
            return;
        }

        // png из корня выбранного носителя (только USB-источники)
        let pngNote = '';
        if (pick.kind === 'usb') {
            try {
                const r = self.copyPngFromDir(pick.dir);
                if (r.copied || r.skipped) pngNote = ' Логотипов с носителя: скопировано ' + r.copied + ', пропущено ' + r.skipped + '.';
            } catch (ePng) {
                self.logger.error('[radio-for-me] copyPngFromDir: ' + ePng.message);
            }
        }

        // запоминаем выбор источника для следующих открытий настроек
        try {
            const f = self.commandRouter.pluginManager.getConfigurationFile(self.context, 'config.json');
            let cfg = {};
            try { cfg = JSON.parse(fs.readFileSync(f, 'utf8') || '{}'); } catch (e) {}
            cfg.restore_source_id = pick.id;
            fs.writeFileSync(f, JSON.stringify(cfg, null, 2) + '\n');
        } catch (eCfg) {}

        // v1.7.11: отчёт в restore-report.txt
        try {
            const lines = [];
            lines.push('=== Восстановление ' + new Date().toISOString() + ' ===');
            lines.push('Источник: ' + pick.label);
            lines.push('Архив: ' + pick.file + ' (создан ' + new Date(pick.created).toISOString() + ', своих архивов в источнике: ' + pick.count + ')');
            if (pngNote) lines.push(pngNote.trim());
            lines.push('');
            fs.appendFileSync(path.join(__dirname, 'restore-report.txt'), lines.join('\n') + '\n');
        } catch (eRep) {}

        self.doRestore(pick.file, pngNote);
    } catch (e) {
        self.commandRouter.pushToastMessage('error', tStr('Восстановление'), tStr('Ошибка: ') + e.message);
    }
};





// Общая распаковка: путь к ZIP → логотипы в images, данные в корень библиотеки
RadioForMe.prototype.doRestore = function (zipPath, pngNote) {
	const self = this;
	try {
		const buf = fs.readFileSync(zipPath);
		const entries = readZipEntries(buf);
		if (!entries || !entries.length) {
			self.commandRouter.pushToastMessage('error', tStr('Восстановление'),
				tStr('Файл ') + zipPath + tStr(' не читается как ZIP (повреждён или нестандартный)'), null, 86400000);
			return;
		}

		const imagesDir = IMAGES_DIR;
		fs.mkdirSync(imagesDir, { recursive: true });

		let imgs = 0, jsons = 0, skipped = 0, nativeRestored = false, freshNote = '';

		// v1.5.1: контроль свежести. Если архив старее текущих файлов данных —
		// предупреждаем в тосте: молча затирать свежие данные нельзя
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
						freshNote = tStr(' ВНИМАНИЕ: архив старее текущих данных (архив от ') +
							new Date(archDate).toLocaleString('ru-RU') + ').';
					}
				}
			} catch (e2) {}
			break;
		}

		for (const e of entries) {
			// Безопасность: принимаем только имена из белого списка, никаких путей наружу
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
				// v1.5.1: нативный список «МОИ РАДИО» — та самая причина
				// «восстановил, а станций нет». Пишем атомарно: tmp -> rename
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
			self.commandRouter.pushToastMessage('error', tStr('Восстановление'),
				tStr('В архиве не нашлось ни логотипов, ни файлов данных — это не тот ZIP'), null, 86400000);
			return;
		}

		self.commandRouter.pushToastMessage('success', tStr('Восстановление завершено'),
			tStr('Источник: ') + zipPath + tStr('. Логотипов записано: ') + imgs + tStr(', файлов данных: ') + jsons +
			(nativeRestored ? tStr(', нативный список «МОИ РАДИО» восстановлен') : '') +
			(skipped ? tStr(', пропущено посторонних записей: ') + skipped : '') +
			tStr('. Существовавшие файлы данных сохранены с суффиксом .bak.') +
			(nativeRestored ? tStr(' Список «МОИ РАДИО» обновится при следующем открытии раздела; если не обновился — перезапустите Volumio в секции «Обслуживание».') : '') +
			freshNote + (pngNote || ''),
			null, 86400000);
	} catch (e) {
		self.commandRouter.pushToastMessage('error', tStr('Восстановление'), tStr('Ошибка: ') + e.message);
	}
};

// === Сборка ZIP без внешних библиотек ===
// Внутрь кладём всю папку images радио-библиотеки плюс stations.json и spb.json —
// это полный снимок библиотеки: картинки без привязок, как мы выяснили, сами по себе мертвы.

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

	// Файлы данных радио-библиотеки — если есть
	for (const j of ['stations.json', 'spb.json']) {
		const full = path.join(__dirname, j);
		try {
			if (fs.existsSync(full)) files.push({ name: j, data: fs.readFileSync(full) });
		} catch (e) {}
	}

	if (!files.length) return null;

	// v1.5.1: полный бэкап — расширенные данные (категории), настройки,
	// экспорт и нативный список «МОИ РАДИО». Без списка архив был бы
	// «библиотекой без пульта»: категории на месте, а станций в списке нет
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

	// Манифест: дата, счётчики, версия формата — по нему doRestore
	// узнаёт «свой» архив и сравнивает свежесть с текущими данными
	const man = { format: 'radio-for-me-archive', version: 1, created: new Date().toISOString() };
	try {
		const labTmp = JSON.parse(fs.readFileSync(path.join(__dirname, 'stations.json'), 'utf8'));
		if (labTmp && Array.isArray(labTmp.stations)) man.stations = labTmp.stations.length;
	} catch (e) {}
	try { man.stationsData = (readDataFile().stations || []).length; } catch (e) {}
	files.push({ name: 'manifest.json', data: Buffer.from(JSON.stringify(man, null, 2), 'utf8') });

	fs.writeFileSync(ARCHIVE_FILE, makeZip(files));
	// v1.7.8: свежий архив сразу на все подключённые флешки —
	// скачивать по ссылке больше не нужно. На каждом носителе перезаписывается
	// только собственный radio-images-backup.zip, чужие файлы не трогаем
	// v1.7.9: архив — на настоящие USB-носители (по /proc/mounts), в корень
	let usbCopied = 0, usbFailed = 0;
	let usbList = [];
	try {
		const uDirs = RadioForMe.prototype.usbMountDirs();
		for (const d of uDirs) {
			try {
				// v1.7.10: содержимое без прав доступа и времён — FAT/exFAT их не держит,
				// и copyFileSync завершается EPERM; 18 МБ в памяти — приемлемо
				fs.writeFileSync(path.join(d, 'radio-images-backup.zip'), fs.readFileSync(ARCHIVE_FILE));
				usbCopied++;
				usbList.push(path.basename(d) + ' — записан');
			} catch (eU2) {
				usbFailed++;
				usbList.push(path.basename(d) + ' — не удалось: ' + eU2.message);
			}
		}
	} catch (eU) {}
	// v1.7.9: отчёт в restore-report.txt — тосты не нужно ловить
	try {
		const lines = [];
		lines.push('=== Экспорт ' + new Date().toISOString() + ' ===');
		lines.push('Архив: ' + ARCHIVE_FILE + ' (' + fs.statSync(ARCHIVE_FILE).size + ' байт, файлов: ' + files.length + ')');
		lines.push('USB-носители: ' + (usbList.length ? usbList.join('; ') : 'не найдено'));
		lines.push('');
		fs.appendFileSync(path.join(__dirname, 'restore-report.txt'), lines.join('\n') + '\n');
	} catch (eRep) {}
	return { count: files.length, size: fs.statSync(ARCHIVE_FILE).size, usbCopied: usbCopied, usbFailed: usbFailed };
}

// Минимальный корректный ZIP (метод store, без сжатия): локальные заголовки,
// центральный каталог и EOCD. PNG и так сжаты, повторное сжатие ничего не даст.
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
		local.writeUInt16LE(20, 4);   // версия
		local.writeUInt16LE(0, 6);    // флаги
		local.writeUInt16LE(0, 8);    // метод: store
		local.writeUInt16LE(0, 10);   // время
		local.writeUInt16LE(0, 12);   // дата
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

// Читатель нашего ZIP: находит EOCD с конца файла, идёт по центральному
// каталогу и вынимает данные каждой записи (метод store — без распаковки).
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
					// v1.7.7: deflate — ZIP, пересобранный на компьютере, тоже читается
					try {
						data = require('zlib').inflateRawSync(raw);
					} catch (eInfl) { data = Buffer.alloc(0); }
				}
			}
		}
		// удачно вынутые данные помечаем как store — doRestore их примет
		entries.push({ name: name, method: (data.length ? 0 : method), data: data });
		p += 46 + nameLen + extraLen + commentLen;
	}
	return entries;
}

// === Вспомогательные функции ===

// Краткий список имён для плашек: первые пять, остальное — в журнале
function briefNames(names) {
	if (!names || !names.length) return '';
	return ' — ' + names.slice(0, 5).join('; ') + (names.length > 5 ? tStr(' и ещё ') + (names.length - 5) + tStr(' (полный список в журнале)') : '');
}

// Проверка списка станций с резервами: каждая станция пробует первичный
// адрес, при сбое — резервы по порядку. Если вся цепочка молчит, проход
// повторяется ещё CHAIN_ATTEMPTS - 1 раз с паузой CHAIN_PAUSE: разовые
// 403 и таймауты часто временные, не повод отправлять станцию в изолятор.
// В повторных проходах используется браузерный User-Agent: часть серверов
// отдаёт 403 только незнакомым клиентам, хотя поток для плеера работает.
// Рабочий адрес возвращается в item.uri; если сработал резерв, в item.primary
// остаётся первичный адрес. Мёртвые возвращаются отдельным массивом deadItems

const CHAIN_ATTEMPTS = 3; // полных проходов по цепочке адресов станции
const CHAIN_PAUSE = 8000; // пауза между проходами, мс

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
					// вся цепочка молчит: повторный проход с паузой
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

// Запись по любому адресу группы из stations-data.json (для merge-проверки)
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

// Группировка резервных потоков: одинаковые категория и базовое имя
// (без пометки «резерв») — одна станция. Первый адрес становится основным.
// Уже собранные резервы входной записи сохраняются: группировка может
// вызываться поверх группировки (parseInput возвращает сгруппированный
// список), и предыдущий вызов нельзя терять.
// Поле origCategory (прежняя категория изоляторной записи) переносится
// в группу, чтобы изоляторная история не терялась при группировке
function groupAlternates(list) {
	const groups = [];
	const byKey = {};
	for (const s of list) {
		const base = String(s.name || s.title || '')
			.replace(/[—–-]\s*резерв.*$/i, '')
			.replace(/[,.\s]+$/, '').trim() || s.name || s.uri;
		const key = String(s.category || '') + '|' + base;
		if (!byKey[key]) {
			const g = { service: s.service || 'webradio', name: base, title: base, uri: s.uri };
			if (s.logo) g.logo = s.logo;
			if (s.category) g.category = s.category;
			if (s.catlogo) g.catlogo = s.catlogo;
			if (typeof s.origCategory === 'string') g.origCategory = s.origCategory;
			// резервы, уже собранные предыдущей группировкой, переносим в новую группу
			if (Array.isArray(s.alternates) && s.alternates.length) g.alternates = s.alternates.slice();
			byKey[key] = g;
			groups.push(g);
		} else {
			const g = byKey[key];
			if (s.uri !== g.uri && (!g.alternates || g.alternates.indexOf(s.uri) === -1)) {
				if (!g.alternates) g.alternates = [];
				g.alternates.push(s.uri);
			}
			// если у основного не было логотипа, а у резерва есть — забираем
			if (!g.logo && s.logo) g.logo = s.logo;
			if (!g.origCategory && typeof s.origCategory === 'string') g.origCategory = s.origCategory;
			// резервы из уже сгруппированной записи тоже вливаем, без повторов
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

// Проверка потока средствами Node: GET-запрос, до 8 секунд на ответ,
// переход по редиректам до трёх раз, один повтор при сбое.
// При повторе меняем User-Agent на браузерный: некоторые серверы отвечают
// 403 незнакомым клиентам, хотя плеер проходит свободно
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

// Приводим запись к нативному виду «МОИ РАДИО»: только service, name, title, uri
// (uri здесь — выбранный при проверке живой адрес)
function toNative(s) {
	return {
		service: s.service || 'webradio',
		name: s.name || s.title || s.uri,
		title: s.title || s.name || s.uri,
		uri: s.uri
	};
}

// Обогащение из радио-библиотеки: для каждого uri вычисляем cat_ + md5(uri),
// если в stations.json библиотеки есть логотип — проставляем путь к картинке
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

// Сохраняем расширенные данные (лого, категории, резервы) в stations-data.json.
// Ключ записи — первичный адрес; выбранный при проверке адрес хранится
// в поле active, резервы — в поле alternates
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
			else if (s.primary) delete rec.active; // основной ожил — снимаем пометку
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

// v1.6: сборка стандартного M3U с категориями (group-title), ссылками на
// логотипы (tvg-logo), локальными логотипами (rfm-logo) и маркером данных
// #RFM-DATA в первой строке — сторонние плееры читают её как комментарий
function buildM3uExport(self, current, extended, lib) {
	const byUri = {};
	for (const s of extended.stations) {
		if (!s || !s.uri) continue;
		byUri[String(s.uri).trim()] = s;
		if (Array.isArray(s.alternates)) {
			for (const a of s.alternates) byUri[String(a).trim()] = s;
		}
	}
	// v2.0.9: категория — той же цепочкой, что и в JSON-экспорте (categoryOf)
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
				lines.push('#EXTINF:-1 ' + attrs.join(' ') + ',' + nm + ' — резерв ' + (i + 1));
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

	// JSON: старый формат (массив записей) или полный (объект со stations и categories)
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
			// разобрались, но списка станций внутри нет
			return null;
		}
	}

	// M3U / M3U8: записи #EXTINF + адрес потока под ними.
	// Поле ввода в Volumio однострочное: при вставке файла переводы строк
	// теряются и весь плейлист склеивается в одну строку. Восстанавливаем
	// границы записей — маркер #EXTINF всегда начинает новую строку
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
				// URL ищем только вне кавычек атрибутов, иначе логотип примем за поток
				const lineNoAttrs = line.replace(/([A-Za-z0-9_-]+)="([^"]*)"/g, ' ');
				const inlineUrl = lineNoAttrs.match(/(https?:\/\/[^#\s]+)/i);
				if (inlineUrl) {
					// Адрес прилип к названию при склейке — отрезаем его от имени
					const uri = inlineUrl[1];
					const rawName = (pending && pending.name) || '';
					const name = rawName.replace(/https?:\/\/\S+.*$/i, '').replace(/[,.\s]+$/, '').trim();
					const attrs = pending ? pending.attrs : {};
					const rec = { service: 'webradio', name: name || uri, title: name || uri, uri: uri };
					if (attrs['tvg-logo']) rec.logo = attrs['tvg-logo'];
					if (attrs['group-title']) rec.category = attrs['group-title'];
					const catlogo = attrs['tvg-catlogo'] || attrs['catlogo'];
					if (catlogo) rec.catlogo = catlogo;
					// v1.6: наши атрибуты — категория и локальный логотип
					if (attrs['rfm-cat']) rec.category = attrs['rfm-cat'];
					if (attrs['rfm-logo']) rec.rfmlogo = attrs['rfm-logo'];
					stations.push(rec);
					pending = null;
				}
			} else if (line[0] === '#') {
				continue; // прочие директивы (#EXTM3U, комментарии и т. п.)
			} else {
				const mu = line.match(/^(https?:\/\/[^#\s]+)/i);
				if (!mu) { pending = null; continue; }
				// Адрес без записи #EXTINF перед ним — шапка или мусор, пропускаем:
				// ссылка из комментария не должна стать станцией с URL вместо имени
				if (!pending) continue;
				const uri = mu[1];
				const attrs = pending.attrs;
				const name = pending.name || uri;
				const rec = { service: 'webradio', name: name, title: name, uri: uri };
				if (attrs['tvg-logo']) rec.logo = attrs['tvg-logo'];
				if (attrs['group-title']) rec.category = attrs['group-title'];
				const catlogo = attrs['tvg-catlogo'] || attrs['catlogo'];
				if (catlogo) rec.catlogo = catlogo;
				// v1.6: наши атрибуты — категория и локальный логотип
				if (attrs['rfm-cat']) rec.category = attrs['rfm-cat'];
				if (attrs['rfm-logo']) rec.rfmlogo = attrs['rfm-logo'];
				stations.push(rec);
				pending = null;
			}
		}
		if (stations.length) return groupAlternates(stations);
	}

	// Одиночный URL
	if (/^https?:\/\//i.test(text) && !/\s/.test(text)) {
		return [{ service: 'webradio', name: text, title: text, uri: text }];
	}

	// Свободный текст: вытаскиваем URL и имена перед ними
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

// Разбор строки #EXTINF: атрибуты — до первой запятой, название — после неё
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
