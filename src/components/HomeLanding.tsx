import {
  ArrowRight,
  CalendarClock,
  Compass,
  Cpu,
  FileLock2,
  GitBranch,
  Radio,
  RotateCcw,
} from 'lucide-react';
import { motion } from 'motion/react';
import { getDailyMissionsForDate, STORY_CHAPTERS } from '../data/campaignData';
import {
  ARCHIVE_FILES,
  DECODER_PUZZLES,
  HERO_SPACE_IMAGE,
  LOST_WORLDS,
  SIGNALS,
} from '../data/novaData';
import { UI } from '../data/uiStrings';
import { ExplorerProgress, Language, NavSection } from '../types/nova';
import {
  getExplorerRank,
  getLevelProgressPercent,
  getOverallCompletion,
  getTodayDateKey,
} from '../utils/progression';
import { NovaLogoMark } from './Navbar';

interface HomeLandingProps {
  progress: ExplorerProgress;
  lang: Language;
  onChangeLanguage: (lang: Language) => void;
  onNavigate: (section: NavSection) => void;
  hasPreviousSession: boolean;
}

export function HomeLanding({
  progress,
  lang,
  onChangeLanguage,
  onNavigate,
  hasPreviousSession,
}: HomeLandingProps) {
  const rank = getExplorerRank(progress.xp);
  const levelPercent = getLevelProgressPercent(progress.xp);
  const summary = getOverallCompletion(progress);

  const todayKey = getTodayDateKey();
  const dailyMissions = getDailyMissionsForDate(todayKey);
  const dailyCompleted =
    progress.daily.dateKey === todayKey ? progress.daily.completedIds.length : 0;

  const modules: {
    id: NavSection;
    title: string;
    description: string;
    metric: string;
    icon: typeof Radio;
    accentClass: string;
  }[] = [
    {
      id: 'signals',
      title: lang === 'ru' ? 'Неизвестные сигналы' : 'Unknown Signals',
      description:
        lang === 'ru'
          ? 'Перехватывайте зашифрованные передачи из дальних секторов и раскрывайте их смысл.'
          : 'Intercept encrypted transmissions from distant sectors and decrypt their hidden payloads.',
      metric: `${progress.solvedSignals.length} / ${SIGNALS.length}`,
      icon: Radio,
      accentClass: 'text-cyan-400',
    },
    {
      id: 'decoder',
      title: lang === 'ru' ? 'Дешифратор разума' : 'Mind Decoder',
      description:
        lang === 'ru'
          ? 'Решайте числовые ряды, логические реле, матрицы узоров и кодовые замки.'
          : 'Solve sequence matrices, logic relays, pattern grids, and cipher locks.',
      metric: `${progress.solvedPuzzles.length} / ${DECODER_PUZZLES.length}`,
      icon: Cpu,
      accentClass: 'text-blue-400',
    },
    {
      id: 'worlds',
      title: lang === 'ru' ? 'Затерянные миры' : 'Lost Worlds',
      description:
        lang === 'ru'
          ? 'Изучайте пять загадочных экзопланет, исчезнувшие цивилизации и орбитальные тайны.'
          : 'Survey five anomalous exoplanets, vanished civilizations, and orbital secrets.',
      metric: `${summary.unlockedWorlds} / ${LOST_WORLDS.length}`,
      icon: Compass,
      accentClass: 'text-violet-400',
    },
    {
      id: 'archive',
      title: lang === 'ru' ? 'Секретный архив' : 'Secret Archive',
      description:
        lang === 'ru'
          ? 'Читайте рассекреченные досье и открывайте закрытые отчёты по мере роста уровня.'
          : 'Read declassified dossiers and unlock restricted reports as your clearance rises.',
      metric: `${summary.unlockedArchives} / ${ARCHIVE_FILES.length}`,
      icon: FileLock2,
      accentClass: 'text-cyan-300',
    },
  ];

  const continueTarget: NavSection =
    progress.lastSection && progress.lastSection !== 'home' ? progress.lastSection : 'campaign';

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      {/* Hero Showcase */}
      <section className="relative overflow-hidden rounded-2xl border border-cyan-500/25 bg-[#070B16] shadow-[0_0_60px_-20px_rgba(34,211,238,0.28)]">
        <div className="relative min-h-[500px] sm:min-h-[550px] flex flex-col justify-between p-6 sm:p-12 lg:p-14">
          <img
            src={HERO_SPACE_IMAGE}
            alt="Deep-space orbital observatory"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#05070D]/95 via-[#060B18]/85 to-[#070B1A]/45"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-transparent to-[#05070D]/45"
            aria-hidden="true"
          />

          {/* Ambient Futuristic Orbital Emblem (Right side desktop glow) */}
          <div
            className="pointer-events-none absolute -right-24 top-1/2 hidden -translate-y-1/2 lg:block opacity-35"
            aria-hidden="true"
          >
            <svg width="420" height="420" viewBox="0 0 420 420" fill="none">
              <circle
                cx="210"
                cy="210"
                r="175"
                stroke="#22D3EE"
                strokeOpacity="0.25"
                strokeDasharray="6 10"
              />
              <circle
                cx="210"
                cy="210"
                r="128"
                stroke="#8B5CF6"
                strokeOpacity="0.35"
              />
              <polygon
                points="210,55 344,132.5 344,287.5 210,365 76,287.5 76,132.5"
                stroke="#3B82F6"
                strokeOpacity="0.3"
                strokeWidth="1.5"
              />
              <circle cx="210" cy="210" r="14" fill="#22D3EE" fillOpacity="0.28" />
            </svg>
          </div>

          {/* Top Hero Bar + Language Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <NovaLogoMark />
              <span className="font-mono text-xs tracking-wider text-cyan-300">
                {UI.home.mainGameLabel[lang]}
              </span>
              <span className="hidden sm:inline text-slate-600" aria-hidden="true">·</span>
              <span className="hidden sm:inline font-mono text-xs text-slate-400">
                {UI.home.networkTag[lang]}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="font-mono text-xs text-slate-300">
                {UI.home.overallProgress[lang]}{' '}
                <span className="text-cyan-300 font-semibold">{summary.percent}%</span>
              </div>

              {/* Preserved Language Switcher */}
              <div
                className="flex items-center rounded-lg border border-slate-700/80 bg-slate-950/80 p-0.5"
                role="group"
                aria-label="Language switcher"
              >
                <button
                  type="button"
                  onClick={() => onChangeLanguage('ru')}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                    lang === 'ru'
                      ? 'bg-cyan-500/25 text-cyan-200'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  RU
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLanguage('en')}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                    lang === 'en'
                      ? 'bg-cyan-500/25 text-cyan-200'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </motion.div>

          {/* Hero Heading, Slogan & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 my-10 max-w-3xl"
          >
            <div className="font-mono text-xs sm:text-sm font-semibold tracking-[0.34em] text-cyan-300 uppercase">
              {UI.home.heroSlogan[lang]}
            </div>

            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl leading-[1.03]">
              NOVA
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                //
              </span>
              UNKNOWN
            </h1>

            <p className="mt-5 max-w-2xl text-base text-slate-200 sm:text-xl leading-relaxed font-medium">
              {UI.home.heroSubtitle[lang]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('campaign')}
                className="nova-glow-btn inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-7 py-4 font-display text-sm font-bold tracking-wider text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span>{UI.home.startExploring[lang]}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              {hasPreviousSession && (
                <button
                  type="button"
                  onClick={() => onNavigate(continueTarget)}
                  className="inline-flex items-center gap-2.5 rounded-xl border border-cyan-400/35 bg-slate-900/75 px-5 py-4 text-sm font-medium text-cyan-100 backdrop-blur-md transition-colors hover:border-cyan-300/60 hover:bg-slate-800/80"
                >
                  <RotateCcw className="h-4 w-4 text-cyan-400" />
                  <span>{UI.home.continueWhereStopped[lang]}</span>
                </button>
              )}
            </div>
          </motion.div>

          {/* Explorer Level & Progress Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 grid grid-cols-1 gap-4 border-t border-slate-700/50 pt-6 sm:grid-cols-3 lg:grid-cols-4 items-center"
          >
            <div>
              <div className="text-xs text-slate-400">{UI.home.explorerRank[lang]}</div>
              <div className="mt-1 font-display text-lg font-semibold text-white">
                {UI.home.levelLabel[lang]} {rank.level} · {rank.title[lang]}
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-400">{UI.home.experiencePoints[lang]}</div>
              <div className="mt-1 font-mono text-lg font-semibold text-cyan-300">
                {progress.xp.toLocaleString(lang === 'ru' ? 'ru-RU' : 'en-US')} XP
                {rank.nextLevelXp !== null && (
                  <span className="ml-2 text-xs font-normal text-slate-400">
                    / {rank.nextLevelXp.toLocaleString(lang === 'ru' ? 'ru-RU' : 'en-US')}
                  </span>
                )}
              </div>
            </div>

            <div className="sm:col-span-1 lg:col-span-2">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>{UI.home.rankAdvancement[lang]}</span>
                <span className="font-mono text-cyan-300">{levelPercent}%</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-all duration-300"
                  style={{ width: `${levelPercent}%` }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Story Campaign + Daily Missions Row */}
      <section className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <button
          type="button"
          onClick={() => onNavigate('campaign')}
          className="lg:col-span-8 nova-glass nova-glass-hover group rounded-2xl border-cyan-400/35 p-6 sm:p-7 text-left flex flex-col justify-between"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="inline-flex items-center gap-2 text-cyan-300">
                <GitBranch className="h-4 w-4" />
                <span>{UI.home.featuredBannerKicker[lang]}</span>
              </span>
              <span className="text-emerald-300">
                {progress.campaign.completedChapters.length} / {STORY_CHAPTERS.length}{' '}
                {UI.home.featuredChapterCount[lang]}
              </span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-white group-hover:text-cyan-200 transition-colors">
              {UI.home.featuredBannerTitle[lang]}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {UI.home.featuredBannerDesc[lang]}
            </p>
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-cyan-300">
            <span>{UI.home.playStory[lang]}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('daily')}
          className="lg:col-span-4 nova-glass nova-glass-hover group rounded-2xl border-violet-500/30 p-6 sm:p-7 text-left flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 text-violet-300">
                <CalendarClock className="h-4 w-4" />
                <span>{todayKey}</span>
              </span>
              <span className="text-cyan-300">
                {dailyCompleted} / {dailyMissions.length}
              </span>
            </div>
            <h2 className="mt-3 font-display text-xl font-bold text-white group-hover:text-violet-200 transition-colors">
              {UI.home.dailyBannerTitle[lang]}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {UI.home.dailyBannerDesc[lang]}
            </p>
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-violet-300">
            <span>{UI.home.openSection[lang]}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </button>
      </section>

      {/* Exploration Sectors */}
      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              {UI.home.sectorsTitle[lang]}
            </h2>
            <p className="mt-1 text-sm text-slate-400">{UI.home.sectorsSubtitle[lang]}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
          >
            {UI.home.openProfile[lang]}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="nova-glass nova-glass-hover group flex flex-col justify-between rounded-xl p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className={`h-5 w-5 ${mod.accentClass}`} />
                    <span className="font-mono text-xs text-slate-400">{mod.metric}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-white group-hover:text-cyan-200 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{mod.description}</p>
                </div>

                <div className="mt-6 flex items-center gap-2 text-xs font-medium text-cyan-300">
                  <span>{UI.home.openSection[lang]}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
