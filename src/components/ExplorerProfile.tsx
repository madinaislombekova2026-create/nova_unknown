import {
  AlertTriangle,
  Award,
  Check,
  Edit3,
  Globe,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { STORY_CHAPTERS } from '../data/campaignData';
import {
  ACHIEVEMENTS,
  DECODER_PUZZLES,
  LOST_WORLDS,
  SIGNALS,
} from '../data/novaData';
import { UI } from '../data/uiStrings';
import { ExplorerProgress, Language, NavSection } from '../types/nova';
import {
  getExplorerRank,
  getLevelProgressPercent,
  getOverallCompletion,
  getUnlockedAchievementIds,
} from '../utils/progression';

interface ExplorerProfileProps {
  progress: ExplorerProgress;
  lang: Language;
  onChangeLanguage: (lang: Language) => void;
  onUpdateName: (name: string) => void;
  onToggleSound: () => void;
  onResetProgress: () => void;
  onNavigate: (section: NavSection) => void;
}

export function ExplorerProfile({
  progress,
  lang,
  onChangeLanguage,
  onUpdateName,
  onToggleSound,
  onResetProgress,
  onNavigate,
}: ExplorerProfileProps) {
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(progress.explorerName);
  const [showResetModal, setShowResetModal] = useState(false);

  const rank = getExplorerRank(progress.xp);
  const levelPercent = getLevelProgressPercent(progress.xp);
  const summary = getOverallCompletion(progress);
  const unlockedAchievementIds = getUnlockedAchievementIds(progress);

  const handleSaveName = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = nameDraft.trim();
    if (cleaned) {
      onUpdateName(cleaned.slice(0, 28));
    } else {
      setNameDraft(progress.explorerName);
    }
    setEditingName(false);
  };

  const confirmReset = () => {
    onResetProgress();
    setNameDraft(lang === 'ru' ? 'Исследователь-01' : 'Explorer-01');
    setShowResetModal(false);
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <div className="text-xs font-mono text-cyan-400">{UI.profile.kicker[lang]}</div>
          <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            {UI.profile.title[lang]}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">{UI.profile.subtitle[lang]}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Language Switcher */}
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/80 px-2 py-1 text-xs">
            <Globe className="h-3.5 w-3.5 text-cyan-400 ml-1" />
            <button
              type="button"
              onClick={() => onChangeLanguage('ru')}
              className={`rounded px-2 py-1 font-mono font-semibold transition-colors ${
                lang === 'ru' ? 'bg-cyan-500/25 text-cyan-200' : 'text-slate-400 hover:text-white'
              }`}
            >
              RU
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              className={`rounded px-2 py-1 font-mono font-semibold transition-colors ${
                lang === 'en' ? 'bg-cyan-500/25 text-cyan-200' : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50 transition-colors"
          >
            {progress.soundEnabled ? (
              <>
                <Volume2 className="h-4 w-4 text-cyan-400" />
                <span>{UI.profile.soundOn[lang]}</span>
              </>
            ) : (
              <>
                <VolumeX className="h-4 w-4 text-slate-400" />
                <span>{UI.profile.soundOff[lang]}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowResetModal(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-rose-500/35 bg-rose-950/30 px-3.5 py-2 text-xs font-medium text-rose-200 hover:bg-rose-900/40 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{UI.profile.resetBtn[lang]}</span>
          </button>
        </div>
      </div>

      {/* Identity & Rank */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 nova-glass rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="text-xs text-slate-400">{UI.profile.callsignLabel[lang]}</div>
              {editingName ? (
                <form onSubmit={handleSaveName} className="mt-2 flex items-center gap-2">
                  <input
                    type="text"
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    maxLength={28}
                    autoFocus
                    className="rounded-lg border border-cyan-400/60 bg-[#050812] px-3 py-1.5 font-display text-lg font-bold text-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 rounded-lg bg-cyan-400 px-3 py-1.5 text-xs font-semibold text-slate-950"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>{UI.profile.save[lang]}</span>
                  </button>
                </form>
              ) : (
                <div className="mt-1 flex items-center gap-3">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {progress.explorerName}
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setNameDraft(progress.explorerName);
                      setEditingName(true);
                    }}
                    className="rounded-md border border-slate-700/80 p-1.5 text-slate-400 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
                    aria-label="Edit explorer callsign"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
              <div className="mt-1 text-sm text-cyan-300">
                {UI.home.levelLabel[lang]} {rank.level} · {rank.title[lang]}
              </div>
            </div>

            <div className="text-right">
              <div className="text-xs text-slate-400">{UI.home.experiencePoints[lang]}</div>
              <div className="mt-1 font-mono text-3xl font-bold text-white">
                {progress.xp.toLocaleString(lang === 'ru' ? 'ru-RU' : 'en-US')}{' '}
                <span className="text-sm text-cyan-400">XP</span>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300">
                {rank.nextLevelXp !== null
                  ? `${UI.profile.nextRankAt[lang]} ${rank.nextLevelXp.toLocaleString(
                      lang === 'ru' ? 'ru-RU' : 'en-US'
                    )} XP`
                  : UI.profile.maxRank[lang]}
              </span>
              <span className="font-mono text-cyan-300">{levelPercent}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-all duration-300"
                style={{ width: `${levelPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Overall Survey */}
        <div className="lg:col-span-5 nova-glass rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">{UI.profile.overallSurvey[lang]}</span>
              <span className="font-mono text-2xl font-bold text-cyan-300">
                {summary.percent}%
              </span>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-cyan-400 transition-all duration-300"
                style={{ width: `${summary.percent}%` }}
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-800 pt-5 text-sm">
            <button
              type="button"
              onClick={() => onNavigate('campaign')}
              className="text-left hover:text-cyan-300 transition-colors"
            >
              <div className="text-xs text-slate-400">{UI.profile.campaignStat[lang]}</div>
              <div className="mt-0.5 font-mono text-lg font-semibold text-white">
                {summary.completedChapters} / {STORY_CHAPTERS.length}
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('signals')}
              className="text-left hover:text-cyan-300 transition-colors"
            >
              <div className="text-xs text-slate-400">{UI.profile.signalsStat[lang]}</div>
              <div className="mt-0.5 font-mono text-lg font-semibold text-white">
                {progress.solvedSignals.length} / {SIGNALS.length}
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('decoder')}
              className="text-left hover:text-cyan-300 transition-colors"
            >
              <div className="text-xs text-slate-400">{UI.profile.puzzlesStat[lang]}</div>
              <div className="mt-0.5 font-mono text-lg font-semibold text-white">
                {progress.solvedPuzzles.length} / {DECODER_PUZZLES.length}
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('worlds')}
              className="text-left hover:text-cyan-300 transition-colors"
            >
              <div className="text-xs text-slate-400">{UI.profile.worldsStat[lang]}</div>
              <div className="mt-0.5 font-mono text-lg font-semibold text-white">
                {summary.unlockedWorlds} / {LOST_WORLDS.length}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <section className="mt-10">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              {UI.profile.achievementsTitle[lang]}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              {UI.profile.achievementsCount[lang]} {unlockedAchievementIds.length}{' '}
              {UI.profile.ofLabel[lang]} {ACHIEVEMENTS.length}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = unlockedAchievementIds.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`rounded-xl border p-5 transition-colors ${
                  unlocked
                    ? ach.rare
                      ? 'nova-glass border-violet-400/50 bg-violet-950/15'
                      : 'nova-glass border-cyan-400/45 bg-cyan-950/15'
                    : 'border-slate-800/80 bg-[#070A14]/70 opacity-70'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Award
                    className={`h-5 w-5 ${
                      unlocked
                        ? ach.rare
                          ? 'text-violet-300'
                          : 'text-cyan-300'
                        : 'text-slate-600'
                    }`}
                  />
                  <span
                    className={`font-mono text-[11px] ${
                      unlocked ? 'text-emerald-400' : 'text-slate-500'
                    }`}
                  >
                    {unlocked
                      ? UI.profile.unlockedBadge[lang]
                      : ach.rare
                        ? UI.profile.rareBadge[lang]
                        : UI.profile.lockedBadge[lang]}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-sm font-semibold text-white">
                  {ach.title[lang]}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {ach.description[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reset Modal */}
      {showResetModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
        >
          <div className="nova-glass w-full max-w-md rounded-2xl border-rose-500/35 p-6 shadow-2xl">
            <div className="flex items-center gap-3 text-rose-300">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <h2 id="reset-modal-title" className="font-display text-xl font-bold text-white">
                {UI.profile.resetTitle[lang]}
              </h2>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {UI.profile.resetBody[lang]}
            </p>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800"
              >
                {UI.profile.cancel[lang]}
              </button>
              <button
                type="button"
                onClick={confirmReset}
                className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-500"
              >
                {UI.profile.confirmReset[lang]}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
