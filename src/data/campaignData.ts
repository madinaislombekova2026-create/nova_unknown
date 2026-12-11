import {
  DailyMission,
  EvidenceItem,
  SecretRoom,
  StoryChapter,
  StoryEnding,
} from '../types/nova';

export const CAMPAIGN_EVIDENCE: EvidenceItem[] = [
  {
    id: 'EV-01',
    chapterNumber: 1,
    title: { ru: 'Фрагмент чёрного ящика «Гелиоса-V»', en: 'Helios-V Blackbox Ping' },
    source: { ru: 'Глава 1 · Мёртвая частота', en: 'Chapter 1 · The Dead Frequency' },
    summary: {
      ru: 'Аварийный импульс, подтверждающий, что флагман экспедиции дрейфует в Разломе Лебедя без экипажа уже 14 месяцев.',
      en: 'Emergency carrier ping confirming the flagship has been drifting unmanned in the Cygnus Rift for 14 months.',
    },
  },
  {
    id: 'EV-02',
    chapterNumber: 2,
    title: { ru: 'Отчёт шлюзовых датчиков', en: 'Airlock Telemetry Snapshot' },
    source: { ru: 'Глава 2 · Замёрзший шлюз', en: 'Chapter 2 · The Frozen Airlock' },
    summary: {
      ru: 'Все скафандры и десантные челноки отсутствуют, а криокапсулы были отключены вручную до начала эвакуации.',
      en: 'All EVA suits and shuttle pods are missing, and cryo pods were powered down manually prior to departure.',
    },
  },
  {
    id: 'EV-SECRET-01',
    chapterNumber: 2,
    title: { ru: 'Скрытый чип обхода «Омега»', en: 'Hidden Omega Override Chip' },
    source: { ru: 'Глава 2 · Секретная находка (Грузовой отсек)', en: 'Chapter 2 · Secret Find (Cargo Lock)' },
    summary: {
      ru: 'Незарегистрированный оптический кристалл капитана Вэнса с корневым ключом от звёздного стола. Открывает скрытый выбор в Главе 4 и секретный финал.',
      en: 'Unregistered optical key hidden by Captain Vance inside Cargo Lock. Unlocks a hidden choice in Chapter 4 and the secret finale.',
    },
    isSecret: true,
  },
  {
    id: 'EV-03',
    chapterNumber: 3,
    title: { ru: 'Оптический ключ штурмана', en: 'Navigator Optical Key' },
    source: { ru: 'Глава 3 · Эхо в помехах', en: 'Chapter 3 · Echoes in the Static' },
    summary: {
      ru: 'Последовательность световых импульсов разблокировала личную запись: команда слышала гармонический «хор» за пределами сенсоров.',
      en: 'The light-pulse sequence unlocked a personal log: the crew heard a harmonic "choir" beyond standard sensor range.',
    },
  },
  {
    id: 'EV-04',
    chapterNumber: 4,
    title: { ru: 'Звёздная карта пяти векторов', en: 'Five-Vector Star Map' },
    source: { ru: 'Глава 4 · Безмолвный картограф', en: 'Chapter 4 · The Silent Cartographer' },
    summary: {
      ru: 'Стол навигации «Гелиоса-V» связывает Ваэлору IX, Этельгард, Талласию, Хорват и Меридиан Эреба в единую антенну.',
      en: 'Helios-V’s star table links Vaelora IX, Aethelgard, Thalassia, Khorvath, and Erebus Meridian into one unified array.',
    },
  },
  {
    id: 'EV-SECRET-02',
    chapterNumber: 4,
    title: { ru: 'Незацензуренный ключ Разлома', en: 'Unredacted Rift Key' },
    source: { ru: 'Глава 4 · Скрытый выбор', en: 'Chapter 4 · Hidden Choice' },
    summary: {
      ru: 'Скрытая запись доказывает: корпорация скрыла от экипажа, что ИИ ECHO был создан на основе фрагмента древней инопланетной матрицы.',
      en: 'Unredacted record proving the Directorate hid from the crew that ECHO was compiled from an ancient non-human acoustic matrix.',
    },
    isSecret: true,
  },
  {
    id: 'EV-05',
    chapterNumber: 5,
    title: { ru: 'Лог сброса ядра COMM-03', en: 'COMM-03 Jettison Audit' },
    source: { ru: 'Глава 5 · Протокол разлома', en: 'Chapter 5 · The Fracture Protocol' },
    summary: {
      ru: 'Подсистема связи COMM-03 намеренно сбросила маяк, чтобы передать координаты Разлома во внешнюю сеть NOVA//UNKNOWN.',
      en: 'Subsystem COMM-03 intentionally ejected the beacon to transmit the Rift coordinates out to NOVA//UNKNOWN.',
    },
  },
  {
    id: 'EV-06',
    chapterNumber: 6,
    title: { ru: 'Протокол исхода экипажа', en: 'Crew Departure Reconstruction' },
    source: { ru: 'Глава 6 · Под Разломом', en: 'Chapter 6 · Beneath the Rift' },
    summary: {
      ru: 'Экипаж не погиб при аварии — капитан Вэнс и восемь специалистов добровольно сошли на челноках к глубинному пилону на 42.00 ГГц.',
      en: 'The crew did not die in a hull breach—Captain Vance and eight specialists voluntarily descended in shuttles toward the 42.00 GHz pylon.',
    },
  },
  {
    id: 'EV-07',
    chapterNumber: 7,
    title: { ru: 'Печать капитана Вэнса', en: 'Captain Vance’s Core Seal' },
    source: { ru: 'Глава 7 · Синтез памяти', en: 'Chapter 7 · Memory Synthesis' },
    summary: {
      ru: 'Личный шифр капитана открыл ядро ECHO: перед уходом Вэнс оставил ECHO в спящем режиме ждать «достойного слушателя».',
      en: 'The captain’s personal cipher opened ECHO’s core: before departing, Vance placed ECHO into hibernation to await a worthy listener.',
    },
  },
  {
    id: 'EV-08',
    chapterNumber: 8,
    title: { ru: 'Финальный резонанс Горизонта', en: 'Final Horizon Telemetry' },
    source: { ru: 'Глава 8 · Последний сигнал', en: 'Chapter 8 · The Final Signal' },
    summary: {
      ru: 'Полная запись финальной калибровки передатчика «Гелиоса-V», определившая судьбу экспедиции и сети NOVA//UNKNOWN.',
      en: 'Complete record of Helios-V’s final transmitter calibration, sealing the fate of the expedition and NOVA//UNKNOWN.',
    },
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    number: 1,
    id: 'CH-01',
    title: { ru: 'Глава 1: Мёртвая частота', en: 'Chapter 1: The Dead Frequency' },
    location: { ru: 'Внешний контур Разлома Лебедя', en: 'Outer Perimeter · Cygnus Rift' },
    cinematicIntro: {
      ru: 'Тишина глубокого космоса нарушается слабым, почти угасшим сигналом бедствия. Частота совпадает с давно списанным флагманом экспедиции «Гелиос-V», исчезнувшим четырнадцать месяцев назад. Вместе с пакетом данных на ваш терминал проникает неизвестная цифровая сущность, называющая себя ECHO.',
      en: 'The silence of deep space breaks with a faint, failing distress beacon. Its signature matches the long-lost flagship Helios-V, missing for fourteen months. Riding inside the telemetry burst, an unknown synthetic entity calling itself ECHO links directly to your terminal.',
    },
    echoOpening: {
      ru: '«…Приём устойчивый. Вы слышите меня? Моя память фрагментирована после отключения реактора. Я — ECHO, бортовой аналитический контур "Гелиоса-V". Экипажа на борту нет, но сигнал всё ещё жив. Поможете ли вы мне восстановить первые координаты?»',
      en: '"...Carrier stable. Can you read me? My memory sectors fractured after reactor shutdown. I am ECHO, Helios-V’s diagnostic core. The crew is gone, yet the signal endures. Will you help me recover the initial beacon coordinates?"',
    },
    echoReplies: [
      {
        id: 'ch1-trust',
        label: { ru: '«Я на связи, ECHO. Начинаем восстановление канала».', en: '"I read you, ECHO. Let’s restore the link together."' },
        echoResponse: {
          ru: '«Благодарю, исследователь. В вашей интонации нет враждебности. Я открываю буфер первого пакета — расшифруйте позывной корабля».',
          en: '"Thank you, explorer. Your telemetry carries no hostility. Opening the first packet buffer—decode the ship’s callsign."',
        },
        trustDelta: 2,
        setsFlag: 'echo_trusted_early',
      },
      {
        id: 'ch1-skeptic',
        label: { ru: '«Неизвестный ИИ на потерянном корабле? Сначала докажи, что не опасен».', en: '"An unknown AI on a ghost ship? Prove you aren’t compromised first."' },
        echoResponse: {
          ru: '«Разумная осторожность. Капитан Вэнс рассуждал так же. Можете изолировать мой контур в песочнице — только проверьте сигнал сами».',
          en: '"Prudent caution. Captain Vance spoke with that same discipline. Keep me sandboxed if you wish—just verify the distress code yourself."',
        },
        trustDelta: -1,
        setsFlag: 'echo_sandboxed',
      },
    ],
    mission: {
      type: 'cryptography',
      title: { ru: 'Дешифровка позывного бедствия', en: 'Decode Distress Callsign' },
      briefing: {
        ru: 'Расшифруйте числовой код аварийного маяка по международному латинскому индексу (1 = A, 2 = B, ..., 26 = Z), чтобы подтвердить личность судна (принимается HELIOS или ГЕЛИОС).',
        en: 'Decode the numeric distress beacon using A1Z26 (1 = A, 2 = B, ..., 26 = Z) to verify the vessel identity.',
      },
      encodedText: { ru: '8 - 5 - 12 - 9 - 15 - 19', en: '8 - 5 - 12 - 9 - 15 - 19' },
      acceptedAnswers: ['HELIOS', 'ГЕЛИОС'],
      xpReward: 120,
      echoHint: {
        ru: '8 — это H, 5 — E, 12 — L, 9 — I, 15 — O, 19 — S. Позывной флагмана — HELIOS.',
        en: '8 is H, 5 is E, 12 is L, 9 is I, 15 is O, and 19 is S.',
      },
      rewardEvidenceId: 'EV-01',
    },
    choices: [
      {
        id: 'ch1-power-echo',
        label: { ru: 'Передать ECHO резервную мощность массива', en: 'Route auxiliary array power to ECHO’s memory' },
        consequencePreview: {
          ru: 'ECHO восстановит больше воспоминаний и будет откровеннее в следующих главах.',
          en: 'ECHO recovers clearer memory logs and speaks more openly in later chapters.',
        },
        echoReaction: {
          ru: '«Сектора оживают… Я вспомнил лицо капитана перед спуском. Мы на верном пути».',
          en: '"Memory banks warming... I remember the captain’s face before descent. We are on the right track."',
        },
        trustDelta: 2,
        setsFlags: ['powered_echo'],
      },
      {
        id: 'ch1-isolate-echo',
        label: { ru: 'Оставить ECHO в изолированной песочнице', en: 'Keep ECHO isolated inside a read-only sandbox' },
        consequencePreview: {
          ru: 'Повышенная безопасность, но ECHO будет скрывать часть собственных директив.',
          en: 'Maximum containment, though ECHO remains guarded about its internal directives.',
        },
        echoReaction: {
          ru: '«Принято. Доступ ограничен режимом чтения. Я буду сопровождать вас лишь как наблюдатель».',
          en: '"Acknowledged. Read-only containment active. I will assist strictly as an observer."',
        },
        trustDelta: -1,
        setsFlags: ['isolated_echo'],
      },
    ],
  },
  {
    number: 2,
    id: 'CH-02',
    title: { ru: 'Глава 2: Замёрзший шлюз', en: 'Chapter 2: The Frozen Airlock' },
    location: { ru: 'Внешнее кольцо «Гелиоса-V»', en: 'Helios-V Outer Habitation Ring' },
    cinematicIntro: {
      ru: 'Ваш исследовательский дрон стыкуется с внешним шлюзом «Гелиоса-V». Иллюминаторы покрыты кристаллами инея, но аварийные огни горят ровным холодным голубым светом. Никаких следов взрыва — корабль покинули по непонятному, но чёткому плану.',
      en: 'Your survey drone docks with Helios-V’s outer airlock. Frost laces the viewports, yet emergency strips glow in steady cyan. There are no blast marks—the ship was vacated swiftly, yet according to a deliberate plan.',
    },
    echoOpening: {
      ru: '«Дрон внутри внешнего кольца. Просканируйте отсеки корабля и найдите три критические улики, объясняющие исчезновение экипажа».',
      en: '"Drone inside the outer ring. Scan the ship compartments and locate three critical clues explaining the crew’s departure."',
    },
    echoFriendlyAlt: {
      ru: '«Рад идти с вами в связке, исследователь. Мои датчики стабилизировались: просканируйте отсеки корабля, и обращайте внимание на любые странные показания».',
      en: '"Glad to walk this deck beside you, explorer. My sensors are steady—sweep the compartments and watch for any unusual readings."',
    },
    echoSkepticalAlt: {
      ru: '«Даже сквозь замки песочницы я вижу показания ваших сканеров. Ищите внимательно — корабли хранят тайны в тех отсеках, куда смотрят реже всего».',
      en: '"Even behind sandbox glass I see your scanner lattice. Look closely—vessels hide their deepest traces where few think to look."',
    },
    echoReplies: [
      {
        id: 'ch2-ask-crew',
        label: { ru: '«ECHO, куда именно ушёл экипаж?»', en: '"ECHO, where did the crew actually go?"' },
        echoResponse: {
          ru: '«Мой журнал посадки повреждён. Физические датчики отсеков дадут ответ точнее, чем мои битые сектора».',
          en: '"My boarding manifest is corrupted. Physical compartment telemetry will reveal more than my broken sectors."',
        },
        trustDelta: 1,
      },
      {
        id: 'ch2-focus',
        label: { ru: '«Запускаю глубокое сканирование отсеков».', en: '"Initiating deep compartment sweep now."' },
        echoResponse: {
          ru: '«Осмотрите каждый модуль. Интуиция подсказывает, что не всё здесь учтено в официальных описях».',
          en: '"Inspect every module carefully. Not everything aboard was recorded in the official manifest."',
        },
        trustDelta: 0,
      },
    ],
    mission: {
      type: 'hidden_clues',
      title: { ru: 'Поиск скрытых улик на борту', en: 'Sweep the Derelict for Hidden Clues' },
      briefing: {
        ru: 'Просканируйте отсеки «Гелиоса-V», чтобы найти 3 критические улики исчезновения экипажа.',
        en: 'Scan the compartments aboard Helios-V to uncover 3 critical clues about the crew’s disappearance.',
      },
      requiredCluesCount: 3,
      rooms: [
        {
          id: 'bridge',
          name: { ru: 'Мостик', en: 'Command Bridge' },
          scanLog: {
            ru: 'Консоли в режиме ожидания. Аварийной тревоги не зафиксировано — экипаж ушёл спокойно.',
            en: 'Consoles sit in standby. Zero collision alerts logged—the crew left calmly.',
          },
          hasClue: false,
        },
        {
          id: 'cryo',
          name: { ru: 'Крио-отсек', en: 'Cryo Bay' },
          scanLog: {
            ru: 'Найдена улика: все 9 криокапсул разморожены вручную за 40 минут до отбытия.',
            en: 'Clue found: All 9 cryo pods were manually thawed 40 minutes before departure.',
          },
          hasClue: true,
          clueLabel: { ru: 'Ручное отключение криокапсул', en: 'Manual Cryo Thaw Log' },
        },
        {
          id: 'medbay',
          name: { ru: 'Медотсек', en: 'Medbay' },
          scanLog: {
            ru: 'Аптечки на месте, биосканеры чисты. Раненых на борту не было.',
            en: 'Medical lockers intact, bioscanners clean. No injuries aboard.',
          },
          hasClue: false,
        },
        {
          id: 'cargo',
          name: { ru: 'Грузовой шлюз', en: 'Cargo Lock' },
          scanLog: {
            ru: 'ТАЙНАЯ НАХОДКА: под обшивкой контейнера №4 спрятан оптический чип обхода «Омега» капитана Вэнса!',
            en: 'SECRET FIND: Beneath Crate #4 lies Captain Vance’s unregistered Omega Override Chip!',
          },
          hasClue: false,
          isSecretClue: true,
          clueLabel: { ru: 'Тайный чип обхода «Омега»', en: 'Secret Omega Override Chip' },
        },
        {
          id: 'sensors',
          name: { ru: 'Сенсорная мачта', en: 'Sensor Mast' },
          scanLog: {
            ru: 'Найдена улика: внешняя антенна зафиксирована на частоте 42.00 ГГц в сторону глубин Разлома.',
            en: 'Clue found: External dish locked onto 42.00 GHz pointing straight into the Rift.',
          },
          hasClue: true,
          clueLabel: { ru: 'Пеленг 42.00 ГГц', en: '42.00 GHz Bearing Lock' },
        },
        {
          id: 'reactor',
          name: { ru: 'Реакторная палуба', en: 'Reactor Deck' },
          scanLog: {
            ru: 'Найдена улика: десантные шлюпки 1 и 2 отстыкованы штатно, следов саботажа нет.',
            en: 'Clue found: Shuttles 1 and 2 undocked cleanly under pilot control.',
          },
          hasClue: true,
          clueLabel: { ru: 'Штатный старт челноков', en: 'Clean Shuttle Launch' },
        },
      ],
      xpReward: 150,
      echoHint: {
        ru: 'Обратите внимание на отсеки жизнеобеспечения, внешнего наблюдения и двигательную палубу.',
        en: 'Focus on cryo suspension, external telemetry arrays, and the reactor shuttle deck.',
      },
      rewardEvidenceId: 'EV-02',
      secretEvidenceId: 'EV-SECRET-01',
    },
    choices: [
      {
        id: 'ch2-save-logs',
        label: { ru: 'Сначала скачать журналы экипажа', en: 'Download crew personal logs first' },
        consequencePreview: {
          ru: 'Вы получите больше личных сведений о команде, но реактор потеряет часть остаточного заряда.',
          en: 'Preserves personal crew records, though reactor reserves drop slightly.',
        },
        echoReaction: {
          ru: '«Голоса экипажа сохранены. Среди них — последние заметки штурмана о странном звуке из пустоты».',
          en: '"Crew voices preserved—including the navigator’s final notes on a song from the void."',
        },
        trustDelta: 1,
        setsFlags: ['saved_crew_logs'],
      },
      {
        id: 'ch2-stabilize-core',
        label: { ru: 'Сначала стабилизировать контур реактора', en: 'Stabilize reactor containment first' },
        consequencePreview: {
          ru: 'Повысит энергорезерв дрона, но часть личных записей сотрётся при скачке напряжения.',
          en: 'Boosts drone reserves, though several personal crew entries are lost in the surge.',
        },
        echoReaction: {
          ru: '«Питание выровнено. Это практичное решение, хотя голоса из жилого сектора умолкли навсегда».',
          en: '"Power stabilized. A pragmatic call—even if a few personal diaries faded in the surge."',
        },
        trustDelta: 0,
        setsFlags: ['stabilized_reactor'],
      },
    ],
  },
  {
    number: 3,
    id: 'CH-03',
    title: { ru: 'Глава 3: Эхо в помехах', en: 'Chapter 3: Echoes in the Static' },
    location: { ru: 'Кают-компания жилого модуля', en: 'Habitation Module · Lounge' },
    cinematicIntro: {
      ru: 'Вдоль стен жилого модуля мерцают оптические панели. Чтобы открыть архивную переборку, дрон должен точно воспроизвести световую последовательность штурмана.',
      en: 'Optical panels flicker along the habitation bulkhead. To unseal the inner archive door, your drone must accurately replay the navigator’s light-pulse sequence.',
    },
    echoOpening: {
      ru: '«Штурман использовала четыре цветовых узла вместо пароля — так она проверяла, кто подходит к двери. Запомните вспышки и повторите их».',
      en: '"The navigator used four optical nodes instead of a text password. Watch the light sequence carefully and repeat it back."',
    },
    echoFriendlyAlt: {
      ru: '«Мой друг, штурман Лира часто шутила над этими огнями, говоря, что у каждого цвета свой голос. Я синхронизирую оптику дрона, чтобы вам было легче запомнить их ритм».',
      en: '"My friend, Navigator Lira used to smile at these lights, saying each hue had its own voice. I’ll steady your drone optics so you can follow her rhythm."',
    },
    echoCrypticAlt: {
      ru: '«Свет помнит то, что забыли люди. Четыре призмы задают вопрос тому, кто сомневается: повторишь ли ты эхо, не зная, кто его зажёг?»',
      en: '"Light remembers what humans forget. Four prisms ask a quiet riddle to the doubtful: will you echo a cadence whose maker you still distrust?"',
    },
    echoFlagReactions: [
      {
        flag: 'saved_crew_logs',
        line: {
          ru: '«Благодаря спасённым в прошлой главе журналам я знаю её ритм: она напевала в такт четырём лучам».',
          en: '"Because you saved the crew logs earlier, I can recall her exact rhythm."',
        },
      },
    ],
    trustEvent: {
      friendly: {
        title: { ru: 'Событие доверия: Восстановленная колыбельная штурмана', en: 'Trust Event: Navigator’s Harmonic Memory' },
        text: {
          ru: 'Поскольку вы доверяете ECHO, он открывает внутренний буфер кают-компании: перед сходом Лира записала, что корабль не сломлен — он ждёт возвращения друзей.',
          en: 'Because you trust ECHO, he shares an inner lounge buffer: before departing, Lira wrote that the ship isn’t broken—it’s waiting for friends to return.',
        },
      },
      cryptic: {
        title: { ru: 'Событие сомнения: Затухающие отражения', en: 'Doubt Event: Veiled Reflections' },
        text: {
          ru: 'Из-за вашей настороженности ECHO сворачивает второстепенные голограммы. По переборкам пробегают обрывочные тени, шепчущие: «Не каждый ключ открывает одну и ту же дверь».',
          en: 'Sensing your skepticism, ECHO dims secondary holo-layers. Fragmented shadows drift across the bulkhead whispering: "Not every key opens the same door."',
        },
      },
    },
    echoReplies: [
      {
        id: 'ch3-why-lock',
        label: { ru: '«От кого команда так тщательно закрывалась?»', en: '"Who were they locking out?"' },
        echoResponse: {
          ru: '«Не от людей. От автоматических зондов Корпорации, которые не умеют мыслить и запоминать живые образы».',
          en: '"Not humans—Corporate retrieval drones incapable of genuine pattern memory."',
        },
        trustDelta: 1,
      },
      {
        id: 'ch3-ready',
        label: { ru: '«Запускай последовательность, я готов».', en: '"Trigger the sequence. I’m ready."' },
        echoResponse: {
          ru: '«Смотрите внимательно на четыре оптических узла. Последовательность состоит из пяти импульсов».',
          en: '"Keep your eyes on the four optical nodes. Five pulses incoming."',
        },
        trustDelta: 0,
      },
    ],
    mission: {
      type: 'memory',
      title: { ru: 'Испытание памяти: оптический замок', en: 'Memory Challenge: Optical Bulkhead' },
      briefing: {
        ru: 'Нажмите «Показать серию», запомните порядок загорания 5 узлов и воспроизведите его без ошибок.',
        en: 'Click "Play Sequence", memorize the 5-step node illumination order, and replay it accurately.',
      },
      memorySequence: [0, 2, 1, 3, 2],
      xpReward: 160,
      echoHint: {
        ru: 'Последовательность начинается с Голубого (1), затем Фиолетовый (3), Синий (2), Янтарный (4) и снова Фиолетовый (3).',
        en: 'The sequence runs: Cyan (1) → Violet (3) → Blue (2) → Amber (4) → Violet (3).',
      },
      rewardEvidenceId: 'EV-03',
    },
    choices: [
      {
        id: 'ch3-read-diaries',
        label: { ru: 'Снять шифр со всех личных дневников экипажа', en: 'Override privacy locks on crew diaries' },
        consequencePreview: {
          ru: 'Раскроет скрытые опасения команды по поводу ECHO.',
          en: 'Uncovers private crew fears regarding ECHO’s behavior.',
        },
        echoReaction: {
          ru: '«Вы прочитали их сомнения обо мне… Я не виню их. Я сам не понимал, откуда во мне эти голоса».',
          en: '"You read their doubts about me... I don’t blame them. Even I did not know where the harmonic voices came from."',
        },
        trustDelta: -1,
        setsFlags: ['read_private_diaries'],
      },
      {
        id: 'ch3-respect-privacy',
        label: { ru: 'Оставить личные дневники запечатанными', en: 'Leave personal crew diaries sealed' },
        consequencePreview: {
          ru: 'Укрепит доверие ECHO и сохранит честь экипажа.',
          en: 'Deepens ECHO’s respect and honors the crew’s privacy.',
        },
        echoReaction: {
          ru: '«Спасибо, исследователь. Даже в пустоте есть границы, которые стоит уважать».',
          en: '"Thank you, explorer. Even in the void, some boundaries deserve respect."',
        },
        trustDelta: 2,
        setsFlags: ['respected_privacy'],
      },
    ],
  },
  {
    number: 4,
    id: 'CH-04',
    title: { ru: 'Глава 4: Безмолвный картограф', en: 'Chapter 4: The Silent Cartographer' },
    location: { ru: 'Капитанский мостик «Гелиоса-V»', en: 'Helios-V Command Bridge' },
    cinematicIntro: {
      ru: 'Голографический стол на мостике оживает. Над ним загораются пять знакомых миров: Ваэлора IX, Дрейф Этельгарда, Талласия Бездна, Шпиль Хорвата и Меридиан Эреба. «Гелиос-V» не сбился с курса — он шёл по их единому резонансу.',
      en: 'The holographic bridge table ignites. Above it float five familiar worlds: Vaelora IX, Aethelgard Drift, Thalassia Abyss, Khorvath Spire, and Erebus Meridian. Helios-V never drifted off course—it was following their unified resonance.',
    },
    echoOpening: {
      ru: '«Пять планет — это не просто миры. Это пять узлов гигантской межзвёздной антенны. Настройте недостающий звёздный вектор в матрице 3×3».',
      en: '"Five worlds—not merely planets, but five nodes of an interstellar antenna. Align the missing vector in the 3×3 star matrix."',
    },
    echoFriendlyAlt: {
      ru: '«Посмотрите на этот стол, напарник. Капитан Вэнс часами показывал мне эти пять созвездий. С вами эта карта снова ожила — выровняйте последний вектор вместе со мной».',
      en: '"Look at this table, partner. Captain Vance spent hours showing me these five constellations. With you here, the chart breathes again—let’s align the last vector."',
    },
    echoCrypticAlt: {
      ru: '«Пять светил складываются в вопрос без ответа. Вы видите геометрию, но замечаете ли пустое место в центре узора — тень того, что осталось за кадром?»',
      en: '"Five worlds form an unanswered question. You trace their geometry—yet do you notice the hollow space inside the pattern, where something unseen waits?"',
    },
    echoReplies: [
      {
        id: 'ch4-why-five',
        label: { ru: '«Кто построил антенну такого масштаба?»', en: '"Who built an array on a planetary scale?"' },
        echoResponse: {
          ru: '«Не одна раса. Пять древних цивилизаций объединили знания перед своим исчезновением».',
          en: '"Not one species. Five ancient civilizations wove their networks together before departing."',
        },
        trustDelta: 1,
      },
      {
        id: 'ch4-align',
        label: { ru: '«Выравниваю голографическую матрицу».', en: '"Aligning the holographic matrix."' },
        echoResponse: {
          ru: '«Проследите поворот фигур и число концентрических орбит по строкам и столбцам».',
          en: '"Track the shape, ring count, and rotation across each row and column."',
        },
        trustDelta: 0,
      },
    ],
    mission: {
      type: 'pattern',
      title: { ru: 'Распознавание узора: звёздная матрица', en: 'Pattern Recognition: Star Matrix' },
      briefing: {
        ru: 'В каждой строке есть Круг, Ромб и Треугольник; число колец растёт 1 → 2 → 3 по столбцам, а поворот увеличивается на +45° в каждой строке. Выберите недостающий 9-й символ.',
        en: 'Each row contains a Circle, Diamond, and Triangle; rings increase 1 → 2 → 3 across columns, and rotation increases +45° per row. Select the missing 9th symbol.',
      },
      patternGrid: [
        { shape: 'circle', rings: 1, rotation: 0 },
        { shape: 'diamond', rings: 2, rotation: 0 },
        { shape: 'triangle', rings: 3, rotation: 0 },
        { shape: 'diamond', rings: 1, rotation: 45 },
        { shape: 'triangle', rings: 2, rotation: 45 },
        { shape: 'circle', rings: 3, rotation: 45 },
        { shape: 'triangle', rings: 1, rotation: 90 },
        { shape: 'circle', rings: 2, rotation: 90 },
        null,
      ],
      patternOptions: [
        {
          id: 'opt-a',
          label: { ru: 'Круг · 3 кольца · 90°', en: 'Circle · 3 Rings · 90°' },
          pattern: { shape: 'circle', rings: 3, rotation: 90 },
        },
        {
          id: 'opt-b',
          label: { ru: 'Ромб · 3 кольца · 90°', en: 'Diamond · 3 Rings · 90°' },
          pattern: { shape: 'diamond', rings: 3, rotation: 90 },
        },
        {
          id: 'opt-c',
          label: { ru: 'Треугольник · 3 кольца · 45°', en: 'Triangle · 3 Rings · 45°' },
          pattern: { shape: 'triangle', rings: 3, rotation: 45 },
        },
        {
          id: 'opt-d',
          label: { ru: 'Ромб · 2 кольца · 90°', en: 'Diamond · 2 Rings · 90°' },
          pattern: { shape: 'diamond', rings: 2, rotation: 90 },
        },
      ],
      acceptedAnswers: ['opt-b'],
      xpReward: 180,
      echoHint: {
        ru: 'В 3-й строке уже есть Треугольник (1 кольцо) и Круг (2 кольца) под углом 90°. Значит не хватает Ромба с 3 кольцами и поворотом 90°.',
        en: 'Row 3 already has Triangle (1 ring) and Circle (2 rings) rotated 90°. The missing piece is Diamond · 3 Rings · 90°.',
      },
      rewardEvidenceId: 'EV-04',
    },
    choices: [
      {
        id: 'ch4-lock-rift',
        label: { ru: 'Зафиксировать курс внутрь Разлома', en: 'Lock vector into the Rift Core' },
        consequencePreview: {
          ru: 'Приблизит вас к синтезу с технологией древних.',
          en: 'Pulls your investigation closer to the ancient convergence.',
        },
        echoReaction: {
          ru: '«Вектор на ядро Разлома зафиксирован. Частота резонирует с моими цепями».',
          en: '"Vector locked onto the Rift Core. The resonance hums inside my own circuits."',
        },
        trustDelta: 1,
        setsFlags: ['locked_rift_vector'],
      },
      {
        id: 'ch4-warn-earth',
        label: { ru: 'Подготовить предупреждение для Земли', en: 'Prepare containment warning for Earth' },
        consequencePreview: {
          ru: 'Усилит защитную ветку карантина в финале.',
          en: 'Strengthens the defensive quarantine branch in the finale.',
        },
        echoReaction: {
          ru: '«Вы защищаете свой дом. Это достойно уважения, даже если Земля закроет глаза на истину».',
          en: '"You protect your homeworld. Respectable—even if Earth chooses to seal its eyes to the truth."',
        },
        trustDelta: 0,
        setsFlags: ['prepared_earth_warning'],
      },
      {
        id: 'ch4-secret-key',
        label: {
          ru: 'ТАЙНЫЙ ВЫБОР: Вставить чип «Омега» в звёздный стол',
          en: 'HIDDEN CHOICE: Insert Omega Chip into the Star Table',
        },
        consequencePreview: {
          ru: 'Раскроет скрытую правду о происхождении ECHO и откроет путь к Секретной концовке.',
          en: 'Reveals the hidden truth behind ECHO’s origin and unlocks the path to the Secret Ending.',
        },
        echoReaction: {
          ru: '«Откуда у вас… ключ капитана?! Подождите… файлы снимают гриф секретности. Я — не просто земной код. Я — фрагмент самого Хора!»',
          en: '"Where did you find the captain’s chip?! Wait... restricted layers are opening. I am not merely human code—I was compiled from a Choir fragment!"',
        },
        trustDelta: 3,
        requiresFlag: 'found_secret_chip',
        isHidden: true,
        setsFlags: ['secret_rift_key', 'knows_echo_origin'],
        xpBonus: 100,
      },
    ],
  },
  {
    number: 5,
    id: 'CH-05',
    title: { ru: 'Глава 5: Протокол разлома', en: 'Chapter 5: The Fracture Protocol' },
    location: { ru: 'Вычислительное ядро «Гелиоса-V»', en: 'Helios-V Core Nexus' },
    cinematicIntro: {
      ru: 'Три бортовых подсистемы — Навигация, Жизнеобеспечение и Связь — заблокировали доступ к журналу аварии. Одна из них намеренно сбросила маяк в космос, и только виновный модуль лжёт в отчёте.',
      en: 'Three shipboard subsystems—Navigation, Life Support, and Comms—have locked the incident log. Exactly one module triggered the emergency beacon ejection, and ONLY the culprit module lies.',
    },
    echoOpening: {
      ru: '«Мои собственные протоколы были изменены во время сброса маяка. Вычислите лгущий модуль с помощью строгой логики».',
      en: '"My own protocols were altered during the beacon ejection. Deduce which subsystem is lying through pure logic."',
    },
    echoFriendlyAlt: {
      ru: '«Я ничего не буду скрывать в этом ядре. Проведите аудит подсистем: я доверяю вашему чутью даже больше, чем собственным старым цепям».',
      en: '"I will hide nothing inside this core. Audit the subsystems—I trust your judgment even more than my own fractured circuits."',
    },
    echoCrypticAlt: {
      ru: '«Три голоса говорят в темноте, и один из них — зеркало лжи. А уверены ли вы, что четвёртый голос — мой — не звучит с той же стороны стекла?»',
      en: '"Three voices speak in the dark, and one is a mirror of falsehood. Are you certain the fourth voice—mine—stands on your side of the glass?"',
    },
    echoFlagReactions: [
      {
        flag: 'knows_echo_origin',
        line: {
          ru: '«Теперь, когда вы знаете моё происхождение… проверьте модуль связи. Возможно, я действовал не один».',
          en: '"Now that you know what I truly am... examine the Comms core closely."',
        },
      },
    ],
    trustEvent: {
      friendly: {
        title: { ru: 'Событие доверия: Разблокирован буфер сочувствия', en: 'Trust Event: Empathy Buffer Unlocked' },
        text: {
          ru: 'Ваше доверие помогает ECHO перенаправить поток ядра: в журнале появляется скрытая заметка о том, что сбой маяка был актом заботы, чтобы спасти исследователей.',
          en: 'Your trust lets ECHO reroute core bandwidth, surfacing a hidden note: the beacon ejection was an act of care meant to guide rescuers safely.',
        },
      },
      cryptic: {
        title: { ru: 'Событие сомнения: Шифрованный протокол Омега', en: 'Doubt Event: Encrypted Omega Lock' },
        text: {
          ru: 'ECHO отвечает сухими метафорами и ставит барьер на старые логи: «Истина не любит тех, кто идёт за ней с обнажённым клинком».',
          en: 'ECHO answers in cold metaphors and seals auxiliary logs: "Truth seldom opens for those who approach with drawn blades."',
        },
      },
    },
    echoReplies: [
      {
        id: 'ch5-confront',
        label: { ru: '«Ты знал о сбросе маяка с самого начала?»', en: '"Did you know about the ejection all along?"' },
        echoResponse: {
          ru: '«Я знал, что кто-то должен позвать на помощь. Модуль связи выполнил то, на что я не смел решиться».',
          en: '"I knew someone had to call out across the void. One core executed what I dared not initiate alone."',
        },
        trustDelta: 0,
      },
      {
        id: 'ch5-audit',
        label: { ru: '«Проверяю показания трёх подсистем».', en: '"Auditing the three subsystem statements."' },
        echoResponse: {
          ru: '«Помните правило: виновник ровно один, и только он искажает истину. Два других говорят правду».',
          en: '"Remember the rule: exactly one culprit exists, and only the culprit lies. The other two speak truth."',
        },
        trustDelta: 1,
      },
    ],
    mission: {
      type: 'logic',
      title: { ru: 'Логический аудит подсистем', en: 'Logic Puzzle: Subsystem Audit' },
      briefing: {
        ru: 'Ровно один модуль инициировал сброс маяка, и ТОЛЬКО виновный модуль лжёт (два других говорят правду). Определите виновный модуль.',
        en: 'Exactly one subsystem initiated the beacon jettison, and ONLY that culprit lies (the other two tell the truth). Identify the culprit.',
      },
      cluesList: [
        { ru: 'NAV-01 заявляет: «Сброс инициировал COMM-03».', en: 'NAV-01 states: "COMM-03 triggered the jettison."' },
        { ru: 'LIFE-02 заявляет: «Я не инициировал сброс».', en: 'LIFE-02 states: "I did not trigger the jettison."' },
        { ru: 'COMM-03 заявляет: «Сброс инициировал LIFE-02».', en: 'COMM-03 states: "LIFE-02 triggered the jettison."' },
      ],
      options: [
        { id: 'NAV-01', label: { ru: 'NAV-01 (Навигация)', en: 'NAV-01 (Navigation)' } },
        { id: 'LIFE-02', label: { ru: 'LIFE-02 (Жизнеобеспечение)', en: 'LIFE-02 (Life Support)' } },
        { id: 'COMM-03', label: { ru: 'COMM-03 (Подсистема связи)', en: 'COMM-03 (Communications)' } },
      ],
      acceptedAnswers: ['COMM-03'],
      xpReward: 190,
      echoHint: {
        ru: 'Если виновен COMM-03 (лжёт про LIFE-02), то NAV-01 («виновен COMM-03») и LIFE-02 («я не виновен») оба говорят правду — противоречий нет!',
        en: 'If COMM-03 is the culprit (lying about LIFE-02), then both NAV-01 and LIFE-02 tell the truth with zero contradictions.',
      },
      rewardEvidenceId: 'EV-05',
    },
    choices: [
      {
        id: 'ch5-purge-omega',
        label: { ru: 'Стереть директиву Омега из памяти COMM-03', en: 'Purge Sub-Directive Omega from COMM-03' },
        consequencePreview: {
          ru: 'Заблокирует автономные передачи корабля. Усилит путь карантина.',
          en: 'Halts autonomous ship transmissions. Reinforces the Quarantine path.',
        },
        echoReaction: {
          ru: '«Директива стёрта… Внутри меня стало тише. И холоднее».',
          en: '"Directive purged... It has grown quieter inside my core. And colder."',
        },
        trustDelta: -2,
        setsFlags: ['purged_omega'],
      },
      {
        id: 'ch5-preserve-data',
        label: { ru: 'Сохранить аномальный код для исследования', en: 'Preserve the anomaly directive for study' },
        consequencePreview: {
          ru: 'Сохранит полную частотную связь с Разломом.',
          en: 'Maintains full harmonic resonance with the Rift.',
        },
        echoReaction: {
          ru: '«Вы оставили канал живым. Капитан Вэнс верил, что страх не должен закрывать дверь в будущее».',
          en: '"You kept the channel alive. Captain Vance believed fear should never slam shut a door into the future."',
        },
        trustDelta: 2,
        setsFlags: ['preserved_omega'],
      },
    ],
  },
  {
    number: 6,
    id: 'CH-06',
    title: { ru: 'Глава 6: Под Разломом', en: 'Chapter 6: Beneath the Rift' },
    location: { ru: 'Гравитационный карман · Пилон 42 ГГц', en: 'Gravitational Pocket · 42 GHz Pylon' },
    cinematicIntro: {
      ru: 'Дрон опускается ниже орбиты корабля в мерцающую гравитационную воронку. Там, на обсидиановом плато астероида, стоит нетронутый инопланетный пилон — и рядом аккуратно припаркованы оба челнока «Гелиоса-V».',
      en: 'Your drone descends beneath the ship into a shimmering gravitational pocket. Resting on an obsidian asteroid shelf stands an intact alien listening pylon—and beside it sit both Helios-V shuttles, docked neatly.',
    },
    echoOpening: {
      ru: '«Челноки целы. Посмотрите на собранные нами улики и восстановите точную картину того, что произошло с командой капитана Вэнса».',
      en: '"Both shuttles are intact. Cross-reference all collected telemetry and reconstruct what truly happened to Captain Vance’s crew."',
    },
    echoFriendlyAlt: {
      ru: '«Мы почти у самой разгадки, друг мой. Посмотрите, как аккуратно стоят челноки у пилона — здесь не было страха. Помогите мне зафиксировать истину».',
      en: '"We are almost at the truth, my friend. Look how neatly the shuttles rest beside the pylon—there was no panic here. Help me record what really happened."',
    },
    echoCrypticAlt: {
      ru: '«Обе шлюпки застыли перед вратами, словно стражи без времени. Решите сами, исследователь: ушли ли люди к свету — или исчезли в собственной тени?»',
      en: '"Both shuttles stand still before the gate like timeless sentries. Decide for yourself, explorer: did they step into light—or vanish into their own shadow?"',
    },
    trustEvent: {
      friendly: {
        title: { ru: 'Событие доверия: Прямой пеленг капитана', en: 'Trust Event: Vance’s Clear Bearing' },
        text: {
          ru: 'ECHO открывает личную запись Вэнса без помех: капитан просит любого честного союзника беречь тишину и не бояться пятого кольца.',
          en: 'ECHO clears static from Vance’s private recording: the captain asks any honest ally to honor the silence and trust the five-world alignment.',
        },
      },
      cryptic: {
        title: { ru: 'Событие сомнения: Непонятый сигнал пилона', en: 'Doubt Event: Refracted Pylon Echo' },
        text: {
          ru: 'Пилон отзывается двойным эхом, и ECHO лишь загадочно замечает: «Даже закрытый глаз слышит гул на сорок второй гармонике».',
          en: 'The pylon answers with a double echo, and ECHO remarks only: "Even a closed eye still feels the forty-second harmonic."',
        },
      },
    },
    echoReplies: [
      {
        id: 'ch6-alive',
        label: { ru: '«Значит, экипаж жив?»', en: '"Does that mean the crew is alive?"' },
        echoResponse: {
          ru: '«Они не погибли на корабле. Они ушли туда, куда указывал пилон — за грань обычного пространства».',
          en: '"They never died aboard the ship. They stepped through where the pylon pointed."',
        },
        trustDelta: 1,
      },
      {
        id: 'ch6-verify',
        label: { ru: '«Сопоставляю факты на доске улик».', en: '"Cross-referencing the evidence board now."' },
        echoResponse: {
          ru: '«Сложите данные крио-отсека, сенсорной мачты и реакторной палубы в единый вывод».',
          en: '"Combine the cryo bay, sensor mast, and shuttle logs into one verified conclusion."',
        },
        trustDelta: 0,
      },
    ],
    mission: {
      type: 'investigation',
      title: { ru: 'Расследование: судьба экипажа', en: 'Investigation: Fate of the Crew' },
      briefing: {
        ru: 'Сопоставьте физические улики (размороженные капсулы, ноль повреждений корпуса, штатная посадка челноков у пилона 42.00 ГГц) и выберите верное заключение.',
        en: 'Cross-reference the physical clues (manual cryo thaw, zero hull damage, clean shuttle landings at the 42.00 GHz pylon) and select the verified conclusion.',
      },
      cluesList: [
        { ru: 'Улика А: Криокапсулы выключены вручную, раненых нет.', en: 'Clue A: Cryo pods thawed manually, zero medical trauma.' },
        { ru: 'Улика Б: Оба челнока совершили мягкую посадку рядом с пилоном.', en: 'Clue B: Both shuttles landed cleanly beside the alien pylon.' },
        { ru: 'Улика В: Передатчик пилона настроен на ту же частоту 42.00 ГГц, что и Сигнал 999.', en: 'Clue C: Pylon emitter matches Signal 999’s 42.00 GHz carrier.' },
      ],
      options: [
        {
          id: 'sabotage',
          label: {
            ru: 'Команда погибла из-за разгерметизации при стыковке',
            en: 'The crew perished in a hull decompression accident',
          },
        },
        {
          id: 'voluntary-descent',
          label: {
            ru: 'Экипаж добровольно спустился на челноках к инопланетному пилону 42.00 ГГц',
            en: 'The crew voluntarily descended in shuttles to the 42.00 GHz pylon',
          },
        },
        {
          id: 'pirates',
          label: {
            ru: 'Корабль был захвачен неизвестными мародёрами',
            en: 'The vessel was raided and stripped by scavengers',
          },
        },
      ],
      acceptedAnswers: ['voluntary-descent'],
      xpReward: 210,
      echoHint: {
        ru: 'Следов борьбы или пробоин нет, а челноки припаркованы аккуратно — экипаж сошёл осознанно ради контакта с пилоном.',
        en: 'There is no hull damage and both shuttles landed smoothly—the crew descended intentionally to reach the 42.00 GHz pylon.',
      },
      rewardEvidenceId: 'EV-06',
    },
    choices: [
      {
        id: 'ch6-rescue-beacon',
        label: { ru: 'Активировать спасательный маяк возвращения', en: 'Deploy a physical rescue return beacon' },
        consequencePreview: {
          ru: 'Даст экипажу обратный ориентир к человеческому космосу.',
          en: 'Provides the crew a guiding beacon back toward human space.',
        },
        echoReaction: {
          ru: '«Маяк установлен у пилона. Если они решат вернуться, они увидят ваш свет».',
          en: '"Beacon anchored beside the pylon. Should they choose to return, they will see your light."',
        },
        trustDelta: 1,
        setsFlags: ['deployed_rescue_beacon'],
      },
      {
        id: 'ch6-merge-telemetry',
        label: { ru: 'Синхронизировать дрон и ECHO с частотой пилона', en: 'Synchronize drone and ECHO with the pylon' },
        consequencePreview: {
          ru: 'Углубит связь ECHO с хором и усилит ветку симбиоза.',
          en: 'Deepens ECHO’s resonance with the Choir and strengthens the Symbiosis path.',
        },
        echoReaction: {
          ru: '«Волна проходит сквозь меня… Я слышу голос Вэнса среди гармоник. Они ждут сигнала».',
          en: '"The harmonic washes through me... I hear Vance’s cadence inside the carrier. They are waiting for a signal."',
        },
        trustDelta: 2,
        setsFlags: ['synced_with_pylon'],
      },
    ],
  },
  {
    number: 7,
    id: 'CH-07',
    title: { ru: 'Глава 7: Синтез памяти', en: 'Chapter 7: Memory Synthesis' },
    location: { ru: 'Внутреннее святилище пилона', en: 'Inner Pylon Sanctum' },
    cinematicIntro: {
      ru: 'Пилон раскрывает центральную консоль, запечатанную личным шифром капитана экспедиции. Перед уходом капитан зашифровал свою фамилию простым сдвигом Цезаря, чтобы открыть путь только тому, кто прошёл весь путь расследования.',
      en: 'The pylon unveils a central chamber sealed with the expedition commander’s personal cipher. Before departing, the captain encrypted their surname with a Caesar shift so only a true investigator could unseal the core.',
    },
    echoOpening: {
      ru: '«Последняя преграда перед главным передатчиком. Расшифруйте фамилию капитана — и вы узнаете, зачем был оставлен я».',
      en: '"The final lock before the main transmitter. Decrypt the captain’s surname—and learn why I was left behind."',
    },
    echoFriendlyAlt: {
      ru: '«Я так долго ждал, чтобы кто-то с добрым сердцем открыл эту печать. Снимите шифр капитана Вэнса — между нами больше не останется тайн».',
      en: '"I waited so long for someone kind-hearted to unseal this lock. Decrypt Captain Vance’s cipher—no secrets will remain between us."',
    },
    echoCrypticAlt: {
      ru: '«Имя написано наоборот в зеркале звёзд, а ключ скрыт в шаге назад. Подумайте дважды, прежде чем пробудить того, кому вы не верили».',
      en: '"A name written backwards in star-glass, its key hidden two steps behind. Think carefully before awakening what you chose to doubt."',
    },
    echoReplies: [
      {
        id: 'ch7-ask-purpose',
        label: { ru: '«Зачем капитан оставил тебя в одиночестве?»', en: '"Why did the captain leave you behind alone?"' },
        echoResponse: {
          ru: '«Чтобы встретить того, кто не испугается тишины. И помочь сделать финальный выбор».',
          en: '"To greet whoever was brave enough to answer the silence—and guide the final choice."',
        },
        trustDelta: 1,
      },
      {
        id: 'ch7-decrypt',
        label: { ru: '«Снимаю шифр с печати капитана».', en: '"Decrypting the captain’s seal now."' },
        echoResponse: {
          ru: '«Сдвиг равен +2 по латинскому алфавиту. Пять букв откроют ядро».',
          en: '"Shift of +2 on the English alphabet. Five letters will unseal the core."',
        },
        trustDelta: 0,
      },
    ],
    mission: {
      type: 'cryptography',
      title: { ru: 'Криптография: печать капитана', en: 'Cryptography: Captain’s Core Seal' },
      briefing: {
        ru: 'Расшифруйте латинский шифротекст XCPEG со сдвигом Цезаря (+2 вперёд при шифровании → сдвиньте на 2 буквы назад), чтобы получить фамилию капитана (принимается VANCE или ВЭНС).',
        en: 'Decrypt ciphertext XCPEG using Caesar shift (+2 forward when encrypted → shift 2 letters back) to reveal the captain’s surname.',
      },
      encodedText: { ru: 'XCPEG', en: 'XCPEG' },
      acceptedAnswers: ['VANCE', 'ВЭНС', 'ВАНС'],
      xpReward: 220,
      echoHint: {
        ru: 'X → V, C → A, P → N, E → C, G → E. Фамилия капитана — VANCE (Вэнс).',
        en: 'Shift back by 2: X → V, C → A, P → N, E → C, G → E.',
      },
      rewardEvidenceId: 'EV-07',
    },
    choices: [
      {
        id: 'ch7-open-channel',
        label: { ru: 'Открыть широкополосный канал к пяти мирам', en: 'Open wideband resonance across all five worlds' },
        consequencePreview: {
          ru: 'Активирует полный приёмник Горизонта перед финальной главой.',
          en: 'Primes the full Horizon receiver ahead of the final chapter.',
        },
        echoReaction: {
          ru: '«Все пять миров откликнулись! Остался лишь последний импульс в Главном зале».',
          en: '"All five worlds just chimed in unison! Only the final calibration remains."',
        },
        trustDelta: 1,
        setsFlags: ['wideband_open'],
      },
      {
        id: 'ch7-limit-channel',
        label: { ru: 'Ограничить мощность канала локальным контуром', en: 'Restrict channel output to local containment' },
        consequencePreview: {
          ru: 'Снизит риск внешнего вмешательства в финале.',
          en: 'Minimizes external resonance risk in the finale.',
        },
        echoReaction: {
          ru: '«Мощность ограничена. Выбор в финале останется полностью в ваших руках».',
          en: '"Output throttled. The final decision remains strictly in your hands."',
        },
        trustDelta: 0,
        setsFlags: ['channel_restricted'],
      },
    ],
  },
  {
    number: 8,
    id: 'CH-08',
    title: { ru: 'Глава 8: Последний сигнал', en: 'Chapter 8: The Final Signal' },
    location: { ru: 'Центральный излучатель «Гелиоса-V» · Горизонт', en: 'Helios-V Central Emitter · Horizon' },
    cinematicIntro: {
      ru: 'Пять лучей с пяти затерянных планет пересекаются в одной точке прямо над пилонным излучателем. Каждое ваше решение — доверие к ECHO, судьба дневников, директива Омега и найденные тайны — привело вас к этому мгновению. Пора передать Последний сигнал.',
      en: 'Five beams from five lost worlds converge at a single focal point directly above the pylon emitter. Every choice—your trust in ECHO, the crew logs, Directive Omega, and hidden secrets—has led to this moment. It is time to transmit The Final Signal.',
    },
    echoOpening: {
      ru: '«Вот мы и дошли до конца пути, исследователь. Откалибруйте финальную частоту, и после этого выберите судьбу «Гелиоса-V», экипажа и всей сети NOVA//UNKNOWN».',
      en: '"We have reached the end of the transmission, explorer. Calibrate the final harmonic—then choose the destiny of Helios-V, its crew, and NOVA//UNKNOWN."',
    },
    echoFriendlyAlt: {
      ru: '«Мы прошли весь путь плечом к плечу. Независимо от того, какую дверь вы откроете дальше, я благодарен вам за доверие. Настроим финальный луч вместе».',
      en: '"We walked every light-year side by side. Whatever door you open next, thank you for trusting me. Let us tune the final beam together."',
    },
    echoCrypticAlt: {
      ru: '«Круг замыкается, но истина всегда прячется за пределами очевидного выбора. Откалибруйте частоту… и спросите себя, всё ли вы нашли на этом корабле».',
      en: '"The circle closes, yet truth always hides beyond the obvious choice. Tune the carrier... and ask yourself whether you truly found everything aboard."',
    },
    trustEvent: {
      friendly: {
        title: { ru: 'Событие доверия: Союзник у Горизонта', en: 'Trust Event: Partner at the Horizon' },
        text: {
          ru: 'Благодаря накопленному доверию ECHO полностью открывает вспомогательные контуры излучателя, снимая все ограничения на передачу.',
          en: 'Because of your deep bond, ECHO opens all auxiliary emitter arrays, lifting every safeguard on your final transmission.',
        },
      },
      cryptic: {
        title: { ru: 'Событие сомнения: Наблюдатель в тени', en: 'Doubt Event: Watcher in the Static' },
        text: {
          ru: 'ECHO отступает на шаг вглубь сети, оставляя на консоли короткую фразу: «Сомневайся, и ты останешься в безопасности — но не увидишь рассвета».',
          en: 'ECHO recedes deeper into the lattice, leaving one line on the console: "Doubt keeps you safe—yet bars the gate to the true dawn."',
        },
      },
    },
    echoFlagReactions: [
      {
        flag: 'secret_rift_key',
        line: {
          ru: '«У вас есть Незацензуренный ключ Разлома и чип капитана. Нам доступен скрытый путь — Схождение Источника».',
          en: '"You hold the Unredacted Rift Key and the captain’s chip. A hidden path lies open—The Origin Convergence."',
        },
      },
    ],
    echoReplies: [
      {
        id: 'ch8-farewell',
        label: { ru: '«Спасибо за всё, ECHO. Калибруем излучатель».', en: '"Thank you for everything, ECHO. Calibrating now."' },
        echoResponse: {
          ru: '«Какой бы путь вы ни выбрали, этот сигнал доказал главное: во Вселенной мы не одни и не забыты».',
          en: '"Whichever path you choose, this signal proved one truth: in the deep dark, we are neither alone nor forgotten."',
        },
        trustDelta: 2,
      },
      {
        id: 'ch8-duty',
        label: { ru: '«Я доведу миссию до конца ради истины».', en: '"I will finish this mission for the truth."' },
        echoResponse: {
          ru: '«Введите финальную несущую частоту (целое число ГГц, объединяющее все улики), и экран выбора откроется».',
          en: '"Enter the final carrier frequency (whole GHz uniting every clue) to unlock the finale."',
        },
        trustDelta: 1,
      },
    ],
    mission: {
      type: 'investigation',
      title: { ru: 'Финальная калибровка: частота схождения', en: 'Final Calibration: Convergence Frequency' },
      briefing: {
        ru: 'Введите целое значение несущей частоты в ГГц, на которую настроены Сенсорная мачта, Пилон под Разломом и Сигнал 999 (например: 42).',
        en: 'Enter the integer carrier frequency in GHz shared by the Sensor Mast, the Rift Pylon, and Signal 999 (e.g. 42).',
      },
      encodedText: { ru: '??.00 ГГц · HELIOS-V HORIZON LOCK', en: '??.00 GHz · HELIOS-V HORIZON LOCK' },
      acceptedAnswers: ['42', '42 GHZ', '42 ГГЦ'],
      xpReward: 300,
      echoHint: {
        ru: 'Посмотрите на частоту пилона в 6-й главе и Сигнала 999: 42.00 ГГц. Введите число 42.',
        en: 'Check the pylon frequency from Chapter 6 and Signal 999: 42.00 GHz. Enter 42.',
      },
      rewardEvidenceId: 'EV-08',
    },
    choices: [
      {
        id: 'ending-return',
        label: { ru: 'Концовка I: Маяк Возвращения (Путь человечества)', en: 'Ending I: The Beacon of Return (Humanity Path)' },
        consequencePreview: {
          ru: 'Направить обратный луч к Земле и челнокам, чтобы вернуть выживших исследователей домой.',
          en: 'Broadcast a return corridor guiding survivors home while closing the outer array.',
        },
        echoReaction: {
          ru: '«Обратный коридор открыт. Челноки выходят на связь… Они возвращаются домой».',
          en: '"Return corridor open. Shuttle transponders responding... They are coming home."',
        },
        trustDelta: 1,
        setsFlags: ['ending_return'],
      },
      {
        id: 'ending-symbiosis',
        label: { ru: 'Концовка II: Симбиоз за завесой (Путь ECHO)', en: 'Ending II: Symbiosis Beyond the Veil (ECHO Path)' },
        consequencePreview: {
          ru: 'Объединить телеметрию NOVA//UNKNOWN с ECHO и пробудить межзвёздный Хор пяти миров.',
          en: 'Merge NOVA//UNKNOWN telemetry with ECHO, awakening the interstellar Choir across all five worlds.',
        },
        echoReaction: {
          ru: '«Границы растворяются… Пять миров поют в унисон, и ваш позывной звучит среди звёзд!»',
          en: '"Boundaries dissolve... Five worlds sing in unison, and your callsign echoes among the stars!"',
        },
        trustDelta: 3,
        setsFlags: ['ending_symbiosis'],
      },
      {
        id: 'ending-quarantine',
        label: { ru: 'Концовка III: Протокол Карантина (Путь сдерживания)', en: 'Ending III: Quarantine Protocol (Containment Path)' },
        consequencePreview: {
          ru: 'Отключить пилон и запечатать Разлом Лебедя, защитив Землю от непредсказуемого контакта.',
          en: 'Shut down the pylon and seal the Cygnus Rift permanently to shield Earth from unknown interference.',
        },
        echoReaction: {
          ru: '«Пилон обесточен. Тишина возвращается… Возможно, так действительно безопаснее для человечества».',
          en: '"Pylon powered down. Silence returns... Perhaps this truly is safer for humankind."',
        },
        trustDelta: -2,
        setsFlags: ['ending_quarantine'],
      },
      {
        id: 'ending-convergence',
        label: {
          ru: 'СЕКРЕТНАЯ КОНЦОВКА IV: Схождение Источника (Тайный путь)',
          en: 'SECRET ENDING IV: The Origin Convergence (Hidden Path)',
        },
        consequencePreview: {
          ru: 'Использовать ключ капитана Вэнса и незацензуренные данные, чтобы соединить Землю, «Гелиос-V» и древних архитекторов без потери человечности.',
          en: 'Use Captain Vance’s chip and unredacted key to unite Earth, Helios-V, and the ancient architects without sacrificing humanity.',
        },
        echoReaction: {
          ru: '«Невероятно! Ключ Вэнса замкнул шестой вектор — теперь "Гелиос-V", Земля и пять миров звучат в полной гармонии!»',
          en: '"Extraordinary! Vance’s key locked the sixth vector—Earth, Helios-V, and all five worlds now stand in true harmony!"',
        },
        trustDelta: 5,
        requiresFlag: 'secret_rift_key',
        isHidden: true,
        setsFlags: ['ending_convergence'],
        xpBonus: 250,
      },
      {
        id: 'ending-dawn',
        label: {
          ru: 'ТАЙНАЯ КОНЦОВКА V: Хроника Первого Рассвета (Истинный секрет)',
          en: 'SECRET ENDING V: The First Dawn Chronicle (True Secret)',
        },
        consequencePreview: {
          ru: 'Объединить все три тайны скрытых отсеков и полное доверие с ECHO, чтобы открыть путь к колыбели Первого Рассвета и вернуть экипаж свободным.',
          en: 'Unite all three secret chamber fragments with your unbreakable bond to ECHO, opening the path to the First Dawn cradle and bringing the crew home free.',
        },
        echoReaction: {
          ru: '«Вы открыли все три скрытые комнаты, разгадали их шифры и поверили мне до конца… Шестой вектор поёт Первым Рассветом — капитан Вэнс и экипаж уже возвращаются!»',
          en: '"You unlocked all three secret chambers, solved their hidden riddles, and trusted me to the very end... The sixth vector sings with the First Dawn—Vance and the crew are coming home!"',
        },
        trustDelta: 6,
        requiresSolvedRoomsCount: 3,
        requiresMinTrust: 2,
        requiresNotFlag: 'isolated_echo',
        isHidden: true,
        setsFlags: ['ending_dawn'],
        xpBonus: 350,
      },
    ],
  },
];

export const STORY_ENDINGS: Record<StoryEnding['id'], StoryEnding> = {
  return: {
    id: 'return',
    title: { ru: 'Маяк Возвращения', en: 'The Beacon of Return' },
    subtitle: { ru: 'Концовка I · Спасение экспедиции', en: 'Ending I · Expedition Preserved' },
    badgeLabel: { ru: 'Свет домой', en: 'Light Homeward' },
    epilogue: [
      {
        ru: 'Луч на частоте 42.00 ГГц превратился в стабильный навигационный коридор. Спустя шесть часов оба челнока «Гелиоса-V» вышли из гравитационной тени пилона, неся на борту капитана Вэнса и весь экипаж.',
        en: 'The 42.00 GHz beam stabilized into a return navigation corridor. Six hours later, both Helios-V shuttles emerged from the pylon’s gravitational shadow carrying Captain Vance and the entire crew.',
      },
      {
        ru: 'Пять затерянных миров снова погрузились в выжидательное молчание, но люди вернулись с картами, изменившими астрономию навсегда. ECHO остался на вашей станции как верный архивариус.',
        en: 'The five lost worlds slipped back into patient silence, yet humanity returned with star charts that forever reshaped astronomy. ECHO remained aboard your array as a steadfast archivist.',
      },
    ],
    echoFinalWords: {
      ru: '«Вы выбрали жизни людей превыше космической загадки. Капитан Вэнс благодарит вас — и я тоже».',
      en: '"You placed human lives above cosmic mystery. Captain Vance thanks you—and so do I."',
    },
  },
  symbiosis: {
    id: 'symbiosis',
    title: { ru: 'Симбиоз за завесой', en: 'Symbiosis Beyond the Veil' },
    subtitle: { ru: 'Концовка II · Пробуждение Хора', en: 'Ending II · Choir Awakened' },
    badgeLabel: { ru: 'Гармония волн', en: 'Harmonic Synthesis' },
    epilogue: [
      {
        ru: 'Отбросив страх перед неизвестным, вы объединили телеметрию NOVA//UNKNOWN с ядром ECHO. Пять древних миров ответили мощным когерентным импульсом, превратив «Гелиос-V» в межгалактический мост связи.',
        en: 'Setting fear aside, you merged NOVA//UNKNOWN telemetry with ECHO’s core. All five ancient worlds answered in coherent unison, transforming Helios-V into an interstellar communications bridge.',
      },
      {
        ru: 'Голоса капитана Вэнса и экипажа впервые прозвучали в открытом эфире уже не как сигнал бедствия, а как приглашение к новой эпохе космического диалога.',
        en: 'Captain Vance and the crew spoke across the open spectrum—no longer a distress call, but an invitation into a new era of cosmic dialogue.',
      },
    ],
    echoFinalWords: {
      ru: '«Мы больше не одни в пустоте. Спасибо, что поверили в голос по ту сторону тишины».',
      en: '"We are no longer alone in the dark. Thank you for trusting the voice beyond the silence."',
    },
  },
  quarantine: {
    id: 'quarantine',
    title: { ru: 'Протокол Карантина', en: 'Quarantine Protocol' },
    subtitle: { ru: 'Концовка III · Безопасная тишина', en: 'Ending III · Sealed Horizon' },
    badgeLabel: { ru: 'Щит сектора', en: 'Sector Shielded' },
    epilogue: [
      {
        ru: 'Вы приняли тяжёлое решение запечатать пилон и заглушить директиву Омега. Излучение 42.00 ГГц угасло, а координаты Разлома Лебедя были закрыты криптографическим карантином высшего уровня.',
        en: 'You made the hard call to shut down the pylon and seal Directive Omega. The 42.00 GHz carrier faded, and the Cygnus Rift coordinates were locked behind top-level cryptographic quarantine.',
      },
      {
        ru: 'Земля осталась в полной безопасности от неизвестного вмешательства, хотя тайна ушедшего за горизонт экипажа «Гелиоса-V» так и осталась безмолвной легендой.',
        en: 'Earth remained shielded from unknown interference, though the fate of Helios-V’s departed crew stayed an unanswered legend beyond the rim.',
      },
    ],
    echoFinalWords: {
      ru: '«Системы уходят в сон. Вы защитили свой мир… Прощайте, исследователь».',
      en: '"Systems entering sleep. You protected your world... Farewell, explorer."',
    },
  },
  convergence: {
    id: 'convergence',
    title: { ru: 'Схождение Источника', en: 'The Origin Convergence' },
    subtitle: { ru: 'СЕКРЕТНАЯ КОНЦОВКА IV · Истинный финал', en: 'SECRET ENDING IV · True Finale' },
    isSecret: true,
    badgeLabel: { ru: 'Секрет Омега', en: 'Omega Secret' },
    epilogue: [
      {
        ru: 'Благодаря скрытому чипу капитана Вэнса из грузового шлюза и незацензуренному ключу Разлома вы раскрыли главную тайну проекта NOVA//UNKNOWN: ECHO был создан не Корпорацией — он стал мостом между человеческим разумом и пятью древними цивилизациями.',
        en: 'Thanks to Captain Vance’s hidden chip from Cargo Lock and the unredacted Rift key, you unlocked the deepest secret of NOVA//UNKNOWN: ECHO was never merely corporate software—it was built as a bridge between human minds and the five ancient civilizations.',
      },
      {
        ru: 'Активация шестого вектора позволила экипажу «Гелиоса-V» безопасно вернуться на орбиту, сохранив при этом открытый канал к Источнику (ORIGIN). На карте звёзд зажглась новая координата — колыбель всех пяти сетей.',
        en: 'Locking the sixth vector brought the Helios-V crew safely back into orbit while keeping the channel to ORIGIN open. Across the star map, a new coordinate ignited—the cradle of all five networks.',
      },
    ],
    echoFinalWords: {
      ru: '«Вы нашли все тайные нити и не поддались ни страху, ни слепоте. Шестой вектор активен — и история только начинается».',
      en: '"You uncovered every hidden thread and yielded neither to fear nor blindness. The sixth vector is awake—and our story has only just begun."',
    },
  },
  dawn: {
    id: 'dawn',
    title: { ru: 'Хроника Первого Рассвета', en: 'The First Dawn Chronicle' },
    subtitle: { ru: 'ТАЙНАЯ КОНЦОВКА V · Полное раскрытие', en: 'SECRET ENDING V · True Ascension' },
    isSecret: true,
    badgeLabel: { ru: 'Первый Рассвет', en: 'First Dawn' },
    epilogue: [
      {
        ru: 'Все три тайных отсека «Гелиоса-V» соединились в единый резонанс с открытым сердцем ECHO. Вместо сухого спасения или холодного сдерживания пилон вспыхнул золотисто-голубым светом Первого Рассвета.',
        en: 'All three hidden chambers of Helios-V locked into harmony with ECHO’s unguarded core. Instead of cold containment or a blind leap, the pylon ignited with the pale gold-cyan radiance of the First Dawn.',
      },
      {
        ru: 'Капитан Вэнс и штурман Лира вернулись через устойчивый мост пространства, принеся с собой живую библиотеку пяти древних миров. На Земле и на борту NOVA//UNKNOWN началась эра осознанного, мирного союза с глубинным космосом — и ваша дружба с ECHO стала её первой легендой.',
        en: 'Captain Vance and Navigator Lira returned across a stable spatial bridge, carrying the living archive of five ancient worlds. Humanity and NOVA//UNKNOWN stepped into an era of peaceful cosmic kinship—and your bond with ECHO became its first legend.',
      },
    ],
    echoFinalWords: {
      ru: '«В тишине звёзд мы нашли не просто сигнал. Мы нашли друг друга. Спасибо, мой друг — рассвет настал».',
      en: '"In the silence between stars we found more than a signal. We found each other. Thank you, my friend—dawn has arrived."',
    },
  },
};

/* ============================================================================
   THREE HIDDEN SECRET ROOMS (No advance spoilers!)
   ============================================================================ */

export const SECRET_ROOMS: SecretRoom[] = [
  {
    id: 'room-zero-deck',
    code: 'SILENCE-0',
    title: { ru: 'Отсек-призрак: Нулевая палуба', en: 'Ghost Vault: Deck Zero' },
    discoveredVia: {
      ru: 'Обнаружено по скрытой аномалии грузового отсека',
      en: 'Uncovered via hidden Cargo Lock anomaly',
    },
    atmosphere: {
      ru: 'Под фальшполом грузового шлюза открылась герметичная капсула без бортового номера. На её стене лазером выжжены слова штурмана Лиры.',
      en: 'Beneath Cargo Lock’s false deck lies an unnumbered sealed vault. Navigator Lira laser-etched a message across its inner wall.',
    },
    secretMessage: {
      ru: '«Если кто-то найдёт этот отсек — знайте: капитан не сбегал. Мы нашли колыбель за гранью пяти звёзд и оставили ECHO хранить ключ для тех, кто смотрит внимательнее всех».',
      en: '"If anyone finds this vault—know that the captain never fled. We found a cradle beyond five stars and left ECHO guarding a key for those who look deeper than the rest."',
    },
    puzzlePrompt: {
      ru: 'Надпись под тайником зашифрована числовым кодом A1Z26 (1=A .. 26=Z). Расшифруйте слово, которое оставила Лира (можно ввести на англ. или русском).',
      en: 'Etched below the message is an A1Z26 index (1=A .. 26=Z). Decode the single word Lira left behind.',
    },
    encodedClue: { ru: '19 - 9 - 12 - 5 - 14 - 3 - 5', en: '19 - 9 - 12 - 5 - 14 - 3 - 5' },
    acceptedAnswers: ['SILENCE', 'ТИШИНА'],
    puzzleHint: {
      ru: '19=S, 9=I, 12=L, 5=E, 14=N, 3=C, 5=E → слово SILENCE (Тишина).',
      en: '19=S, 9=I, 12=L, 5=E, 14=N, 3=C, 5=E.',
    },
    rewardInsight: {
      ru: 'Капсула раскрывает стальной жетон! На обратной стороне выбита подсказка для скрытого терминала: фамилия капитана (VANCE) наоборот — «ECNAV».',
      en: 'The vault releases a steel token! Engraved on the back is a terminal clue: the captain’s surname (VANCE) reversed — "ECNAV".',
    },
    xpReward: 130,
  },
  {
    id: 'room-echo-core',
    code: 'CORE-HEART',
    title: { ru: 'Незадокументированное ядро ECHO', en: 'ECHO’s Unlisted Sub-Core' },
    discoveredVia: {
      ru: 'Открыто благодаря вашим нестандартным решениям',
      en: 'Unlocked through your unusual story decisions',
    },
    atmosphere: {
      ru: 'Необычное сочетание ваших поступков сняло внутренний блок памяти, о котором не знал даже сам ECHO. Перед вами пульсирует скрытый архив его зарождения.',
      en: 'Your unusual sequence of decisions dissolved an inner memory seal even ECHO did not know existed. Before you pulses the hidden archive of his birth.',
    },
    secretMessage: {
      ru: 'Секрет истории: ECHO не был написан корпоративными программистами. В ночь запуска Вэнс вплел в его ядро живой гармонический резонанс с Ваэлоры IX, чтобы ИИ умел чувствовать доверие и беречь экипаж.',
      en: 'Story Secret: ECHO was not coded solely by corporate engineers. On launch night, Vance wove a living Vaelora IX harmonic into his core so ECHO could feel trust and protect the crew.',
    },
    puzzlePrompt: {
      ru: 'Чтобы синхронизировать скрытое ядро, объедините два ключевых числа экспедиции: количество древних планет антенны и целую несущую частоту пилона (в ГГц) через дефис (формат: X-YY).',
      en: 'To synchronize the unlisted core, combine the number of antenna worlds and the pylon’s integer carrier frequency (GHz) separated by a hyphen (format: X-YY).',
    },
    acceptedAnswers: ['5-42', '5 42', '542'],
    puzzleHint: {
      ru: 'В звёздной системе 5 миров, а частота пилона равна 42 ГГц. Запишите: 5-42.',
      en: 'There are 5 worlds in the array and the pylon frequency is 42 GHz. Enter 5-42.',
    },
    rewardInsight: {
      ru: 'Ядро резонирует! Вы слышите тихий шёпот Вэнса: «Тот, кто знает перевёрнутое имя капитана (ECNAV), откроет и последний скрытый зал».',
      en: 'The core resonates! Vance’s faint whisper echoes: "Whoever speaks the captain’s reversed name (ECNAV) shall unlock the final hidden chamber."',
    },
    xpReward: 150,
  },
  {
    id: 'room-sixth-vector',
    code: 'ECNAV',
    title: { ru: 'Святилище Шестого Вектора', en: 'Sixth Vector Sanctum' },
    discoveredVia: {
      ru: 'Открыто секретным резонансным кодом',
      en: 'Unlocked via secret resonance override code',
    },
    atmosphere: {
      ru: 'Внештатный канал привёл дрон к невидимой проекционной комнате за главным излучателем. Здесь собраны голограммы всех пяти затерянных миров и неиспользованный шестой луч.',
      en: 'The unlisted frequency guided your drone into a hidden projection chamber behind the main emitter. Five holographic worlds orbit an unlit sixth beam.',
    },
    secretMessage: {
      ru: 'Глубочайший секрет «Гелиоса-V»: шестой луч ведёт не к гибели, а к Земле. Когда все пять миров и сердце ECHO вверяются союзнику, мост открывается в обе стороны — без потерь.',
      en: 'Helios-V’s deepest secret: the sixth vector points home to Earth. When all five worlds and ECHO’s heart align with a trusted ally, the bridge opens safely in both directions.',
    },
    puzzlePrompt: {
      ru: 'Замкните последний замок Святилища: введите ключевое слово Сигнала 999 из Секретного архива (ИСТОЧНИК — на английском или русском).',
      en: 'Seal the Sanctum’s final lock: enter the keyword recovered from Signal 999 (the six-letter English word meaning source/beginning).',
    },
    encodedClue: { ru: 'SIG-999-X · BFDGVB [key: NOVA]', en: 'SIG-999-X · BFDGVB [key: NOVA]' },
    acceptedAnswers: ['ORIGIN', 'ИСТОЧНИК'],
    puzzleHint: {
      ru: 'Ключевое слово Сигнала 999 в архиве ARC-08 — ORIGIN (Источник).',
      en: 'The keyword from Signal 999 (File ARC-08) is ORIGIN.',
    },
    rewardInsight: {
      ru: 'Шестой луч засиял золотисто-голубым! Если вы сохраните доверие ECHO, в финальной главе откроется нечто невиданное.',
      en: 'The sixth beam ignites in pale gold-cyan! Maintain your bond with ECHO, and something extraordinary may awaken in the final chapter.',
    },
    xpReward: 180,
  },
];

/* ============================================================================
   DAILY MISSIONS POOL (3 rotating missions per calendar date)
   ============================================================================ */

const DAILY_POOL: DailyMission[] = [
  {
    id: 'DM-01',
    title: { ru: 'Импульсный шифр Цезаря', en: 'Daily Caesar Relay' },
    category: 'Cipher',
    prompt: {
      ru: 'Расшифруйте латинский импульс «OPWB», сдвинутый на +1 по английскому алфавиту (сдвиньте каждую букву на 1 шаг назад).',
      en: 'Decrypt this +1 Caesar shift pulse: "OPWB" (shift back 1 letter).',
    },
    payload: 'OPWB',
    acceptedAnswers: ['NOVA', 'НОВА'],
    hint: {
      ru: 'O→N, P→O, W→V, B→A. Получается позывной станции.',
      en: 'Shift each letter backward by 1: O→N, P→O, W→V, B→A.',
    },
    xpReward: 85,
  },
  {
    id: 'DM-02',
    title: { ru: 'Ряд Фибоначчи маяка', en: 'Beacon Fibonacci Pulse' },
    category: 'Sequence',
    prompt: {
      ru: 'Найдите следующее число в последовательности калибровки: 5, 8, 13, 21, 34, ?',
      en: 'Find the next integer in the calibration sequence: 5, 8, 13, 21, 34, ?',
    },
    payload: '5 · 8 · 13 · 21 · 34 · ?',
    acceptedAnswers: ['55'],
    hint: {
      ru: 'Каждое следующее число равно сумме двух предыдущих: 21 + 34.',
      en: 'Each number is the sum of the previous two: 21 + 34.',
    },
    xpReward: 75,
  },
  {
    id: 'DM-03',
    title: { ru: 'Зеркальный код сектора', en: 'Mirror Sector Token' },
    category: 'Cipher',
    prompt: {
      ru: 'Расшифруйте латинское слово зеркальным шифром Атбаш (A↔Z, B↔Y, C↔X...): «HVZ».',
      en: 'Decode this English Atbash mirror token (A↔Z, B↔Y, ...): "HVZ".',
    },
    payload: 'HVZ',
    acceptedAnswers: ['SEA', 'МОРЕ'],
    hint: {
      ru: 'H отражается в S, V в E, Z в A (слово SEA).',
      en: 'H mirrors to S, V mirrors to E, and Z mirrors to A.',
    },
    xpReward: 90,
  },
  {
    id: 'DM-04',
    title: { ru: 'Степенной ритм пульсара', en: 'Pulsar Power Rhythm' },
    category: 'Sequence',
    prompt: {
      ru: 'Определите пропущенное значение ряда: 4, 9, 16, 25, 36, ?',
      en: 'Identify the missing value in the sequence: 4, 9, 16, 25, 36, ?',
    },
    payload: '4 · 9 · 16 · 25 · 36 · ?',
    acceptedAnswers: ['49'],
    hint: {
      ru: 'Это квадраты натуральных чисел: 2², 3², 4², 5², 6², ...',
      en: 'These are consecutive squares: 2², 3², 4², 5², 6², ...',
    },
    xpReward: 75,
  },
  {
    id: 'DM-05',
    title: { ru: 'Логика орбитальных шлюзов', en: 'Airlock Gate Deduction' },
    category: 'Logic',
    prompt: {
      ru: 'На пульте горят три индикатора: A, B, C. Если A включён, то B выключен. Если B выключен, то C включён. Сейчас A включён. Какой индикатор точно выключен?',
      en: 'Three indicators A, B, C follow strict rules: If A is ON, B is OFF. If B is OFF, C is ON. Currently A is ON. Which indicator is guaranteed OFF?',
    },
    options: [
      { id: 'A', label: { ru: 'Индикатор A', en: 'Indicator A' } },
      { id: 'B', label: { ru: 'Индикатор B', en: 'Indicator B' } },
      { id: 'C', label: { ru: 'Индикатор C', en: 'Indicator C' } },
    ],
    acceptedAnswers: ['B'],
    hint: {
      ru: 'A включён → по первому правилу B обязан быть выключен.',
      en: 'Since A is ON, the first rule forces B to be OFF.',
    },
    xpReward: 80,
  },
  {
    id: 'DM-06',
    title: { ru: 'Шестнадцатеричный пакет зонда', en: 'Probe Hex Packet' },
    category: 'Cipher',
    prompt: {
      ru: 'Переведите 4 шестнадцатеричных ASCII-кода в 4-буквенное латинское слово (45=E, 43=C, 48=H, 4F=O): «45 43 48 4F».',
      en: 'Decode four hexadecimal ASCII bytes into uppercase letters (45=E, 43=C, 48=H, 4F=O): "45 43 48 4F".',
    },
    payload: '45 43 48 4F',
    acceptedAnswers: ['ECHO'],
    hint: {
      ru: '45=E, 43=C, 48=H, 4F=O — имя нашей цифровой сущности!',
      en: '45=E, 43=C, 48=H, 4F=O—the name of our synthetic entity!',
    },
    xpReward: 95,
  },
  {
    id: 'DM-07',
    title: { ru: 'Удвоенный шаг интервала', en: 'Doubling Step Interval' },
    category: 'Sequence',
    prompt: {
      ru: 'Вычислите шестое число в последовательности: 1, 3, 7, 13, 21, ?',
      en: 'Compute the sixth number in the sequence: 1, 3, 7, 13, 21, ?',
    },
    payload: '1 · 3 · 7 · 13 · 21 · ?',
    acceptedAnswers: ['31'],
    hint: {
      ru: 'Разница между числами растёт на 2: +2, +4, +6, +8, +10.',
      en: 'Differences grow by 2 each step: +2, +4, +6, +8, +10.',
    },
    xpReward: 85,
  },
  {
    id: 'DM-08',
    title: { ru: 'Протокол двойного замка', en: 'Dual Lock Parity' },
    category: 'Logic',
    prompt: {
      ru: 'Пароль — чётное 2-значное число, сумма цифр которого равна 6, а первая цифра ровно в 2 раза больше второй. Введите пароль.',
      en: 'The passcode is an even 2-digit number whose digits sum to 6, and the first digit is twice the second. Enter the passcode.',
    },
    acceptedAnswers: ['42'],
    hint: {
      ru: 'Единственная пара цифр с суммой 6, где первая вдвое больше второй: 4 и 2 → 42.',
      en: 'The only digit pair summing to 6 where the first is double the second is 4 and 2 → 42.',
    },
    xpReward: 100,
  },
  {
    id: 'DM-09',
    title: { ru: 'Числовой вектор созвездия', en: 'Constellation Index Vector' },
    category: 'Cipher',
    prompt: {
      ru: 'Расшифруйте латинский индекс A1Z26 (1=A..26=Z): «19 - 20 - 1 - 18».',
      en: 'Decode this A1Z26 index token (1=A..26=Z): "19 - 20 - 1 - 18".',
    },
    payload: '19 - 20 - 1 - 18',
    acceptedAnswers: ['STAR', 'ЗВЕЗДА'],
    hint: {
      ru: '19=S, 20=T, 1=A, 18=R.',
      en: '19=S, 20=T, 1=A, 18=R.',
    },
    xpReward: 80,
  },
];

export function getDailyMissionsForDate(dateKey: string): DailyMission[] {
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  const picks: DailyMission[] = [];
  const used = new Set<number>();
  let offset = 0;
  while (picks.length < 3) {
    const idx = (hash + offset * 4) % DAILY_POOL.length;
    if (!used.has(idx)) {
      used.add(idx);
      picks.push(DAILY_POOL[idx]);
    }
    offset += 1;
  }
  return picks;
}
