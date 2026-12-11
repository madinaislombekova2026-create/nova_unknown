import {
  Achievement,
  ArchiveFile,
  DecoderPuzzle,
  ExplorerRank,
  LostWorld,
  SignalTransmission,
} from '../types/nova';
import { STORY_CHAPTERS } from './campaignData';

export const HERO_SPACE_IMAGE = '/src/assets/images/hero_deep_space_1796912368415.jpg';

export const EXPLORER_RANKS: ExplorerRank[] = [
  { level: 1, title: { ru: 'Начинающий наблюдатель', en: 'Initiate Observer' }, minXp: 0, nextLevelXp: 250 },
  { level: 2, title: { ru: 'Аналитик сигналов', en: 'Signal Analyst' }, minXp: 250, nextLevelXp: 600 },
  { level: 3, title: { ru: 'Специалист по шифрам', en: 'Cipher Specialist' }, minXp: 600, nextLevelXp: 1100 },
  { level: 4, title: { ru: 'Картограф пустоты', en: 'Void Cartographer' }, minXp: 1100, nextLevelXp: 1750 },
  { level: 5, title: { ru: 'Великий криптарх', en: 'Grand Cryptarch' }, minXp: 1750, nextLevelXp: null },
];

export const SIGNALS: SignalTransmission[] = [
  {
    id: 'SIG-014-K',
    designation: { ru: 'Пелагическое эхо 014', en: 'Pelagic Echo 014' },
    originWorldId: 'vaelora-ix',
    originWorldName: { ru: 'Ваэлора IX', en: 'Vaelora IX' },
    frequencyGHz: '1.4204',
    sector: { ru: 'Рукав Лебедя · S-04', en: 'Cygnus Reach · S-04' },
    timestamp: 'UTC 04:19:08',
    difficulty: 'Apprentice',
    cipherMethod: { ru: 'Шифр Цезаря (+3)', en: 'Caesar Shift (+3)' },
    mysteriousMessage: {
      ru: 'Гидрофоны на орбите Ваэлоры IX зафиксировали повторяющийся акустический импульс, поднимающийся сквозь двенадцать километров тёмного океана.',
      en: 'Hydrophone arrays orbiting Vaelora IX captured a repeating acoustic burst rising through twelve kilometers of dark ocean.',
    },
    encodedPayload: { ru: 'ХГМРГ ОЦРЮ', en: 'VHFRQG PRRQ LV D NHB' },
    challengePrompt: {
      ru: 'Каждая буква сдвинута вперёд на 3 позиции по 33-буквенному русскому алфавиту (с буквой Ё). Расшифруйте фразу из двух слов.',
      en: 'Each letter is shifted forward by 3 positions in the English alphabet (D represents A). Decode the 4-word phrase.',
    },
    acceptedAnswers: ['ТАЙНА ЛУНЫ', 'SECOND MOON IS A KEY', 'SECOND MOON IS KEY'],
    hint: {
      ru: 'Сдвиньте каждую букву на 3 шага назад: Х→Т, Г→А, М→Й, Р→Н, Г→А.',
      en: 'Shift every letter backward by 3 steps: V→S, H→E, F→C, R→O, Q→N, G→D.',
    },
    decodedInsight: {
      ru: 'Пелагический Хор зашифровал орбитальный ориентир в своих глубинных песнях — указав исследователям на захваченный второй спутник Ваэлоры.',
      en: 'The Pelagic Choir encoded orbital timing into their ocean songs—pointing surveyors toward Vaelora’s captured secondary satellite.',
    },
    xpReward: 120,
    unlocksArchiveId: 'ARC-03',
  },
  {
    id: 'SIG-049-A',
    designation: { ru: 'Решётчатый импульс 049', en: 'Lattice Pulse 049' },
    originWorldId: 'aethelgard-drift',
    originWorldName: { ru: 'Дрейф Этельгарда', en: 'Aethelgard Drift' },
    frequencyGHz: '4.8812',
    sector: { ru: 'Разлом Парусов · S-09', en: 'Vela Fracture · S-09' },
    timestamp: 'UTC 11:42:51',
    difficulty: 'Apprentice',
    cipherMethod: { ru: 'Числовой индекс алфавита', en: 'A1Z26 Numeric Index' },
    mysteriousMessage: {
      ru: 'Лазерная интерферометрия, отражённая от осколков кристаллических колец, вернула чёткую последовательность числовых импульсов.',
      en: 'Laser interferometry bounced off shattered crystal rings returned a precise sequence of integer pulses.',
    },
    encodedPayload: { ru: '16 - 18 - 2 - 10 - 20 - 1', en: '15 - 18 - 2 - 9 - 20 - 1 - 12' },
    challengePrompt: {
      ru: 'Преобразуйте каждое число в соответствующую букву русского алфавита (1 = А, ..., 33 = Я), чтобы восстановить 6-буквенное слово.',
      en: 'Convert each number directly to its English alphabetical position (1 = A, ..., 26 = Z) to reveal the 7-letter word.',
    },
    acceptedAnswers: ['ОРБИТА', 'ORBITAL'],
    hint: {
      ru: '16 — это О, 18 — Р, 2 — Б, 10 — И, 20 — Т, 1 — А.',
      en: '15 is O, 18 is R, 2 is B, 9 is I, 20 is T, 1 is A, and 12 is L.',
    },
    decodedInsight: {
      ru: 'Хранители Решётки откалибровали обломки своих колец в единые орбитальные гравитационные часы, сохраняющие микросекундную точность.',
      en: 'The Lattice Keepers calibrated their shattered ring fragments into an orbital gravitational clock still keeping microsecond precision.',
    },
    xpReward: 140,
    unlocksArchiveId: 'ARC-04',
  },
  {
    id: 'SIG-108-T',
    designation: { ru: 'Крио-резонанс 108', en: 'Cryo Resonance 108' },
    originWorldId: 'thalassia-abyss',
    originWorldName: { ru: 'Талласия Бездна', en: 'Thalassia Abyss' },
    frequencyGHz: '9.1047',
    sector: { ru: 'Впадина Персея · S-14', en: 'Perseus Trench · S-14' },
    timestamp: 'UTC 17:03:29',
    difficulty: 'Specialist',
    cipherMethod: { ru: 'Зеркальный алфавит Атбаш', en: 'Atbash Mirror Alphabet' },
    mysteriousMessage: {
      ru: 'Термальный разлом под метановой корой Талласии открылся, излучив в дальний космос зеркально отражённую несущую волну.',
      en: 'A thermal fissure opened beneath Thalassia’s methane crust, broadcasting a mirrored carrier wave into deep space.',
    },
    encodedPayload: { ru: 'ЬРУРН ЮЪЧЫСД', en: 'GSV ZYBHH DZPVH' },
    challengePrompt: {
      ru: 'Сообщение зашифровано зеркальной подстановкой по 33-буквенному русскому алфавиту (А ↔ Я, Б ↔ Ю и т. д.). Расшифруйте два слова.',
      en: 'This transmission uses a mirror alphabet where A swaps with Z, B with Y, C with X, and so on. Decode the 3-word warning.',
    },
    acceptedAnswers: ['ГОЛОС БЕЗДНЫ', 'THE ABYSS WAKES', 'ABYSS WAKES'],
    hint: {
      ru: 'Ь отражается в Г, Р — в О, У — в Л, Н — в С. Первое слово: ГОЛОС.',
      en: 'G mirrors to T, S mirrors to H, and V mirrors to E. The first word is THE.',
    },
    decodedInsight: {
      ru: 'Подлёдные маяки на планете Талласия Бездна активируются автоматически при любом приливном нагреве глубинных разломов.',
      en: 'Sub-glacial beacons on Thalassia Abyss activate automatically whenever tidal warming shifts the deep ocean vents.',
    },
    xpReward: 180,
    unlocksArchiveId: 'ARC-05',
  },
  {
    id: 'SIG-217-K',
    designation: { ru: 'Ионный ретранслятор 217', en: 'Ion Spire Relay 217' },
    originWorldId: 'khorvath-spire',
    originWorldName: { ru: 'Шпиль Хорвата', en: 'Khorvath Spire' },
    frequencyGHz: '14.6620',
    sector: { ru: 'Буря Дракона · S-19', en: 'Draco Tempest · S-19' },
    timestamp: 'UTC 21:55:14',
    difficulty: 'Specialist',
    cipherMethod: { ru: 'Шестнадцатеричный ASCII', en: 'Hexadecimal ASCII' },
    mysteriousMessage: {
      ru: 'Высоковольтные разряды в верхних штормах Хорвата промодулировали пять чистых шестнадцатеричных байтов.',
      en: 'Electrostatic discharge spikes inside Khorvath’s upper storms modulated five clean hexadecimal byte packets.',
    },
    encodedPayload: { ru: '53 50 49 52 45', en: '53 50 49 52 45' },
    challengePrompt: {
      ru: 'Переведите пять шестнадцатеричных ASCII-кодов в латинские заглавные буквы (Справка: 41 = A, 45 = E, 49 = I, 50 = P, 52 = R, 53 = S).',
      en: 'Decode the five hexadecimal ASCII values into uppercase English letters (Reference: 41 = A, 45 = E, 49 = I, 50 = P, 52 = R, 53 = S).',
    },
    acceptedAnswers: ['SPIRE'],
    hint: {
      ru: '53 hex = 83 в десятичной (S), 50 hex = 80 (P). Соберите слово из пяти латинских букв.',
      en: '53 hex = 83 decimal (S), 50 hex = 80 decimal (P). Put all five characters together.',
    },
    decodedInsight: {
      ru: 'Высотные базальтовые иглы работают как планетарные громоотводы-антенны, направляя энергию в подземные хранилища.',
      en: 'High-altitude basalt needles act as planetary-scale lightning antennas, routing power down to buried collector vaults.',
    },
    xpReward: 200,
  },
  {
    id: 'SIG-382-E',
    designation: { ru: 'Маяк Терминатора 382', en: 'Terminator Beacon 382' },
    originWorldId: 'erebus-meridian',
    originWorldName: { ru: 'Меридиан Эреба', en: 'Erebus Meridian' },
    frequencyGHz: '22.3408',
    sector: { ru: 'Край Змееносца · S-24', en: 'Ophiuchus Rim · S-24' },
    timestamp: 'UTC 02:11:44',
    difficulty: 'Cryptarch',
    cipherMethod: { ru: 'Фильтр простых позиций', en: 'Prime-Position Filter' },
    mysteriousMessage: {
      ru: 'Зеркальная обсерватория на линии сумерек Меридиана Эреба передаёт семь телеметрических слов, но смысл несут только позиции с простыми номерами.',
      en: 'A mirrored observatory on Erebus Meridian’s twilight line transmits seven telemetry words—but only prime positions carry real meaning.',
    },
    encodedPayload: {
      ru: '1:ТИХИЙ  2:МАЯК  3:ЗОВЁТ  4:ДРЕЙФ  5:ИСКАТЕЛЯ  6:ОРБИТА  7:ДОМОЙ',
      en: '1:SILENT  2:STAR  3:BEACON  4:DRIFT  5:CALLS  6:ORBIT  7:HOME',
    },
    challengePrompt: {
      ru: 'Извлеките только те слова, чьи номера являются простыми числами (помните: 1 — не простое число). Введите полученную фразу из 4 слов.',
      en: 'Extract only the words whose index numbers are prime numbers (remember: 1 is not prime). Enter the resulting 4-word phrase.',
    },
    acceptedAnswers: ['МАЯК ЗОВЕТ ИСКАТЕЛЯ ДОМОЙ', 'МАЯК ЗОВЁТ ИСКАТЕЛЯ ДОМОЙ', 'STAR BEACON CALLS HOME'],
    hint: {
      ru: 'Простые числа от 1 до 7 — это 2, 3, 5 и 7. Прочитайте эти четыре слова по порядку.',
      en: 'The prime indices between 1 and 7 are 2, 3, 5, and 7. Read those four words in order.',
    },
    decodedInsight: {
      ru: 'Сумеречная Стража настроила обсерватории на постоянный приём возвращающихся экспедиций вдоль узкого пояса вечной зари.',
      en: 'The Twilight Watch automated their observatories to ping returning survey vessels along the narrow habitable dawn band.',
    },
    xpReward: 260,
    unlocksArchiveId: 'ARC-06',
  },
  {
    id: 'SIG-999-X',
    designation: { ru: 'Аномалия Горизонта 999', en: 'Horizon Anomaly 999' },
    originWorldId: 'erebus-meridian',
    originWorldName: { ru: 'Ретранслятор Пустоты', en: 'Deep Void Relay' },
    frequencyGHz: '42.0001',
    sector: { ru: 'Неисследованная граница · S-00', en: 'Uncharted Boundary · S-00' },
    timestamp: 'UTC 23:59:59',
    difficulty: 'Abyssal',
    cipherMethod: { ru: 'Шифр Виженера (Ключ: NOVA)', en: 'Vigenère Polyalphabetic (Key: NOVA)' },
    mysteriousMessage: {
      ru: 'Древняя несущая волна, появившаяся задолго до земных радиотелескопов, повторяет 6-буквенную латинскую подпись, зашифрованную позывным станции NOVA.',
      en: 'An anomalous carrier wave predating human deep-space arrays repeats a 6-letter signature encrypted with the station callsign NOVA.',
    },
    encodedPayload: { ru: 'BFDGVB', en: 'BFDGVB' },
    challengePrompt: {
      ru: 'Расшифруйте латинский шифротекст BFDGVB с помощью ключа NOVA (N=13, O=14, V=21, A=0, где A=0..Z=25). Вычтите значение ключа из буквы шифротекста по модулю 26.',
      en: 'Decrypt ciphertext BFDGVB using the repeating Vigenère key NOVA (N=13, O=14, V=21, A=0). Subtract each key letter value from the ciphertext letter (mod 26).',
    },
    acceptedAnswers: ['ORIGIN'],
    hint: {
      ru: '1-я буква: B(1) - N(13) + 26 = 14 (O). 2-я: F(5) - O(14) + 26 = 17 (R). 4-я: G(6) - A(0) = 6 (G).',
      en: '1st letter: B(1) - N(13) + 26 = 14 (O). 2nd: F(5) - O(14) + 26 = 17 (R). 4th: G(6) - A(0) = 6 (G).',
    },
    decodedInsight: {
      ru: 'Все пять сигналов используют единый гармонический источник — подтверждая, что пять затерянных миров когда-то образовывали общую акустическую сеть.',
      en: 'Every distant signal shares the same harmonic carrier seed—confirming all five worlds once formed a single ancient acoustic network.',
    },
    xpReward: 350,
    unlocksArchiveId: 'ARC-08',
  },
];

export const DECODER_PUZZLES: DecoderPuzzle[] = [
  {
    id: 'PUZ-01',
    title: { ru: 'Гармоническая последовательность импульсов', en: 'Harmonic Pulse Sequence' },
    category: 'Sequence',
    difficulty: 'Apprentice',
    prompt: {
      ru: 'Приёмники телеметрии зафиксировали нарастающий интервал между орбитальными пингами. Определите следующее целое число в ряду.',
      en: 'Telemetry receivers logged an expanding interval between orbital pings. Determine the next integer in the sequence.',
    },
    inputType: 'text',
    sequenceItems: ['2', '6', '12', '20', '30', '?'],
    acceptedAnswers: ['42'],
    hint: {
      ru: 'Обратите внимание на разницу между соседними числами: +4, +6, +8, +10...',
      en: 'Look at the differences between consecutive terms: +4, +6, +8, +10...',
    },
    explanation: {
      ru: 'Каждый член следует формуле n × (n + 1), начиная с n = 1, или просто прибавляет следующее чётное число (30 + 12 = 42).',
      en: 'Each term follows n × (n + 1) starting at n = 1, or simply adds the next even number (+12 to 30 = 42).',
    },
    xpReward: 100,
  },
  {
    id: 'PUZ-02',
    title: { ru: 'Первичные орбитальные интервалы', en: 'Prime Orbital Intervals' },
    category: 'Sequence',
    difficulty: 'Specialist',
    prompt: {
      ru: 'Импульсы калибровки глубокого массива на каждом цикле удваиваются и увеличиваются на единицу. Вычислите шестое значение.',
      en: 'Deep-array calibration pulses double and increment by one on each cycle. Compute the missing sixth pulse value.',
    },
    inputType: 'text',
    sequenceItems: ['3', '7', '15', '31', '63', '?'],
    acceptedAnswers: ['127'],
    hint: {
      ru: 'Умножьте предыдущее число на 2 и прибавьте 1 (либо используйте 2ⁿ − 1).',
      en: 'Multiply the previous number by 2 and add 1 (or recognize 2ⁿ - 1).',
    },
    explanation: {
      ru: '63 × 2 + 1 = 127 (что равно 2⁷ − 1).',
      en: '63 × 2 + 1 = 127 (which equals 2⁷ − 1).',
    },
    xpReward: 150,
  },
  {
    id: 'PUZ-03',
    title: { ru: 'Три маяка-ретранслятора', en: 'The Three Beacon Relays' },
    category: 'Logic',
    difficulty: 'Specialist',
    prompt: {
      ru: 'Три орбитальных ретранслятора — Альфа, Бета и Гамма — передали противоречивую диагностику. Ровно ОДИН ретранслятор говорит правду; два других всегда искажают данные. Какой из них правдив?',
      en: 'Three orbital relays—Alpha, Beta, and Gamma—sent conflicting diagnostics. Exactly ONE relay tells the truth; the other two always falsify telemetry. Which relay is truthful?',
    },
    inputType: 'choice',
    clues: [
      { ru: 'Ретранслятор Альфа сообщает: «Бета лжёт».', en: 'Relay Alpha transmits: "Beta is lying."' },
      { ru: 'Ретранслятор Бета сообщает: «Гамма лжёт».', en: 'Relay Beta transmits: "Gamma is lying."' },
      { ru: 'Ретранслятор Гамма сообщает: «Альфа и Бета оба лгут».', en: 'Relay Gamma transmits: "Alpha and Beta are both lying."' },
    ],
    options: [
      { id: 'alpha', label: { ru: 'Ретранслятор Альфа', en: 'Relay Alpha' } },
      { id: 'beta', label: { ru: 'Ретранслятор Бета', en: 'Relay Beta' } },
      { id: 'gamma', label: { ru: 'Ретранслятор Гамма', en: 'Relay Gamma' } },
      { id: 'none', label: { ru: 'Невозможно определить по логам', en: 'Indeterminate from logs' } },
    ],
    acceptedAnswers: ['beta', 'Relay Beta', 'Ретранслятор Бета'],
    hint: {
      ru: 'Проверьте каждый вариант, предполагая, что правду говорит ровно один маяк. Если прав Альфа, то Бета лжёт — но тогда правду говорит и Гамма (противоречие!).',
      en: 'Test each relay assuming it is the single truth-teller. If Alpha tells the truth, Beta lies—which would force Gamma to tell the truth too (contradiction!).',
    },
    explanation: {
      ru: 'Непротиворечива только истинность Беты: Бета говорит правду (Гамма лжёт), Альфа лжёт (Бета не лжёт), а Гамма лжёт (неверно, что лгут и Альфа, и Бета).',
      en: 'Only Relay Beta can be truthful without contradiction: Beta is true (so Gamma lies), Alpha lies (so Beta is not lying), and Gamma lies (not both Alpha and Beta are lying).',
    },
    xpReward: 160,
    unlocksArchiveId: 'ARC-07',
  },
  {
    id: 'PUZ-04',
    title: { ru: 'Спектральная матрица глифов', en: 'Spectral Glyph Matrix' },
    category: 'Pattern',
    difficulty: 'Specialist',
    prompt: {
      ru: 'Изучите резонаторную сетку 3×3. В каждой строке есть один треугольник, один квадрат и один ромб; число колец растёт 1 → 2 → 3 по столбцам, а поворот увеличивается на +45° в каждой новой строке. Выберите 9-й глиф.',
      en: 'Study the 3×3 resonator grid below. Each row contains one triangle, one square, and one diamond, while the ring count increases 1 → 2 → 3 across columns and rotates +45° per row. Select the missing 9th glyph.',
    },
    inputType: 'choice',
    patternGrid: [
      { shape: 'triangle', rings: 1, rotation: 0 },
      { shape: 'square', rings: 2, rotation: 0 },
      { shape: 'diamond', rings: 3, rotation: 0 },
      { shape: 'square', rings: 1, rotation: 45 },
      { shape: 'diamond', rings: 2, rotation: 45 },
      { shape: 'triangle', rings: 3, rotation: 45 },
      { shape: 'diamond', rings: 1, rotation: 90 },
      { shape: 'triangle', rings: 2, rotation: 90 },
      null,
    ],
    options: [
      {
        id: 'opt-a',
        label: { ru: 'Квадрат · 3 кольца · 90°', en: 'Square · 3 Rings · 90°' },
        pattern: { shape: 'square', rings: 3, rotation: 90 },
      },
      {
        id: 'opt-b',
        label: { ru: 'Ромб · 3 кольца · 90°', en: 'Diamond · 3 Rings · 90°' },
        pattern: { shape: 'diamond', rings: 3, rotation: 90 },
      },
      {
        id: 'opt-c',
        label: { ru: 'Квадрат · 2 кольца · 45°', en: 'Square · 2 Rings · 45°' },
        pattern: { shape: 'square', rings: 2, rotation: 45 },
      },
      {
        id: 'opt-d',
        label: { ru: 'Треугольник · 3 кольца · 0°', en: 'Triangle · 3 Rings · 0°' },
        pattern: { shape: 'triangle', rings: 3, rotation: 0 },
      },
    ],
    acceptedAnswers: ['opt-a'],
    hint: {
      ru: 'В 3-й строке уже есть ромб (1 кольцо) и треугольник (2 кольца) с поворотом 90°. Какой фигуры и скольких колец не хватает?',
      en: 'Row 3 already has a diamond (1 ring) and a triangle (2 rings) rotated 90°. What shape and ring count remain?',
    },
    explanation: {
      ru: 'В каждой строке должны присутствовать все три фигуры, третий столбец требует 3 концентрических кольца, а 3-я строка задаёт поворот 90° — это Квадрат · 3 кольца · 90°.',
      en: 'Every row must contain all three shapes, column 3 requires 3 concentric rings, and row 3 applies a 90° rotation—yielding Square · 3 Rings · 90°.',
    },
    xpReward: 170,
  },
  {
    id: 'PUZ-05',
    title: { ru: 'Подпространственный частотный замок', en: 'Subspace Frequency Lock' },
    category: 'Cipher',
    difficulty: 'Cryptarch',
    prompt: {
      ru: 'Токен доступа записан в виде числовых координат (русский алфавит: 1 = А .. 33 = Я): 19 - 17 - 6 - 12 - 20 - 18. Переведите числа в слово (в англ. версии также принимается MIRAGE).',
      en: 'An encrypted access token was logged as numeric coordinates: 13-9-18-1-7-5 (English A=1..Z=26) or 19-17-6-12-20-18 (Russian). Decode the cipher word MIRAGE / СПЕКТР.',
    },
    inputType: 'text',
    sequenceItems: ['19', '17', '6', '12', '20', '18'],
    acceptedAnswers: ['СПЕКТР', 'MIRAGE'],
    hint: {
      ru: '19 = С, 17 = П, 6 = Е. Продолжите расшифровку для чисел 12, 20 и 18 по таблице.',
      en: 'For English (13-9-18-1-7-5): 13=M, 9=I, 18=R... Or decode the shown Russian indices 19-17-6-12-20-18.',
    },
    explanation: {
      ru: 'Сопоставление А=1..Я=33 числам 19-17-6-12-20-18 даёт слово СПЕКТР.',
      en: 'Mapping A=1..Z=26 to 13-9-18-1-7-5 spells MIRAGE (Russian index mapping yields СПЕКТР).',
    },
    xpReward: 210,
  },
  {
    id: 'PUZ-06',
    title: { ru: 'Фазовый интерференционный затвор', en: 'Phase Interference Gate' },
    category: 'Analysis',
    difficulty: 'Apprentice',
    prompt: {
      ru: 'Двухлучевой детектор регистрирует Пик А с амплитудой +1.00 и фазой 0°. Какую фазу должен иметь Пик Б (+1.00), чтобы возникла полная деструктивная интерференция (нулевой сигнал)?',
      en: 'A twin-beam wave detector registers Peak A at +1.00 amplitude and 0° phase. To achieve complete destructive interference (zero net signal), what phase angle must Peak B (+1.00 amplitude) have?',
    },
    inputType: 'choice',
    options: [
      { id: '90', label: { ru: '90° (Квадратурное смещение)', en: '90° (Quadrature offset)' } },
      { id: '180', label: { ru: '180° (Противофаза / полуволна)', en: '180° (Inverted half-cycle)' } },
      { id: '270', label: { ru: '270° (Три четверти цикла)', en: '270° (Three-quarter phase)' } },
      { id: '360', label: { ru: '360° (Полное совпадение фаз)', en: '360° (Full-cycle alignment)' } },
    ],
    acceptedAnswers: ['180'],
    hint: {
      ru: 'Две одинаковые волны полностью гасят друг друга, когда гребень одной совпадает со впадиной другой — ровно на половине периода.',
      en: 'Two identical waves cancel completely when crests align directly with troughs—exactly half a wavelength apart.',
    },
    explanation: {
      ru: 'Сдвиг фазы на 180° инвертирует волну (+1.00 + (−1.00) = 0.00), вызывая полное взаимное гашение.',
      en: 'A 180° phase shift inverts the wave (+1.00 + (-1.00) = 0.00), producing complete destructive interference.',
    },
    xpReward: 110,
  },
  {
    id: 'PUZ-07',
    title: { ru: 'Хронометрическая сетка дрейфа', en: 'Chronometric Drift Grid' },
    category: 'Pattern',
    difficulty: 'Cryptarch',
    prompt: {
      ru: 'Изучите калибровочную матрицу. Каждая строка подчиняется одному и тому же арифметическому закону, связывающему 1-й и 2-й столбцы с 3-м. Вычислите недостающее число.',
      en: 'Examine the calibration matrix below. Each row follows an identical arithmetic law linking Column 1 and Column 2 to Column 3. Calculate the missing value.',
    },
    inputType: 'text',
    matrixRows: [
      ['3', '5', '16'],
      ['4', '6', '25'],
      ['5', '8', '?'],
    ],
    acceptedAnswers: ['41'],
    hint: {
      ru: 'Перемножьте первые два столбца в каждой строке и посмотрите, чего не хватает до третьего.',
      en: 'Multiply the first two columns together, then check how close you are to the third column.',
    },
    explanation: {
      ru: 'Правило: (Столбец 1 × Столбец 2) + 1 = Столбец 3. Значит (5 × 8) + 1 = 41.',
      en: 'Rule: (Col 1 × Col 2) + 1 = Col 3. Thus (5 × 8) + 1 = 41.',
    },
    xpReward: 230,
  },
  {
    id: 'PUZ-08',
    title: { ru: 'Контрольная сумма Хранилища Бездны', en: 'Abyssal Vault Checksum' },
    category: 'Logic',
    difficulty: 'Abyssal',
    prompt: {
      ru: 'Вычислите точный 3-значный код доступа ко внешнему хранилищу по пяти диагностическим проверкам.',
      en: 'Deduce the exact 3-digit passcode securing the outer vault from these five diagnostic probes.',
    },
    inputType: 'text',
    clues: [
      { ru: '6 8 2 — Одна цифра верна и стоит на своём месте.', en: '6 8 2 — One digit is correct and in its right place.' },
      { ru: '6 1 4 — Одна цифра верна, но стоит не на своём месте.', en: '6 1 4 — One digit is correct, but in the wrong place.' },
      { ru: '2 0 6 — Две цифры верны, но обе не на своих местах.', en: '2 0 6 — Two digits are correct, both in the wrong places.' },
      { ru: '7 3 8 — Ни одна цифра не верна.', en: '7 3 8 — Nothing is correct.' },
      { ru: '8 7 0 — Одна цифра верна, но стоит не на своём месте.', en: '8 7 0 — One digit is correct, but in the wrong place.' },
    ],
    acceptedAnswers: ['042'],
    hint: {
      ru: 'Подсказка 4 исключает 7, 3 и 8. Тогда подсказка 5 доказывает, что 0 есть в коде (и не 3-я). Подсказка 3 ставит 0 на 1-е место!',
      en: 'Clue 4 eliminates 7, 3, and 8. Clue 5 confirms 0 is in the code (and not 3rd). Clue 3 forces 0 into the 1st position!',
    },
    explanation: {
      ru: '7, 3, 8 исключены. Из 870 ясно, что 0 верна и не 3-я; из 206 цифра 0 не может быть 2-й, значит 0 стоит 1-й. Цифра 6 невозможна (противоречие между 682 и 614), поэтому из 682 цифра 2 стоит 3-й, а из 614 цифра 4 встаёт на 2-е место → 042.',
      en: '7, 3, 8 are eliminated. From 870, 0 is valid and not 3rd; from 206, 0 cannot be 2nd so 0 is 1st. 6 is eliminated (contradiction between 682 and 614), so 2 is 3rd from 682, and 4 is 2nd from 614 -> 042.',
    },
    xpReward: 300,
  },
];

export const LOST_WORLDS: LostWorld[] = [
  {
    id: 'vaelora-ix',
    name: { ru: 'Ваэлора IX', en: 'Vaelora IX' },
    designation: 'EXO-419-V',
    sector: { ru: 'Рукав Лебедя', en: 'Cygnus Reach' },
    distanceLy: { ru: '1 420 св. лет', en: '1,420 ly' },
    imageUrl: '/src/assets/images/planet_vaelora_ix_1796912369140.jpg',
    accentHex: '#22D3EE',
    classification: { ru: 'Мир бездонного океана', en: 'Abyssal Ocean World' },
    civilization: { ru: 'Пелагический Хор', en: 'The Pelagic Choir' },
    atmosphere: {
      ru: 'Плотная азотно-аргоновая · 2.4 атм · Поверхностная биолюминесценция',
      en: 'Dense nitrogen-argon · 2.4 atm · Surface bioluminescence',
    },
    shortHistory: {
      ru: 'Покрытая единым 14-километровым полуночным океаном, Ваэлора IX не знала наземных городов. Вместо этого Пелагический Хор вырезал резонансные базальтовые камеры вдоль тектонических желобов, обмениваясь сообщениями через низкочастотные акустические течения.',
      en: 'Covered entirely by a 14-kilometer-deep midnight ocean, Vaelora IX hosted no surface cities. Instead, the Pelagic Choir sculpted resonant basalt chambers along tectonic trenches, communicating across hemispheres via low-frequency acoustic currents.',
    },
    discoveries: [
      { ru: 'Биолюминесцентные океанические сети, видимые с высокой орбиты', en: 'Bioluminescent current networks visible from high orbit' },
      { ru: 'Подводные акустические амфитеатры, настроенные на гармонику 1.42 ГГц', en: 'Submerged acoustic amphitheaters tuned to 1.42 GHz harmonics' },
      { ru: 'Захваченный ледяной спутник с аномальной орбитальной синхронизацией', en: 'Captured ice moon exhibiting anomalous orbital synchronization' },
    ],
    unlockRequirement: {
      type: 'initial',
      value: 0,
      label: { ru: 'Доступно с начала экспедиции', en: 'Unlocked at Survey Start' },
    },
    classifiedSignalId: 'SIG-014-K',
    classifiedDossier: {
      artifactName: { ru: 'Призма Глубинных Гармоник', en: 'Trench Harmonic Prism' },
      anomalyIndex: { ru: 'Фазовый захват 94.2 Гц', en: '94.2 Hz Phase Lock' },
      surfaceCoordinates: { ru: '18.42° с. ш. · 114.09° з. д.', en: '18.42° N · 114.09° W' },
      hiddenTruth: {
        ru: 'Глубоководные зонды подтвердили: океанские течения движутся не только за счёт тепловой конвекции — подводные резонаторы активно управляют циркуляцией всей планеты.',
        en: 'Deep-probe telemetry confirms the ocean currents are not driven by thermal convection alone—subsurface acoustic resonators actively steer planetary circulation.',
      },
    },
  },
  {
    id: 'aethelgard-drift',
    name: { ru: 'Дрейф Этельгарда', en: 'Aethelgard Drift' },
    designation: 'EXO-602-A',
    sector: { ru: 'Разлом Парусов', en: 'Vela Fracture' },
    distanceLy: { ru: '2 890 св. лет', en: '2,890 ly' },
    imageUrl: '/src/assets/images/planet_aethelgard_drift_1796912370094.jpg',
    accentHex: '#8B5CF6',
    classification: { ru: 'Базальтовый мир с расколотым кольцом', en: 'Shattered Ring Basalt World' },
    civilization: { ru: 'Хранители Решётки', en: 'The Lattice Keepers' },
    atmosphere: {
      ru: 'Следы ксенона и силикатного пара · 0.08 атм',
      en: 'Trace xenon & silicate vapor · 0.08 atm',
    },
    shortHistory: {
      ru: 'После древнего орбитального столкновения, сорвавшего внешнюю кору планеты, жители Этельгарда — Хранители Решётки — перенесли свою цивилизацию в кристаллические фрагменты кольца, записав накопленные знания в преломляющие минеральные решётки.',
      en: 'Following an ancient orbital collision that tore away its outer crust, Aethelgard’s inhabitants—the Lattice Keepers—suspended their civilization inside crystalline ring fragments, encoding their collective records directly into refractive mineral lattices.',
    },
    discoveries: [
      { ru: 'Самостабилизирующиеся многогранные фрагменты орбитальных колец', en: 'Self-stabilizing polyhedral ring fragments' },
      { ru: 'Оптические кристаллы памяти с двоичными интерференционными узорами', en: 'Refractive memory crystals storing optical data' },
      { ru: 'Геотермальные энергоканалы, выровненные по полярным вершинам', en: 'Magma-vent power conduits aligned to polar vertices' },
    ],
    unlockRequirement: {
      type: 'initial',
      value: 0,
      label: { ru: 'Доступно с начала экспедиции', en: 'Unlocked at Survey Start' },
    },
    classifiedSignalId: 'SIG-049-A',
    classifiedDossier: {
      artifactName: { ru: 'Рефракционное ядро кольца #12', en: 'Refractive Ring Core #12' },
      anomalyIndex: { ru: 'Дрейф 0.0041 Δg', en: '0.0041 Δg Drift' },
      surfaceCoordinates: { ru: 'Пояс B · Наклонение 28.6°', en: 'Orbital Band B · Inclination 28.6°' },
      hiddenTruth: {
        ru: 'Каждый кристалл кольца работает как твердотельная ячейка памяти. Объединённые в пояс, они образуют распределённый планетарный компьютер, до сих пор выполняющий фоновые проверки.',
        en: 'Each ring fragment functions as a solid-state memory bank. Combined across the belt, they form a distributed planetary computer still executing idle checksums.',
      },
    },
  },
  {
    id: 'thalassia-abyss',
    name: { ru: 'Талласия Бездна', en: 'Thalassia Abyss' },
    designation: 'EXO-774-T',
    sector: { ru: 'Впадина Персея', en: 'Perseus Trench' },
    distanceLy: { ru: '4 110 св. лет', en: '4,110 ly' },
    imageUrl: '/src/assets/images/planet_thalassia_abyss_1796912369308.jpg',
    accentHex: '#06B6D4',
    classification: { ru: 'Подлёдный криомир', en: 'Sub-Glacial Cryo World' },
    civilization: { ru: 'Крио-картографы', en: 'The Cryo-Cartographers' },
    atmosphere: {
      ru: 'Холодная метаново-азотная дымка · 1.1 атм · −164 °C',
      en: 'Cold methane-nitrogen haze · 1.1 atm · -164 °C',
    },
    shortHistory: {
      ru: 'Скрытые под километрами чёрно-синего метанового льда, Крио-картографы возводили гигантские подвесные залы, обогреваемые глубинными разломами, составляя карты соседних звёзд задолго до стабилизации местных светил.',
      en: 'Locked beneath kilometers of fractured blue-black methane ice, the Cryo-Cartographers built vast suspended vaults heated by abyssal fissures, charting neighboring star clusters long before nearby suns stabilized.',
    },
    discoveries: [
      { ru: 'Геометрические ледяные трещины с бирюзовым черенковским свечением', en: 'Geometric ice fractures glowing with turquoise Cherenkov light' },
      { ru: 'Древние звёздные пластины из титановых сплавов', en: 'Pre-collapse astronomical star plates etched in titanium' },
      { ru: 'Автономные термальные маяки вдоль границ тектонических разломов', en: 'Autonomous thermal beacon nodes along rift boundaries' },
    ],
    unlockRequirement: {
      type: 'xp',
      value: 200,
      label: { ru: 'Требуется 200 XP', en: 'Requires 200 XP' },
    },
    classifiedSignalId: 'SIG-108-T',
    classifiedDossier: {
      artifactName: { ru: 'Криопластинчатая астролябия', en: 'Cryo-Plate Astrolabe' },
      anomalyIndex: { ru: 'Тепловой скачок +14.8 K', en: 'Thermal Spike +14.8 K' },
      surfaceCoordinates: { ru: '62.10° ю. ш. · 09.44° в. д.', en: '62.10° S · 09.44° E' },
      hiddenTruth: {
        ru: 'Подлёдный радар обнаружил полую полость шириной триста километров, где сохранился нетронутый каркас звёздных врат, нацеленный прямо на Меридиан Эреба.',
        en: 'Sub-ice radar mapped a hollow cavity three hundred kilometers wide containing an intact star-gate frame pointing directly toward Erebus Meridian.',
      },
    },
  },
  {
    id: 'khorvath-spire',
    name: { ru: 'Шпиль Хорвата', en: 'Khorvath Spire' },
    designation: 'EXO-851-K',
    sector: { ru: 'Буря Дракона', en: 'Draco Tempest' },
    distanceLy: { ru: '5 640 св. лет', en: '5,640 ly' },
    imageUrl: '/src/assets/images/planet_khorvath_spire_1796912370205.jpg',
    accentHex: '#6366F1',
    classification: { ru: 'Ионизированный штормовой гигант', en: 'Ionized Super-Storm Giant' },
    civilization: { ru: 'Вольт-Вознесённые', en: 'The Volt-Ascendants' },
    atmosphere: {
      ru: 'Ионизированные водородно-неоновые полосы · Постоянные мегавольтные дуги',
      en: 'Ionized hydrogen-neon bands · Constant megavolt arcs',
    },
    shortHistory: {
      ru: 'Паря над сокрушительным давлением нижних слоёв атмосферы, Вольт-Вознесённые закрепили обсидиановые шпили в струйных течениях Хорвата, собирая энергию атмосферных молний для питания дальних ретрансляторов.',
      en: 'Suspended above crushing lower cloud decks, the Volt-Ascendants anchored buoyant obsidian spires into Khorvath’s jet streams, harvesting continuous megavolt atmospheric discharges to power long-range subspace relays.',
    },
    discoveries: [
      { ru: 'Индиго-вихри, пульсирующие со строгой математической периодичностью', en: 'Persistent indigo vortex storms pulsing at mathematical intervals' },
      { ru: 'Подвесные токопроводящие шпили, устойчивые к кислотной коррозии', en: 'Suspended conductive spires immune to corrosive pressure' },
      { ru: 'Шестнадцатеричная модуляция молний вдоль экваториальных поясов', en: 'Hexadecimal lightning modulation along equatorial bands' },
    ],
    unlockRequirement: {
      type: 'xp',
      value: 450,
      label: { ru: 'Требуется 450 XP', en: 'Requires 450 XP' },
    },
    classifiedSignalId: 'SIG-217-K',
    classifiedDossier: {
      artifactName: { ru: 'Массив мегавольтных коллекторов', en: 'Megavolt Conduit Array' },
      anomalyIndex: { ru: 'Пик разряда 14.66 ГГц', en: '14.66 GHz Discharge Peak' },
      surfaceCoordinates: { ru: '04.18° с. ш. · Экваториальный глаз', en: '04.18° N · Equatorial Eye' },
      hiddenTruth: {
        ru: 'Штормы Хорвата не являются хаотичной погодой — молнии бьют синхронизированными пакетами, подзаряжая спящие маяки по всему сектору.',
        en: 'Khorvath’s lightning storms are not random weather—they fire in synchronized packets that recharge dormant deep-space beacons across the sector.',
      },
    },
  },
  {
    id: 'erebus-meridian',
    name: { ru: 'Меридиан Эреба', en: 'Erebus Meridian' },
    designation: 'EXO-990-E',
    sector: { ru: 'Край Змееносца', en: 'Ophiuchus Rim' },
    distanceLy: { ru: '8 320 св. лет', en: '8,320 ly' },
    imageUrl: '/src/assets/images/planet_erebus_meridian_1796912370931.jpg',
    accentHex: '#3B82F6',
    classification: { ru: 'Планета вечного терминатора', en: 'Tidally Locked Terminator World' },
    civilization: { ru: 'Сумеречная Стража', en: 'The Twilight Watch' },
    atmosphere: {
      ru: 'Разреженный кислород и аргон · Пояс вечного рассвета',
      en: 'Thin oxygen-argon · Perpetual dawn belt',
    },
    shortHistory: {
      ru: 'Одна сторона Меридиана Эреба пылает под немигающим бело-голубым светилом, а другая спит в вечной обсидиановой мерзлоте. Между ними тянется тонкая лента сумерек, где Сумеречная Стража возвела зеркальные обсерватории.',
      en: 'One face of Erebus Meridian burns under an unblinking blue-white star while the other sleeps in eternal obsidian frost. Between them lies a razor-thin twilight ribbon where the Twilight Watch erected mirror-glass observatories.',
    },
    discoveries: [
      { ru: 'Светящаяся голубая линия терминатора, заметная с межзвёздной дистанции', en: 'A luminous cyan-blue atmospheric terminator visible across space' },
      { ru: 'Обсидиановые купола обсерваторий, ориентированные на внегалактические пульсары', en: 'Obsidian mirror domes aligned to extragalactic pulsars' },
      { ru: 'Орбитальные причальные кольца, передающие координаты на простых частотах', en: 'Abandoned docking rings still broadcasting prime-filtered coordinates' },
    ],
    unlockRequirement: {
      type: 'xp',
      value: 750,
      label: { ru: 'Требуется 750 XP', en: 'Requires 750 XP' },
    },
    classifiedSignalId: 'SIG-382-E',
    classifiedDossier: {
      artifactName: { ru: 'Зеркало Меридианного Горизонта', en: 'Meridian Horizon Mirror' },
      anomalyIndex: { ru: 'Несущая частота 42.00 ГГц', en: '42.00 GHz Carrier Lock' },
      surfaceCoordinates: { ru: '00.00° с. ш. · 90.00° в. д. (Терминатор)', en: '00.00° N · 90.00° E (Terminator)' },
      hiddenTruth: {
        ru: 'Сумеречная Стража не погибла — их обсерватории рассчитали вектор отбытия за пределы картографированного края прямо к источнику Сигнала 999.',
        en: 'The Twilight Watch did not vanish—their observatories calibrated a departure vector pointing beyond the charted rim toward the source of Signal 999.',
      },
    },
  },
];

export const ARCHIVE_FILES: ArchiveFile[] = [
  {
    id: 'ARC-01',
    code: 'DOC-001 · HORIZON CHARTER',
    title: { ru: 'Устав запуска сети NOVA//UNKNOWN', en: 'Project NOVA//UNKNOWN Initialization Mandate' },
    category: 'Field Report',
    clearance: { ru: 'Уровень 1 · Открыто', en: 'Level 1 · Open' },
    dateRecorded: '2026-03-14',
    summary: {
      ru: 'Учредительная директива, создавшая распределённую сеть цифровых исследователей после приёма первой аномалии в созвездии Лебедя.',
      en: 'Founding directive establishing the distributed digital explorer network after the first anomalous Cygnus reception.',
    },
    content: [
      {
        ru: 'В 04:19 UTC станция дальнего прослушивания 07 зафиксировала упорядоченную нетепловую волну из сектора Рукав Лебедя на дистанции 1 420 световых лет.',
        en: 'At 04:19 UTC, Deep Listening Array Station 07 detected a structured non-thermal carrier wave originating 1,420 light-years away in the Cygnus Reach.',
      },
      {
        ru: 'В отличие от обычного радиошума пульсаров, сигнал содержал чёткие математические преобразования — сдвиги Цезаря, простые индексы и зеркальные алфавиты — явно рассчитанные на распознавание пытливым разумом.',
        en: 'Unlike random pulsar emissions, the signal exhibited clean mathematical shifts—Caesar offsets, prime intervals, and mirrored alphabets—designed specifically to be recognized by curious minds.',
      },
      {
        ru: 'Платформа NOVA//UNKNOWN была развёрнута как открытый аналитический интерфейс: каждый исследователь может расшифровывать перехваченные пакеты, изучать экзопланеты и восстанавливать историю пяти молчащих цивилизаций.',
        en: 'NOVA//UNKNOWN was commissioned as an open analytical interface: every explorer tasked with decoding incoming bursts, charting candidate exoplanets, and assembling the forgotten history of five silent civilizations.',
      },
    ],
    hiddenNote: {
      ru: 'Пометка на полях: «Они вещали не ради предупреждения. Они проверяли, кто их слышит».',
      en: 'Marginalia: "They did not broadcast to warn us. They broadcast to see who was listening."',
    },
    unlockCondition: {
      type: 'initial',
      label: { ru: 'Доступно на уровне допуска 1', en: 'Available at Clearance Level 1' },
    },
  },
  {
    id: 'ARC-02',
    code: 'LOG-012 · ARRAY CALIBRATION',
    title: { ru: 'Справочник по межзвёздным шифрам', en: 'Primer on Interstellar Cipher Taxonomies' },
    category: 'Artifact Study',
    clearance: { ru: 'Уровень 1 · Открыто', en: 'Level 1 · Open' },
    dateRecorded: '2026-04-02',
    summary: {
      ru: 'Криптографическое руководство по основным методам кодирования, встречающимся в пакетах дальнего космоса.',
      en: 'Cryptographic field guide summarizing recurring encoding schemes observed across deep-space telemetry packets.',
    },
    content: [
      {
        ru: 'В перехваченных секторах повторяются пять ключевых схем: моноалфавитные сдвиги (Цезарь), числовые индексы (1–33 / A1Z26), зеркальные подстановки (Атбаш), шестнадцатеричные байтовые потоки и полиалфавитные ключи Виженера.',
        en: 'Five primary encoding signatures recur across intercepted sectors: monoalphabetic shifts (Caesar), integer indexing (A1Z26), mirrored alphabets (Atbash), hexadecimal byte streams, and polyalphabetic Vigenère keys.',
      },
      {
        ru: 'Аналитикам рекомендуется сопоставлять расшифрованные слова с планетарной телеметрией — каждая фраза указывает либо на орбитальный ориентир, либо на скрытый уровень архива.',
        en: 'Analysts are advised to cross-reference decoded keywords against planetary telemetry—every recovered phrase points either to a physical orbital landmark or a deeper archive layer.',
      },
    ],
    hiddenNote: {
      ru: 'Примечание: единица не считается простым числом при фильтрации позиций.',
      en: 'Calibration note: Always check whether index 1 is treated as prime—it is not.',
    },
    unlockCondition: {
      type: 'initial',
      label: { ru: 'Доступно на уровне допуска 1', en: 'Available at Clearance Level 1' },
    },
  },
  {
    id: 'ARC-03',
    code: 'DOS-104 · PELAGIC MOON',
    title: { ru: 'Аномалия второго спутника Ваэлоры IX', en: 'Secondary Satellite Anomaly of Vaelora IX' },
    category: 'Classified Dossier',
    clearance: { ru: 'Уровень 2 · ДСП', en: 'Level 2 · Restricted' },
    dateRecorded: '2026-05-19',
    summary: {
      ru: 'Расшифрованные отчёты гидрофонов, связывающие биолюминесцентные течения Ваэлоры с искусственной полой луной.',
      en: 'Recovered hydrophone transcripts linking Vaelora’s bioluminescent trenches to an artificial hollow moon.',
    },
    content: [
      {
        ru: 'После успешной дешифровки SIG-014-K орбитальные гравиметры просканировали меньший внешний спутник Ваэлоры IX.',
        en: 'Following successful decryption of SIG-014-K, orbital gravimeters were re-tasked to scan Vaelora IX’s smaller outer satellite.',
      },
      {
        ru: 'Показания плотности выявили титаново-силикатную оболочку вокруг резонансного ядра из жидкого гелия. Каждые двенадцать часов спутник формирует стоячие волны в полуночном океане, синхронизируя подводные монолиты Хора.',
        en: 'Density readings indicate a titanium-silicate shell enclosing a resonant liquid-helium core. Every twelve hours, the moon induces standing wave patterns across Vaelora’s midnight oceans, synchronizing the Choir’s underwater monoliths.',
      },
    ],
    hiddenNote: {
      ru: 'Субаудио-слой: частота совпадает с первой гармоникой внешнего кольца Этельгарда.',
      en: 'Sub-audio overlay: Frequency matches the first harmonic of Aethelgard’s outer ring.',
    },
    relatedWorldId: 'vaelora-ix',
    unlockCondition: {
      type: 'signal',
      targetId: 'SIG-014-K',
      label: { ru: 'Расшифруйте сигнал SIG-014-K', en: 'Decode Signal SIG-014-K' },
    },
  },
  {
    id: 'ARC-04',
    code: 'LOG-208 · LATTICE MEMORY',
    title: { ru: 'Оптическое хранилище в кольцах Этельгарда', en: 'Optical Storage Inside Aethelgard’s Rings' },
    category: 'Intercepted Log',
    clearance: { ru: 'Уровень 2 · ДСП', en: 'Level 2 · Restricted' },
    dateRecorded: '2026-06-11',
    summary: {
      ru: 'Спектральный анализ, доказывающий, что пояс обломков Дрейфа Этельгарда функционирует как планетарный архив.',
      en: 'Spectral analysis proving Aethelgard Drift’s shattered debris ring operates as a planetary archive.',
    },
    content: [
      {
        ru: 'После выделения ключевого слова из сигнала SIG-049-A длиннофокусные спектрографы исследовали фиолетовые кристаллы на орбите Дрейфа Этельгарда.',
        en: 'After isolating the keyword from SIG-049-A, deep-focus spectrographs examined the violet crystal fragments orbiting Aethelgard Drift.',
      },
      {
        ru: 'Микротрещины внутри кристаллов вытравлены лазером в виде двоичных интерференционных матриц. Вместо гибели от катастрофы Хранители Решётки намеренно разобрали внешнюю кору, чтобы сохранить свою культуру в безвоздушном вакууме.',
        en: 'Micro-fractures inside each crystal are laser-etched with binary interference patterns. Rather than mourning a shattered planet, the Lattice Keepers intentionally dismantled their outer crust to preserve their knowledge in frictionless vacuum.',
      },
    ],
    hiddenNote: {
      ru: 'Расчётная ёмкость пояса B: 4.8 × 10²⁴ бит.',
      en: 'Estimated storage capacity across Ring Band B: 4.8 × 10²⁴ bits.',
    },
    relatedWorldId: 'aethelgard-drift',
    unlockCondition: {
      type: 'signal',
      targetId: 'SIG-049-A',
      label: { ru: 'Расшифруйте сигнал SIG-049-A', en: 'Decode Signal SIG-049-A' },
    },
  },
  {
    id: 'ARC-05',
    code: 'DOS-319 · THERMAL RIFT',
    title: { ru: 'Подлёдное пробуждение Талласии', en: 'Sub-Glacial Awakening Beneath Thalassia' },
    category: 'Classified Dossier',
    clearance: { ru: 'Уровень 3 · Секретно', en: 'Level 3 · Classified' },
    dateRecorded: '2026-07-28',
    summary: {
      ru: 'Экстренная телеметрия, вызванная тектоническим нагревом под метановыми льдами Талласии Бездны.',
      en: 'Emergency telemetry triggered by tectonic warming below Thalassia Abyss’s methane ice.',
    },
    content: [
      {
        ru: 'Расшифровка SIG-108-T совпала со скачком температуры на 14.8 кельвина вдоль разлома на 62° южной широты.',
        en: 'Decryption of SIG-108-T coincided with a 14.8-kelvin thermal surge along the 62° South fracture line.',
      },
      {
        ru: 'Глубинный радар зафиксировал колоссальные геометрические колонны, поднимающиеся со дна под ледяным щитом. Их реакторы не вышли из строя — они находились в криогенной спячке в ожидании внешнего гармонического сигнала пробуждения.',
        en: 'Deep-penetrating radar revealed colossal geometric pillars rising from the ocean floor beneath the ice sheet. Their internal reactors did not fail—they entered cryogenic hibernation while awaiting an external harmonic wake-up sequence.',
      },
    ],
    hiddenNote: {
      ru: 'Предупреждение: не направляйте немодулированные импульсы 9.10 ГГц во Впадину Персея.',
      en: 'Warning: Do not transmit unmodulated 9.10 GHz pulses toward Perseus Trench.',
    },
    relatedWorldId: 'thalassia-abyss',
    unlockCondition: {
      type: 'signal',
      targetId: 'SIG-108-T',
      label: { ru: 'Расшифруйте сигнал SIG-108-T', en: 'Decode Signal SIG-108-T' },
    },
  },
  {
    id: 'ARC-06',
    code: 'REP-442 · DAWN OBSERVATORY',
    title: { ru: 'Последний журнал Сумеречной Стражи', en: 'Final Log of the Twilight Watch' },
    category: 'Field Report',
    clearance: { ru: 'Уровень 4 · Совершенно секретно', en: 'Level 4 · Eyes Only' },
    dateRecorded: '2026-09-05',
    summary: {
      ru: 'Переведённая надпись, обнаруженная внутри экваториального зеркального купола на Меридиане Эреба.',
      en: 'Translated inscription recovered from the equatorial mirror dome on Erebus Meridian.',
    },
    content: [
      {
        ru: 'Когда сигнал SIG-382-E был подтверждён, лингвисты восстановили фрагмент текста на оправе Зеркала Меридианного Горизонта.',
        en: 'With SIG-382-E resolved, array linguists reconstructed the fragmentary inscription carved around the Meridian Horizon Mirror.',
      },
      {
        ru: 'Надпись описывает согласованный исход через пять секторов: когда орбиты пяти миров начали терять резонанс, цивилизации объединили свои акустические, оптические, криогенные и штормовые сети в единый направленный маяк.',
        en: 'It describes a coordinated exodus across five sectors: when their five worlds began drifting out of resonant alignment, the civilizations merged their acoustic, optical, cryo, and storm networks into a single directional beacon.',
      },
    ],
    hiddenNote: {
      ru: 'Координаты на внутренней линзе точно совпадают с пеленгом Сигнала 999.',
      en: 'Coordinates inscribed on the inner lens match Signal 999’s exact bearing.',
    },
    relatedWorldId: 'erebus-meridian',
    unlockCondition: {
      type: 'signal',
      targetId: 'SIG-382-E',
      label: { ru: 'Расшифруйте сигнал SIG-382-E', en: 'Decode Signal SIG-382-E' },
    },
  },
  {
    id: 'ARC-07',
    code: 'ART-501 · RELAY CONSENSUS',
    title: { ru: 'Отказоустойчивая логика трёх ретрансляторов', en: 'Fault-Tolerant Logic of the Three Relays' },
    category: 'Artifact Study',
    clearance: { ru: 'Уровень 3 · Секретно', en: 'Level 3 · Classified' },
    dateRecorded: '2026-10-18',
    summary: {
      ru: 'Технический разбор причины, по которой древние ретрансляторы намеренно встраивают ложь в диагностику.',
      en: 'Technical audit explaining why ancient deep-space relays deliberately embed falsehoods to verify analyst reasoning.',
    },
    content: [
      {
        ru: 'Решение задачи о трёх маяках-ретрансляторах показало защитный механизм древней сети: тройной фильтр логических противоречий.',
        en: 'Resolving the Three Beacon Relays puzzle demonstrated a recurring defense mechanism built into ancient relay nodes: triple-redundant contradiction gating.',
      },
      {
        ru: 'Заставляя два узла выдавать детерминированную ложь при одном истинном источнике, система отсекает автоматических сборщиков данных и открывает доступ только разумному анализу.',
        en: 'By forcing two nodes to output deterministic falsehoods while one preserves truth, the network prevents automated bots from harvesting coordinates—granting access only to sentient logic.',
      },
    ],
    hiddenNote: {
      ru: 'Подтверждённый правдивый узел: Ретранслятор Бета.',
      en: 'Verified truthful node: Relay Beta.',
    },
    unlockCondition: {
      type: 'puzzle',
      targetId: 'PUZ-03',
      label: { ru: 'Решите задачу: Три маяка-ретранслятора', en: 'Solve Puzzle: The Three Beacon Relays' },
    },
  },
  {
    id: 'ARC-08',
    code: 'OMEGA-999 · ORIGIN PROTOCOL',
    title: { ru: 'Схождение несущей волны Источника', en: 'The Origin Carrier Convergence' },
    category: 'Classified Dossier',
    clearance: { ru: 'Уровень 5 · Омега', en: 'Level 5 · Omega' },
    dateRecorded: '2026-12-01',
    summary: {
      ru: 'Высший синтез данных, объединяющий все пять миров и аномальную передачу Горизонта на частоте 42.00 ГГц.',
      en: 'Highest-clearance synthesis uniting all five worlds and the anomalous 42.00 GHz Horizon transmission.',
    },
    content: [
      {
        ru: 'Расшифровка BFDGVB ключом NOVA дала одно слово: ORIGIN (Источник).',
        en: 'Decrypting BFDGVB with the key NOVA revealed a single word: ORIGIN.',
      },
      {
        ru: 'Наложение телеметрии Ваэлоры IX, Дрейфа Этельгарда, Талласии Бездны, Шпиля Хорвата и Меридиана Эреба показало: это не разрозненные открытия. Каждая планета несёт одну пятую межзвёздного триангуляционного инструмента — и впервые за тысячелетия все пять векторов сошлись на вашем массиве.',
        en: 'Overlaying the telemetry from all five worlds reveals they are not isolated discoveries. Each world houses one fifth of an interstellar triangulation instrument—and for the first time in millennia, all five vectors are locked onto your array.',
      },
    ],
    hiddenNote: {
      ru: 'Статус: Схождение Горизонта завершено. Ваш позывной внесён в Реестр Омега.',
      en: 'Status: Horizon Convergence unlocked. Explorer callsign permanently inscribed in the Omega Registry.',
    },
    unlockCondition: {
      type: 'signal',
      targetId: 'SIG-999-X',
      label: { ru: 'Расшифруйте сигнал SIG-999-X', en: 'Decode Signal SIG-999-X' },
    },
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-first-contact',
    title: { ru: 'Первый контакт', en: 'First Contact' },
    description: {
      ru: 'Расшифруйте первый сигнал или завершите 1-ю главу кампании «Потерянный сигнал».',
      en: 'Decode your first signal or complete Chapter 1 of The Lost Signal.',
    },
    rare: false,
    isUnlocked: (p) => p.solvedSignals.length >= 1 || p.campaign.completedChapters.includes(1),
  },
  {
    id: 'ach-master-decoder',
    title: { ru: 'Мастер дешифровки', en: 'Master Decoder' },
    description: {
      ru: 'Расшифруйте все 6 неизвестных сигналов или решите все 8 задач в «Дешифраторе».',
      en: 'Decode all 6 Unknown Signals or solve every puzzle in the Mind Decoder.',
    },
    rare: true,
    isUnlocked: (p) =>
      p.solvedSignals.length >= SIGNALS.length || p.solvedPuzzles.length >= DECODER_PUZZLES.length,
  },
  {
    id: 'ach-secret-hunter',
    title: { ru: 'Охотник за тайнами', en: 'Secret Hunter' },
    description: {
      ru: 'Найдите скрытую улику в кампании и разблокируйте тайный вариант выбора.',
      en: 'Discover a hidden clue in the story campaign and unlock a secret choice.',
    },
    rare: true,
    isUnlocked: (p) =>
      p.campaign.flags.includes('found_secret_chip') ||
      p.campaign.flags.includes('secret_rift_key'),
  },
  {
    id: 'ach-lost-explorer',
    title: { ru: 'Затерянный исследователь', en: 'Lost Explorer' },
    description: {
      ru: 'Откройте и изучите все 5 Затерянных миров.',
      en: 'Unlock and inspect all 5 Lost Worlds.',
    },
    rare: true,
    isUnlocked: (p) => p.xp >= 750 && p.discoveredWorlds.length >= LOST_WORLDS.length,
  },
  {
    id: 'ach-truth-seeker',
    title: { ru: 'Искатель истины', en: 'Truth Seeker' },
    description: {
      ru: 'Соберите все 8 основных улик экспедиции «Гелиос-V» и раскройте судьбу экипажа.',
      en: 'Collect all 8 main Helios-V campaign evidence files and uncover the crew’s fate.',
    },
    rare: true,
    isUnlocked: (p) =>
      p.campaign.collectedEvidence.filter((id) => !id.startsWith('EV-SECRET')).length >= 8,
  },
  {
    id: 'ach-final-signal',
    title: { ru: 'Последний сигнал', en: 'The Final Signal' },
    description: {
      ru: 'Пройдите все 8 глав кампании «Потерянный сигнал» и достигните одной из концовок.',
      en: 'Complete all 8 chapters of The Lost Signal campaign and reach an ending.',
    },
    rare: true,
    isUnlocked: (p) =>
      p.campaign.completedChapters.length >= STORY_CHAPTERS.length &&
      p.campaign.unlockedEndings.length >= 1,
  },
  {
    id: 'ach-pattern-seeker',
    title: { ru: 'Искатель закономерностей', en: 'Pattern Seeker' },
    description: {
      ru: 'Решите 3 испытания в разделе «Дешифратор разума».',
      en: 'Solve 3 challenges inside the Mind Decoder.',
    },
    isUnlocked: (p) => p.solvedPuzzles.length >= 3,
  },
  {
    id: 'ach-archivist',
    title: { ru: 'Хранитель архива', en: 'Archive Custodian' },
    description: {
      ru: 'Рассекретьте и изучите минимум 5 файлов Секретного архива.',
      en: 'Declassify and open at least 5 Secret Archive files.',
    },
    isUnlocked: (p) => p.readArchives.length >= 5,
  },
  {
    id: 'ach-purist',
    title: { ru: 'Чистый аналитик', en: 'Unassisted Analyst' },
    description: {
      ru: 'Завершите не менее 4 миссий без единой подсказки.',
      en: 'Solve at least 4 missions without requesting any hints.',
    },
    isUnlocked: (p) =>
      p.solvedSignals.length + p.solvedPuzzles.length >= 4 &&
      p.usedHints.length === 0 &&
      p.campaign.campaignHintsUsed === 0,
  },
  {
    id: 'ach-omega',
    title: { ru: 'Криптарх Омега', en: 'Omega Cryptarch' },
    description: {
      ru: 'Откройте Секретную концовку «Схождение Источника» или наберите 1 750+ XP.',
      en: 'Unlock the Secret Convergence Ending or reach 1,750+ XP.',
    },
    rare: true,
    isUnlocked: (p) =>
      p.campaign.unlockedEndings.includes('convergence') ||
      p.campaign.unlockedEndings.includes('dawn') ||
      p.xp >= 1750,
  },
];
