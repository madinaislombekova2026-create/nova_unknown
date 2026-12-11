import { AlertCircle, CalendarClock, CheckCircle2, HelpCircle, Send, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { getDailyMissionsForDate } from '../data/campaignData';
import { DailyMission, ExplorerProgress, Language } from '../types/nova';
import { getTodayDateKey, isAnswerMatch } from '../utils/progression';

interface DailyMissionsProps {
  progress: ExplorerProgress;
  lang: Language;
  onCompleteDaily: (mission: DailyMission) => void;
}

function getTimeUntilMidnight(): string {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const diff = Math.max(0, midnight.getTime() - now.getTime());
  const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
  const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
  const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

export function DailyMissions({ progress, lang, onCompleteDaily }: DailyMissionsProps) {
  const todayKey = getTodayDateKey();
  const missions = useMemo(() => getDailyMissionsForDate(todayKey), [todayKey]);

  const [countdown, setCountdown] = useState(getTimeUntilMidnight);
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [justCompletedId, setJustCompletedId] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(getTimeUntilMidnight()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const completedToday = progress.daily.dateKey === todayKey ? progress.daily.completedIds : [];

  const handleSubmit = (e: FormEvent, mission: DailyMission) => {
    e.preventDefault();
    if (completedToday.includes(mission.id)) return;

    const val = (inputs[mission.id] || '').trim();
    if (!val) {
      setErrors((prev) => ({
        ...prev,
        [mission.id]:
          lang === 'ru' ? 'Введите или выберите ответ.' : 'Enter or select an answer first.',
      }));
      return;
    }

    if (isAnswerMatch(val, mission.acceptedAnswers)) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[mission.id];
        return next;
      });
      setJustCompletedId(mission.id);
      onCompleteDaily(mission);
      window.setTimeout(() => setJustCompletedId(null), 1600);
    } else {
      setErrors((prev) => ({
        ...prev,
        [mission.id]:
          lang === 'ru'
            ? 'Ответ неверный. Проверьте подсказку и попробуйте снова.'
            : 'Incorrect answer. Check the hint and try again.',
      }));
    }
  };

  const categoryLabel = (cat: DailyMission['category']) => {
    if (lang === 'ru') {
      return cat === 'Cipher' ? 'Шифр' : cat === 'Sequence' ? 'Ряд' : 'Логика';
    }
    return cat;
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <div className="text-xs font-mono text-cyan-400">
            {lang === 'ru'
              ? `Ротация ${todayKey} · Выполнено ${completedToday.length} из ${missions.length}`
              : `Rotation ${todayKey} · ${completedToday.length} of ${missions.length} Completed`}
          </div>
          <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            {lang === 'ru' ? 'Ежедневные задания' : 'Daily Missions'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            {lang === 'ru'
              ? 'Каждый день массив генерирует три оперативные задачи. Награда за каждую миссию выдаётся один раз в сутки.'
              : 'Every day the array rotates three operational challenges. Each reward can be claimed once per daily cycle.'}
          </p>
        </div>

        <div className="nova-glass flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-xs font-mono text-slate-200">
          <CalendarClock className="h-4 w-4 text-cyan-400" />
          <span>{lang === 'ru' ? 'Обновление через:' : 'Next reset in:'}</span>
          <span className="text-cyan-300 font-semibold">{countdown}</span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {missions.map((mission) => {
          const isDone = completedToday.includes(mission.id);
          const isCelebrating = justCompletedId === mission.id;
          const hintOpen = Boolean(revealedHints[mission.id]);
          const errorMsg = errors[mission.id];

          return (
            <motion.div
              key={mission.id}
              animate={isCelebrating ? { scale: [1, 1.02, 1] } : {}}
              transition={{ duration: 0.35 }}
              className={`nova-glass flex flex-col justify-between rounded-2xl p-6 ${
                isDone ? 'border-emerald-500/40 bg-emerald-950/10' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-cyan-300">
                    {mission.id} · {categoryLabel(mission.category)}
                  </span>
                  <span className={isDone ? 'text-emerald-400' : 'text-violet-300'}>
                    {isDone
                      ? lang === 'ru'
                        ? '✓ Награда получена'
                        : '✓ Reward Claimed'
                      : `+${mission.xpReward} XP`}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-xl font-bold text-white">
                  {mission.title[lang]}
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {mission.prompt[lang]}
                </p>

                {mission.payload && (
                  <div className="mt-4 rounded-xl border border-cyan-500/20 bg-[#050812] px-4 py-3 font-mono text-base font-semibold text-cyan-200 text-center">
                    {mission.payload}
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-3">
                {isDone ? (
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-950/30 px-4 py-3 text-xs font-medium text-emerald-200">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>
                      {lang === 'ru'
                        ? `Задание выполнено (+${mission.xpReward} XP начислено)`
                        : `Completed (+${mission.xpReward} XP awarded)`}
                    </span>
                  </div>
                ) : (
                  <form onSubmit={(e) => handleSubmit(e, mission)} className="space-y-3">
                    {mission.options ? (
                      <div className="space-y-2">
                        {mission.options.map((opt) => {
                          const selected = inputs[mission.id] === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                setInputs((prev) => ({ ...prev, [mission.id]: opt.id }))
                              }
                              className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                                selected
                                  ? 'border-cyan-400 bg-cyan-500/15 text-white'
                                  : 'border-slate-800 bg-[#050812] text-slate-300 hover:border-slate-600'
                              }`}
                            >
                              {opt.label[lang]}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <input
                        type="text"
                        value={inputs[mission.id] || ''}
                        onChange={(e) =>
                          setInputs((prev) => ({ ...prev, [mission.id]: e.target.value }))
                        }
                        placeholder={lang === 'ru' ? 'Введите ответ...' : 'Enter answer...'}
                        className="w-full rounded-xl border border-slate-700 bg-[#050812] px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                      />
                    )}

                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="submit"
                        className="nova-glow-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-xs font-semibold text-slate-950"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>{lang === 'ru' ? 'Проверить' : 'Submit'}</span>
                      </button>

                      {!hintOpen && (
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedHints((prev) => ({ ...prev, [mission.id]: true }))
                          }
                          className="inline-flex items-center gap-1.5 text-xs text-violet-300 hover:text-violet-200"
                        >
                          <HelpCircle className="h-3.5 w-3.5" />
                          <span>{lang === 'ru' ? 'Подсказка' : 'Hint'}</span>
                        </button>
                      )}
                    </div>

                    {errorMsg && (
                      <div className="flex items-center gap-2 rounded-lg border border-rose-500/35 bg-rose-950/30 px-3 py-2 text-xs text-rose-200">
                        <AlertCircle className="h-3.5 w-3.5 text-rose-400 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    {hintOpen && (
                      <div className="rounded-lg border border-violet-500/30 bg-violet-950/25 px-3 py-2 text-xs text-violet-100">
                        {mission.hint[lang]}
                      </div>
                    )}
                  </form>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {completedToday.length === missions.length && (
        <div className="mt-8 nova-glass flex items-center justify-center gap-3 rounded-2xl border-emerald-500/40 p-5 text-sm text-emerald-200">
          <Sparkles className="h-5 w-5 text-emerald-400 shrink-0" />
          <span>
            {lang === 'ru'
              ? 'Все ежедневные задания на сегодня выполнены! Новые испытания появятся после полуночи.'
              : 'All daily missions for today are complete! Fresh challenges rotate after midnight.'}
          </span>
        </div>
      )}
    </div>
  );
}
