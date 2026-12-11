import { Difficulty, Language, PuzzleCategory } from '../types/nova';

export function t(text: { ru: string; en: string }, lang: Language): string {
  return text[lang];
}

export const DIFFICULTY_TEXT_MAP: Record<Difficulty, { ru: string; en: string }> = {
  Apprentice: { ru: 'Начальный', en: 'Apprentice' },
  Specialist: { ru: 'Специалист', en: 'Specialist' },
  Cryptarch: { ru: 'Криптарх', en: 'Cryptarch' },
  Abyssal: { ru: 'Бездна', en: 'Abyssal' },
};

export const CATEGORY_TEXT_MAP: Record<PuzzleCategory, { ru: string; en: string }> = {
  Sequence: { ru: 'Ряды', en: 'Sequence' },
  Logic: { ru: 'Логика', en: 'Logic' },
  Cipher: { ru: 'Шифры', en: 'Cipher' },
  Pattern: { ru: 'Узоры', en: 'Pattern' },
  Analysis: { ru: 'Анализ', en: 'Analysis' },
};

export const UI = {
  nav: {
    overview: { ru: 'Обзор', en: 'Overview' },
    campaign: { ru: 'Кампания', en: 'Campaign' },
    daily: { ru: 'Ежедневные', en: 'Daily' },
    signals: { ru: 'Сигналы', en: 'Signals' },
    decoder: { ru: 'Дешифратор', en: 'Decoder' },
    worlds: { ru: 'Миры', en: 'Worlds' },
    archive: { ru: 'Архив', en: 'Archive' },
    levelShort: { ru: 'Ур.', en: 'Lv.' },
    active: { ru: 'Активно', en: 'Active' },
  },
  home: {
    networkTag: {
      ru: 'Интерактивная вселенная дальнего космоса',
      en: 'Interactive Deep-Space Universe',
    },
    overallProgress: { ru: 'Общий прогресс', en: 'Survey Completion' },
    heroSlogan: { ru: 'ENTER THE UNKNOWN', en: 'ENTER THE UNKNOWN' },
    heroTitle: { ru: 'NOVA//UNKNOWN', en: 'NOVA//UNKNOWN' },
    heroSubtitle: {
      ru: 'Интерактивная научно-фантастическая игра, где каждое решение меняет историю.',
      en: 'An interactive sci-fi mystery game where every decision shapes the story.',
    },
    mainGameLabel: {
      ru: 'Основная игра · THE LOST SIGNAL',
      en: 'Main Game · THE LOST SIGNAL',
    },
    startExploring: { ru: 'ЗАПУСТИТЬ THE LOST SIGNAL', en: 'PLAY THE LOST SIGNAL' },
    playStory: { ru: 'ОТКРЫТЬ THE LOST SIGNAL', en: 'ENTER THE LOST SIGNAL' },
    continueWhereStopped: {
      ru: 'Продолжить с прошлого места',
      en: 'Continue Where You Stopped',
    },
    explorerRank: { ru: 'Ранг исследователя', en: 'Explorer Rank' },
    levelLabel: { ru: 'Уровень', en: 'Level' },
    experiencePoints: { ru: 'Очки опыта', en: 'Experience Points' },
    rankAdvancement: {
      ru: 'Прогресс до следующего уровня',
      en: 'Rank Advancement',
    },
    featuredBannerKicker: {
      ru: 'Основная сюжетная игра · 8 глав · ИИ ECHO',
      en: 'Main Story Game · 8 Chapters · ECHO AI',
    },
    featuredBannerTitle: {
      ru: 'THE LOST SIGNAL — Потерянный сигнал',
      en: 'THE LOST SIGNAL',
    },
    featuredBannerDesc: {
      ru: 'Расследуйте исчезновение экспедиции «Гелиос-V», ведите диалоги с сущностью ECHO, открывайте скрытые комнаты и 5 концовок — включая тайные финалы.',
      en: 'Investigate the vanished Helios-V expedition, converse with the digital entity ECHO, uncover secret chambers, and reach 5 endings—including hidden secrets.',
    },
    featuredChapterCount: { ru: 'глав пройдено', en: 'chapters cleared' },
    dailyBannerTitle: { ru: 'Ежедневные задания', en: 'Daily Missions' },
    dailyBannerDesc: {
      ru: 'Обновляемые каждые сутки шифры и задачи за дополнительный опыт.',
      en: 'Rotating daily challenges for bonus experience points.',
    },
    sectorsTitle: { ru: 'Секторы исследования', en: 'Exploration Sectors' },
    sectorsSubtitle: {
      ru: 'Выберите модуль для сюжетной кампании, расшифровки сигналов, головоломок или изучения планет.',
      en: 'Select a sector to play the story campaign, decode signals, solve puzzles, or inspect planetary dossiers.',
    },
    openProfile: {
      ru: 'Открыть профиль исследователя →',
      en: 'View Explorer Profile →',
    },
    openSection: { ru: 'Открыть раздел', en: 'Open Sector' },
  },
  profile: {
    kicker: {
      ru: 'Личное дело · Локальное сохранение активно',
      en: 'Personnel Record · Local Persistence Active',
    },
    title: { ru: 'Профиль исследователя', en: 'Explorer Profile' },
    subtitle: {
      ru: 'Отслеживайте ваш ранг, очки опыта, прогресс кампании, достижения и настройки языка и звука.',
      en: 'Review your rank, experience points, campaign progress, achievements, and audio/language settings.',
    },
    soundOn: { ru: 'Звук: Вкл', en: 'Audio FX: On' },
    soundOff: { ru: 'Звук: Выкл', en: 'Audio FX: Off' },
    resetBtn: { ru: 'Сбросить прогресс', en: 'Reset Progress' },
    callsignLabel: { ru: 'Позывной исследователя', en: 'Explorer Callsign' },
    save: { ru: 'Сохранить', en: 'Save' },
    nextRankAt: { ru: 'Следующий ранг на', en: 'Next Rank at' },
    maxRank: { ru: 'Достигнут максимальный ранг', en: 'Maximum Rank Achieved' },
    overallSurvey: {
      ru: 'Общий прогресс исследования',
      en: 'Overall Survey Completion',
    },
    signalsStat: { ru: 'Сигналы', en: 'Signals Decoded' },
    puzzlesStat: { ru: 'Головоломки', en: 'Puzzles Solved' },
    worldsStat: { ru: 'Открыто миров', en: 'Worlds Unlocked' },
    campaignStat: { ru: 'Главы сюжета', en: 'Story Chapters' },
    achievementsTitle: {
      ru: 'Достижения исследователя',
      en: 'Explorer Achievements',
    },
    achievementsCount: { ru: 'Открыто', en: 'Unlocked' },
    ofLabel: { ru: 'из', en: 'of' },
    unlockedBadge: { ru: '✓ Открыто', en: '✓ Unlocked' },
    lockedBadge: { ru: 'Закрыто', en: 'Locked' },
    rareBadge: { ru: 'Редкое', en: 'Rare' },
    resetTitle: {
      ru: 'Сбросить весь прогресс?',
      en: 'Reset All Explorer Progress?',
    },
    resetBody: {
      ru: 'Это действие навсегда удалит прогресс сюжетной кампании, собранные улики, сигналы, головоломки, достижения и накопленный опыт из памяти браузера.',
      en: 'This will permanently erase your story campaign progress, collected evidence, decoded signals, solved puzzles, achievements, and XP from local storage.',
    },
    cancel: { ru: 'Отмена', en: 'Cancel' },
    confirmReset: { ru: 'Подтвердить сброс', en: 'Confirm Reset' },
  },
  footer: {
    tagline: {
      ru: 'Архив космических тайн',
      en: 'Deep-Space Mystery Archive',
    },
  },
};
