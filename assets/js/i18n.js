(function () {
  'use strict';

  var STORAGE_KEY = 'boardhack-lang';
  var dict = {
    en: {
      title: 'BoardHack — Chess, Checkers & Board Game Assistant',
      description: 'BoardHack is an Android assistant for chess, checkers (draughts) and Corners, with local computer engines, voice move input and spoken engine replies.',
      skip: 'Skip to content',
      navLabel: 'Primary',
      navGames: 'Games',
      navFeatures: 'Features',
      navScreens: 'Screens',
      navHow: 'How it works',
      navFaq: 'FAQ',
      navLicenses: 'Licences',
      languageLabel: 'Language',
      menuLabel: 'Menu',
      downloadShort: 'Download',
      eyebrow: 'Android 8.0+ · arm64 · local engines',
      heroTitle1: 'Play on a real board.',
      heroTitle2: 'BoardHack plays your side.',
      heroText: 'BoardHack keeps your game on a real board and plays for you. Just give it the opponent’s move — by voice, or with invisible input while holding the phone in your hand — and make the move you hear in your headset without taking your eyes off the board.',
      downloadApk: 'Download APK',
      openPhone: 'Open on phone',
      qrTitle: 'Open on your phone',
      qrInstruction: 'Point your phone camera at the code and tap the link that appears — the site will open on your phone.',
      qrCopy: 'Copy link',
      heroArtAlt: 'BoardHack artwork: a chess king wearing a gaming headset',
      viewGithub: 'View on GitHub',
      versionWord: 'Version',
      heroPrivacy: 'No account, ads or analytics; internet is only used for optional update checks.',
      feedbackLink: 'Feedback / Report a bug',
      heroChipVoiceTitle: 'Pass a move',
      heroChipVoiceText: 'b2 - b4',
      heroChipEngineTitle: 'Engine reply',
      heroChipEngineText: 'spoken to your headset',
      gamesEyebrow: 'Three games, one assistant',
      gamesTitle: 'Built for the board in front of you',
      gamesLead: 'The phone keeps the position, plays your side and speaks the move — the real pieces stay in the game.',
      chessTitle: 'Chess',
      chessText: 'Full chess rules with Stockfish running locally. Levels 1–5, plus a FEN position editor.',
      chessMeta1: 'Stockfish · levels 1–5',
      chessMeta2: 'FEN editor',
      draughtsTitle: 'Draughts',
      draughtsText: 'Russian, Brazilian and English 8×8 draughts on the device, powered by py-draughts.',
      draughtsMeta1: 'Russian · Brazilian · English',
      draughtsMeta2: 'Engine levels 1–5',
      cornersTitle: 'Corners',
      cornersText: 'Classic 3×3 corners with a custom-built engine, plus 3×4, 4×4 and triangle setups.',
      cornersMeta1: '3×3 · 3×4 · 4×4 · triangle',
      cornersMeta2: '1–10 s move budget',
      featuresTitle: 'An invisible agent plays for you',
      featureVoiceTitle: 'Pass a move by voice',
      featureVoiceText: 'Tap the microphone or a headset button and say the opponent’s move in your own coordinates: “b2 - b4”. After replying, BoardHack turns the microphone back on.',
      featureSpeechTitle: 'Moves spoken aloud',
      featureSpeechText: 'The engine’s reply is spoken as coordinates, such as “b2 - d4”. Phrases, speed and volume are adjustable; sound goes to your headset by default.',
      featureBlindTitle: 'Invisible input',
      featureBlindText: 'Keep the phone in your hand or under the table without looking at the screen: letters on the left, ranks on the right, each choice spoken in your headset. To everyone else, it is almost invisible.',
      featureAutoTitle: 'Automatic play for your side',
      featureAutoText: 'When it is your turn, BoardHack searches and applies its move right away. There is no hint button — it plays your side for you.',
      featureEditorTitle: 'Position editor',
      featureEditorText: 'Set up any starting position for all three games, choose your side and orientation, and start from that exact board.',
      featureBackgroundTitle: 'Works in the background',
      featureBackgroundText: 'Background the app or turn off the screen: the agent will keep listening for moves and reply.',
      screensEyebrow: 'Boards at a glance',
      screensTitle: 'The same dark board, three moods',
      screensLead: 'Preview boards for the three games. On-device captures will replace these previews without changing the page structure.',
      screenChess: 'Chess — Stockfish on your side',
      screenDraughts: 'Draughts — 8×8 variants',
      screenCorners: 'Corners — homes in opposite corners',
      openChessScreenshot: 'Open chess screenshot',
      openDraughtsScreenshot: 'Open draughts screenshot',
      openCornersScreenshot: 'Open corners screenshot',
      screenshotChessAlt: 'Chess starting position',
      screenshotDraughtsAlt: 'Draughts starting position',
      screenshotCornersAlt: 'Corners starting position',
      howEyebrow: 'How it works',
      howTitle: 'Three steps, eyes on the board',
      step1Title: 'Play on a real board',
      step1Text: 'You play with real pieces while the app tracks the position and plays for you. Choose a game, your side and the board orientation.',
      step2Title: 'Give it the opponent’s move',
      step2Text: 'Say it by voice — “b2 - b4” in your own coordinates — or use invisible input, holding the phone without looking at the screen. The move is checked against the position.',
      step3Title: 'Play the spoken reply',
      step3Text: 'The app picks and plays its reply for you, then speaks it. Move the real piece — in voice mode the microphone turns back on by itself.',
      installTitle: 'Installing the APK',
      installText: 'Download app.apk, allow installation from your browser or file manager if Android asks, and open the file. Updates are manual: download the newest APK and install it over the previous version.',
      downloadEyebrow: 'Latest stable Android release',
      downloadTitle: 'Download BoardHack',
      downloadLead: 'One APK for all three games. The button always points to the newest stable release asset.',
      versionLabel: 'Version',
      releasedLabel: 'Released',
      sizeLabel: 'Size',
      requirementsLabel: 'Requirements',
      requirementsValue: 'Android 8.0+ · arm64-v8a',
      shaLabel: 'SHA-256',
      downloadButton: 'Download app.apk',
      allReleases: 'All releases',
      updateNote: 'Installed BoardHack can check for updates at launch when internet is available and notify you about a new release. Open the downloaded app.apk and allow installation if Android asks.',
      faqEyebrow: 'Questions',
      faqTitle: 'Before the first game',
      faq2Q: 'Which devices are supported?',
      faq2A: 'Android 8.0 (API 26) or newer on an arm64-v8a device. There is no x86_64 emulator build and no iOS version.',
      faq3Q: 'How does voice input work?',
      faq3A: 'Turn on voice mode and say only the opponent’s move in your own coordinates, for example “b2 - b4” or “61 62”. A headset play/pause button also toggles the microphone. After replying, the app speaks its move and turns the microphone back on.',
      faqInvisibleQ: 'How does invisible input work?',
      faqInvisibleA: 'Turn it on and the screen splits into two halves: letters a–h on the left, ranks 1–8 on the right, bottom-up. Enter the “from” square with a letter and a digit, tap the left half to confirm, then enter “to” the same way. Choices are spoken, can be changed before confirmation, and the move applies right after the destination. A long press on the left cancels input; on the right it repeats the app’s last move.',
      faq4Q: 'Will moves be spoken through the phone speaker?',
      faq4A: 'By default, sound goes to your headset. The phone speaker is used only if you enable that option in settings; a speaker button can mute speech for the current session.',
      faq5Q: 'What happens if the real board and the app disagree?',
      faq5A: 'Use Undo to remove the last pair of moves, or start a new game. BoardHack cannot see the physical board, so the tracked position depends on moves entered into the app.',
      licensesEyebrow: 'Licences and credits',
      licensesTitle: 'Open engines, clear credits',
      licensesLead: 'BoardHack is distributed under GPL-3.0. Third-party engines and assets keep their own licences; the full list is kept with the site and the Android source.',
      licenseAppTitle: 'BoardHack — GPL-3.0',
      licenseAppText: 'The Android source is released under GPL-3.0 so the distributed APK can be rebuilt and audited.',
      licenseSourceTitle: 'Source code',
      licenseSourceText: 'The Android app and this site are public. Releases are published from the site repository.',
      licenseAppSourceLink: 'Android source',
      licenseSourceLink: 'Website source',
      licenseThirdTitle: 'Engines and libraries',
      licenseStockfish: '— GPL-3.0 chess engine',
      licenseDraughts: '— GPL-3.0 draughts engine',
      licenseChesslib: '— Apache-2.0 rules, FEN and PGN',
      licenseNoticesLink: 'Full third-party notices',
      licenseAssetsTitle: 'Pieces and fonts',
      licensePieces: 'Chess pieces: JohnPablok’s improved Cburnett set (CC BY-SA 3.0), changes listed in the notices. Unicode symbols: DejaVu Sans.',
      licenseFont: 'Website fonts: Inter and Manrope (SIL OFL 1.1).',
      footerTag: 'Made for games played on a real board.',
      footerNav: 'Footer',
      footerReleases: 'Releases',
      footerSource: 'Source code',
      footerNote: 'Android app · internet only for optional update checks · Android 8.0+',
      footerRights: 'Site code is MIT; app and third-party licences are listed above. Visit statistics are counted with GoatCounter (no cookies) and are visible only to the site owner.',
      lightboxClose: 'Close preview'
    },
    ru: {
      title: 'BoardHack — помощник для шахмат, шашек и настольных игр',
      description: 'BoardHack — Android-помощник для шахмат, шашек и уголков с локальными компьютерными движками, голосовым вводом ходов и озвучкой ответов движка.',
      skip: 'Перейти к содержимому',
      navLabel: 'Основная навигация',
      navGames: 'Игры',
      navFeatures: 'Возможности',
      navScreens: 'Экраны',
      navHow: 'Как работает',
      navFaq: 'FAQ',
      navLicenses: 'Лицензии',
      languageLabel: 'Язык',
      menuLabel: 'Меню',
      downloadShort: 'Скачать',
      eyebrow: 'Android 8.0+ · arm64 · локальные движки',
      heroTitle1: 'Играйте за настоящей доской.',
      heroTitle2: 'BoardHack играет за вас.',
      heroText: 'BoardHack ведёт вашу партию на настоящей доске и играет за вас. Просто дайте ему ход соперника — голосом, или невидимым вводом просто держа телефон в руке, — и сделайте услышанный в наушник ход не отрывая взгляд от доски.',
      downloadApk: 'Скачать APK',
      openPhone: 'Открыть на телефоне',
      qrTitle: 'Открыть на телефоне',
      qrInstruction: 'Наведите камеру телефона на код и нажмите появившуюся ссылку — сайт откроется на телефоне.',
      qrCopy: 'Копировать ссылку',
      heroArtAlt: 'Иллюстрация BoardHack: шахматный король в гарнитуре',
      viewGithub: 'Открыть на GitHub',
      versionWord: 'Версия',
      heroPrivacy: 'Без аккаунта, рекламы и аналитики; интернет нужен только для необязательной проверки обновлений.',
      feedbackLink: 'Обратная связь / сообщить об ошибке',
      heroChipVoiceTitle: 'Передача координат',
      heroChipVoiceText: 'б2 - б4',
      heroChipEngineTitle: 'Ответ движка',
      heroChipEngineText: 'озвучивается в наушник',
      gamesEyebrow: 'Три игры, один помощник',
      gamesTitle: 'Создано для доски перед вами',
      gamesLead: 'Телефон ведёт позицию, играет за вас и озвучивает ход — настоящие фигуры остаются в игре.',
      chessTitle: 'Шахматы',
      chessText: 'Полные шахматные правила и локальный Stockfish. Уровни 1–5 и редактор позиции FEN.',
      chessMeta1: 'Stockfish · уровни 1–5',
      chessMeta2: 'Редактор FEN',
      draughtsTitle: 'Шашки',
      draughtsText: 'Русские, бразильские и английские шашки 8×8 на устройстве — на движке py-draughts.',
      draughtsMeta1: 'Русские · бразильские · английские',
      draughtsMeta2: 'Уровни движка 1–5',
      cornersTitle: 'Уголки',
      cornersText: 'Классические уголки 3×3 с собственным движком, плюс варианты 3×4, 4×4 и треугольник.',
      cornersMeta1: '3×3 · 3×4 · 4×4 · треугольник',
      cornersMeta2: 'Бюджет хода 1–10 с',
      featuresTitle: 'Невидимый агент играет за вас',
      featureVoiceTitle: 'Передача хода голосом',
      featureVoiceText: 'Нажмите микрофон или кнопку на гарнитуре и назовите ход соперника в своих координатах: «б2 - б4». После ответа приложение само снова включит микрофон.',
      featureSpeechTitle: 'Ходы вслух',
      featureSpeechText: 'Ответ движка озвучивается координатами, например «б2 - д4». Реплики, скорость и громкость настраиваются; по умолчанию звук идёт только в гарнитуру.',
      featureBlindTitle: 'Невидимый ввод',
      featureBlindText: 'Телефон можно держать в руке или под столом и не смотреть на экран: слева — буквы, справа — цифры, а выбор озвучивается в наушник. Со стороны это почти не заметно.',
      featureAutoTitle: 'Автоматическая игра за вас',
      featureAutoText: 'Когда ваш ход, BoardHack сразу ищет и применяет свой ответ. Кнопки подсказки нет — он играет за вашу сторону.',
      featureEditorTitle: 'Редактор позиции',
      featureEditorText: 'Соберите любую стартовую позицию для всех трёх игр, выберите сторону и ориентацию — и начните партию именно с неё.',
      featureBackgroundTitle: 'Работает в фоне',
      featureBackgroundText: 'Приложение можно свернуть или выключить экран: агент продолжит слушать ходы и давать ответ',
      screensEyebrow: 'Доски одним взглядом',
      screensTitle: 'Одна тёмная доска, три характера',
      screensLead: 'Предпросмотр досок трёх игр. Скриншоты с устройства заменят эти превью без изменения структуры страницы.',
      screenChess: 'Шахматы — Stockfish за вас',
      screenDraughts: 'Шашки — варианты 8×8',
      screenCorners: 'Уголки — дома в противоположных углах',
      openChessScreenshot: 'Открыть скриншот шахмат',
      openDraughtsScreenshot: 'Открыть скриншот шашек',
      openCornersScreenshot: 'Открыть скриншот уголков',
      screenshotChessAlt: 'Шахматы, начальная позиция',
      screenshotDraughtsAlt: 'Шашки, начальная позиция',
      screenshotCornersAlt: 'Уголки, начальная позиция',
      howEyebrow: 'Как работает',
      howTitle: 'Три шага, взгляд на доске',
      step1Title: 'Игра на настоящей доске',
      step1Text: 'Вы играете настоящими фигурами, а приложение ведёт позицию и играет за вас. Выберите игру, сторону и ориентацию доски.',
      step2Title: 'Дайте ему ход соперника',
      step2Text: 'Голосом: «б2 - б4» — в вашей системе координат. Или невидимым вводом, не глядя на экран и держа телефон в руке. Ход проверяется по позиции.',
      step3Title: 'Сыграйте озвученный ответ',
      step3Text: 'Приложение само выбирает и делает ответ за вас, затем озвучивает его. В голосовом режиме микрофон после этого снова включится сам.',
      installTitle: 'Установка APK',
      installText: 'Скачайте app.apk, разрешите установку из браузера или файлового менеджера, если Android спросит, и откройте файл. Обновление ручное: скачайте новый APK и установите поверх старого.',
      downloadEyebrow: 'Последний стабильный релиз для Android',
      downloadTitle: 'Скачать BoardHack',
      downloadLead: 'Один APK для всех трёх игр. Кнопка всегда ведёт на самый новый стабильный релиз.',
      versionLabel: 'Версия',
      releasedLabel: 'Дата',
      sizeLabel: 'Размер',
      requirementsLabel: 'Требования',
      requirementsValue: 'Android 8.0+ · arm64-v8a',
      shaLabel: 'SHA-256',
      downloadButton: 'Скачать app.apk',
      allReleases: 'Все релизы',
      updateNote: 'Установленный BoardHack может проверять обновления при запуске, если есть интернет, и уведомлять о новом релизе. Откройте скачанный app.apk и разрешите установку, если Android попросит.',
      faqEyebrow: 'Вопросы',
      faqTitle: 'Перед первой партией',
      faq2Q: 'Какие устройства поддерживаются?',
      faq2A: 'Android 8.0 (API 26) и новее на устройстве с arm64-v8a. Сборки для эмулятора x86_64 и версии для iOS нет.',
      faq3Q: 'Как работает голосовой ввод?',
      faq3A: 'Включите голосовой режим и назовите только ход соперника в своей системе координат: «б2 - б4» или «61 62». Кнопка play/pause на гарнитуре тоже включает и выключает микрофон. После ответа приложение озвучит ход и снова включит микрофон.',
      faqInvisibleQ: 'Как работает невидимый ввод?',
      faqInvisibleA: 'Включите его: экран делится на две половины — слева буквы a–h, справа цифры 1–8 снизу вверх. Введите клетку «откуда» буквой и цифрой, нажмите левую половину для подтверждения, затем так же введите «куда». Выбор озвучивается и его можно изменить до подтверждения; после «куда» ход делается сразу. Долгое нажатие слева отменяет ввод, справа повторяет последний ход приложения.',
      faq4Q: 'Будет ли речь идти через динамик телефона?',
      faq4A: 'По умолчанию звук идёт в гарнитуру. Динамик телефона используется только если вы разрешите это в настройках; отдельной кнопкой речь можно выключить на текущую сессию.',
      faq5Q: 'Что делать, если физическая доска и приложение разошлись?',
      faq5A: 'Нажмите «Отменить», чтобы убрать последнюю пару ходов, или начните новую игру. BoardHack не видит физическую доску, поэтому позиция зависит от ходов, введённых в приложение.',
      licensesEyebrow: 'Лицензии и авторство',
      licensesTitle: 'Открытые движки, честные подписи',
      licensesLead: 'BoardHack распространяется под GPL-3.0. Сторонние движки и ассеты остаются под своими лицензиями; полный список хранится вместе с сайтом и исходниками Android-приложения.',
      licenseAppTitle: 'BoardHack — GPL-3.0',
      licenseAppText: 'Исходники Android-приложения выпускаются под GPL-3.0, чтобы распространяемый APK можно было пересобирать и проверять.',
      licenseSourceTitle: 'Исходный код',
      licenseSourceText: 'Приложение и этот сайт публичны. Релизы публикуются из репозитория сайта.',
      licenseAppSourceLink: 'Исходники Android',
      licenseSourceLink: 'Исходники сайта',
      licenseThirdTitle: 'Движки и библиотеки',
      licenseStockfish: '— шахматный движок GPL-3.0',
      licenseDraughts: '— шашечный движок GPL-3.0',
      licenseChesslib: '— Apache-2.0: правила, FEN и PGN',
      licenseNoticesLink: 'Полный список третьих сторон',
      licenseAssetsTitle: 'Фигуры и шрифты',
      licensePieces: 'Шахматные фигуры: JohnPablok’s improved Cburnett (CC BY-SA 3.0), изменения — в уведомлениях. Unicode-символы: DejaVu Sans.',
      licenseFont: 'Шрифты сайта: Inter и Manrope (SIL OFL 1.1).',
      footerTag: 'Создано для игр на настоящей доске.',
      footerNav: 'Подвал',
      footerReleases: 'Релизы',
      footerSource: 'Исходный код',
      footerNote: 'Android-приложение · интернет — только для необязательной проверки обновлений · Android 8.0+',
      footerRights: 'Код сайта — MIT; лицензии приложения и третьих сторон указаны выше. Статистика посещений считается через GoatCounter (без cookies) и видна только владельцу сайта.',
      lightboxClose: 'Закрыть предпросмотр'
    }
  };

  function normalize(lang) {
    return lang === 'ru' ? 'ru' : 'en';
  }

  function pathLocale() {
    var path = window.location.pathname || '';
    if (/(^|\/)ru(\/|$)/.test(path)) return 'ru';
    if (/(^|\/)en(\/|$)/.test(path)) return 'en';
    return null;
  }

  function detect(lang) {
    if (lang) return normalize(lang);
    try {
      var q = new URLSearchParams(window.location.search).get('lang');
      if (q) return normalize(q);
      var fromPath = pathLocale();
      if (fromPath) return fromPath;
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return normalize(stored);
    } catch (e) {}
    var languages = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    var prefersRu = languages.some(function (l) {
      return (l || '').toLowerCase().indexOf('ru') === 0;
    });
    return prefersRu ? 'ru' : 'en';
  }

  var current = normalize(window.__boardhackLang || detect());

  function t(key, lang) {
    var l = lang || current;
    return (dict[l] && dict[l][key]) || dict.en[key] || key;
  }

  function apply(lang) {
    current = normalize(lang || current);
    document.documentElement.lang = current;
    document.documentElement.dataset.lang = current;
    document.title = t('title');

    var description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', t('description'));
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t('title'));
    var ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', t('description'));

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      el.setAttribute('alt', t(el.getAttribute('data-i18n-alt')));
    });
    document.querySelectorAll('[data-screenshot-ru]').forEach(function (el) {
      var src = el.getAttribute(current === 'ru' ? 'data-screenshot-ru' : 'data-screenshot-en');
      if (src) el.src = src;
    });
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang-btn') === current ? 'true' : 'false');
    });

    window.dispatchEvent(new CustomEvent('boardhack:languagechange', { detail: { lang: current } }));
    return current;
  }

  function setLang(lang, store) {
    var next = normalize(lang);
    if (store !== false) {
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
    }
    var fromPath = pathLocale();
    if (fromPath && fromPath !== next) {
      var nextPath = window.location.pathname.replace(
        new RegExp('/' + fromPath + '(/|$)'),
        '/' + next + '$1'
      );
      window.location.assign(nextPath + window.location.hash);
      return next;
    }
    return apply(next);
  }

  window.BoardHackI18n = {
    dict: dict,
    getLang: function () { return current; },
    setLang: setLang,
    apply: apply,
    t: t
  };

  document.addEventListener('DOMContentLoaded', function () {
    apply(detect(window.__boardhackLang));
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLang(btn.getAttribute('data-lang-btn'), true);
      });
    });
  });
})();
