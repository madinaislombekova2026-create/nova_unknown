import { AlertCircle, CheckCircle2, HelpCircle, Radio, Send, Sparkles } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { SIGNALS } from '../data/novaData';
import { DIFFICULTY_TEXT_MAP } from '../data/uiStrings';
import {
  Difficulty,
  ExplorerProgress,
  Language,
  NavSection,
  SignalTransmission,
} from '../types/nova';
import { isAnswerMatch } from '../utils/progression';
import { CipherToolkit } from './CipherToolkit';

interface UnknownSignalsProps {
  progress: ExplorerProgress;
  lang: Language;
  onSolveSignal: (signal: SignalTransmission) => void;
  onUseHint: (itemId: string) => void;
  onNavigate: (section: NavSection) => void;
}

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  Apprentice: 'text-cyan-300',
  Specialist: 'text-blue-300',
  Cryptarch: 'text-violet-300',
  Abyssal: 'text-amber-300',
};

function SignalWaveform({ solved }: { solved: boolean }) {
  const heights = [28, 52, 34, 78, 44, 90, 62, 38, 84, 48, 70, 32, 60, 42, 76, 36];
  return (
    <div className="flex h-10 items-end gap-1" aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          className={`w-1.5 rounded-sm transition-colors duration-300 ${
            solved ? 'bg-emerald-400/70' : 'bg-cyan-400/60'
          }`}
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}

export function UnknownSignals({
  progress,
  lang,
  onSolveSignal,
  onUseHint,
  onNavigate,
}: UnknownSignalsProps) {
  const [filter, setFilter] = useState<'all' | 'pending' | 'solved'>('all');
  const [selectedId, setSelectedId] = useState<string>(SIGNALS[0].id);
  const [answerInput, setAnswerInput] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const filteredSignals = useMemo(() => {
    return SIGNALS.filter((sig) => {
      const solved = progress.solvedSignals.includes(sig.id);
      if (filter === 'pending') return !solved;
      if (filter === 'solved') return solved;
      return true;
    });
  }, [filter, progress.solvedSignals]);

  const activeSignal =
    SIGNALS.find((s) => s.id === selectedId) || filteredSignals[0] || SIGNALS[0];

  const isSolved = progress.solvedSignals.includes(activeSignal.id);
  const hintRevealed = progress.usedHints.includes(activeSignal.id) || isSolved;

  const handleSelectSignal = (id: string) => {
    setSelectedId(id);
    setAnswerInput('');
    setFeedback(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isSolved || isScanning) return;
    if (!answerInput.trim()) {
      setFeedback({
        type: 'error',
        text:
          lang === 'ru'
            ? 'Введите расшифрованный текст перед отправкой.'
            : 'Enter a decoded phrase before transmitting.',
      });
      return;
    }

    setIsScanning(true);
    setFeedback(null);

    window.setTimeout(() => {
      setIsScanning(false);
      if (isAnswerMatch(answerInput, activeSignal.acceptedAnswers)) {
        onSolveSignal(activeSignal);
        setFeedback({
          type: 'success',
          text:
            lang === 'ru'
              ? `Передача подтверждена. Начислено +${activeSignal.xpReward} XP.`
              : `Transmission verified. +${activeSignal.xpReward} XP awarded.`,
        });
      } else {
        setFeedback({
          type: 'error',
          text:
            lang === 'ru'
              ? 'Контрольная сумма не совпала. Проверьте метод шифрования или откройте подсказку.'
              : 'Checksum mismatch. Review the cipher method or request a hint.',
        });
      }
    }, 380);
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <div className="text-xs font-mono text-cyan-400">
            {lang === 'ru'
              ? `Массив дальнего космоса · Расшифровано ${progress.solvedSignals.length} из ${SIGNALS.length}`
              : `Deep-Space Array · ${progress.solvedSignals.length} of ${SIGNALS.length} Decoded`}
          </div>
          <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            {lang === 'ru' ? 'Неизвестные сигналы' : 'Unknown Signals'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            {lang === 'ru'
              ? 'Выберите перехваченную передачу из журнала, изучите её шифр и отправьте расшифрованное послание, чтобы получить опыт и открыть секретные архивы.'
              : 'Select an intercepted transmission from the deep-space log, inspect its cipher signature, and submit the decoded message to earn XP and declassify archives.'}
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/80 p-1">
          {(
            [
              { id: 'all', label: lang === 'ru' ? 'Все сигналы' : 'All Signals' },
              { id: 'pending', label: lang === 'ru' ? 'Активные' : 'Pending' },
              { id: 'solved', label: lang === 'ru' ? 'Расшифрованы' : 'Decoded' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                filter === tab.id
                  ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <CipherToolkit lang={lang} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 space-y-3">
          {filteredSignals.length === 0 ? (
            <div className="nova-glass rounded-xl p-6 text-center text-sm text-slate-400">
              {lang === 'ru'
                ? 'В этой категории пока нет сигналов. Переключите фильтр.'
                : 'No transmissions match this filter. Switch tabs to view all signals.'}
            </div>
          ) : (
            filteredSignals.map((sig) => {
              const solved = progress.solvedSignals.includes(sig.id);
              const selected = sig.id === activeSignal.id;
              return (
                <button
                  key={sig.id}
                  type="button"
                  onClick={() => handleSelectSignal(sig.id)}
                  className={`w-full rounded-xl p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    selected
                      ? 'nova-glass border-cyan-400/60 shadow-[0_0_24px_-6px_rgba(34,211,238,0.28)]'
                      : 'nova-glass nova-glass-hover opacity-90 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-cyan-300 font-medium">{sig.id}</span>
                    <span className={solved ? 'text-emerald-400' : DIFFICULTY_STYLES[sig.difficulty]}>
                      {solved
                        ? lang === 'ru'
                          ? '✓ Расшифрован'
                          : '✓ Decoded'
                        : DIFFICULTY_TEXT_MAP[sig.difficulty][lang]}
                    </span>
                  </div>

                  <div className="mt-2 font-display text-lg font-semibold text-white">
                    {sig.designation[lang]}
                  </div>

                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span>{sig.originWorldName[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">
                      {sig.frequencyGHz} {lang === 'ru' ? 'ГГц' : 'GHz'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-cyan-300/90">+{sig.xpReward} XP</span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="lg:col-span-7">
          <div className="nova-glass rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                  <span className="text-cyan-300">{activeSignal.id}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeSignal.sector[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeSignal.timestamp}</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-white">
                  {activeSignal.designation[lang]}
                </h2>
                <div className="mt-1 text-xs text-slate-400">
                  {lang === 'ru' ? 'Сложность:' : 'Difficulty:'}{' '}
                  <span className={DIFFICULTY_STYLES[activeSignal.difficulty]}>
                    {DIFFICULTY_TEXT_MAP[activeSignal.difficulty][lang]}
                  </span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  {lang === 'ru' ? 'Метод:' : 'Method:'}{' '}
                  <span className="text-slate-200">{activeSignal.cipherMethod[lang]}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  {lang === 'ru' ? 'Награда:' : 'Reward:'}{' '}
                  <span className="font-mono text-cyan-300">+{activeSignal.xpReward} XP</span>
                </div>
              </div>

              <SignalWaveform solved={isSolved} />
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <div className="text-xs font-medium text-slate-400">
                  {lang === 'ru' ? 'Перехваченный журнал' : 'Intercepted Log'}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {activeSignal.mysteriousMessage[lang]}
                </p>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-cyan-500/25 bg-[#050812] p-5">
                {isScanning && (
                  <div
                    className="animate-nova-scan pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent"
                    aria-hidden="true"
                  />
                )}
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Radio className="h-3.5 w-3.5 text-cyan-400" />
                    {lang === 'ru' ? 'Зашифрованный поток' : 'Encoded Payload'}
                  </span>
                  <span>
                    {activeSignal.frequencyGHz} {lang === 'ru' ? 'ГГц' : 'GHz'}
                  </span>
                </div>
                <div className="mt-3 font-mono text-lg sm:text-xl font-semibold tracking-wider text-cyan-200 break-words">
                  {activeSignal.encodedPayload[lang]}
                </div>
              </div>

              <div>
                <div className="text-xs font-medium text-slate-400">
                  {lang === 'ru' ? 'Задача дешифровки' : 'Decoding Objective'}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {activeSignal.challengePrompt[lang]}
                </p>
              </div>

              {isSolved ? (
                <div className="rounded-xl border border-emerald-500/35 bg-emerald-950/25 p-5 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>
                      {lang === 'ru'
                        ? `Сигнал расшифрован: ${activeSignal.acceptedAnswers[0]}`
                        : `Signal Decoded: ${
                            activeSignal.acceptedAnswers[activeSignal.acceptedAnswers.length - 1]
                          }`}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-200">
                    {activeSignal.decodedInsight[lang]}
                  </p>
                  {activeSignal.unlocksArchiveId && (
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onNavigate('archive')}
                        className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-xs font-medium text-cyan-200 hover:bg-cyan-500/20 transition-colors"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                        <span>
                          {lang === 'ru'
                            ? `Открыть рассекреченный файл (${activeSignal.unlocksArchiveId})`
                            : `Inspect Unlocked File (${activeSignal.unlocksArchiveId})`}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="signal-answer"
                      className="block text-xs font-medium text-slate-300 mb-2"
                    >
                      {lang === 'ru'
                        ? 'Введите расшифрованное сообщение'
                        : 'Enter Decoded Transmission'}
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        id="signal-answer"
                        type="text"
                        value={answerInput}
                        onChange={(e) => setAnswerInput(e.target.value)}
                        placeholder={
                          lang === 'ru'
                            ? 'Введите расшифрованный текст...'
                            : 'Type the decoded message...'
                        }
                        className="flex-1 rounded-xl border border-slate-700 bg-[#050812] px-4 py-3 font-mono text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                      />
                      <button
                        type="submit"
                        disabled={isScanning}
                        className="nova-glow-btn inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" />
                        <span>
                          {isScanning
                            ? lang === 'ru'
                              ? 'Проверка...'
                              : 'Verifying...'
                            : lang === 'ru'
                              ? 'Отправить'
                              : 'Submit Decode'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {feedback && (
                    <div
                      role="status"
                      className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                        feedback.type === 'success'
                          ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                          : 'border-rose-500/40 bg-rose-950/30 text-rose-200'
                      }`}
                    >
                      {feedback.type === 'success' ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      ) : (
                        <AlertCircle className="h-4 w-4 text-rose-400 shrink-0" />
                      )}
                      <span>{feedback.text}</span>
                    </div>
                  )}
                </form>
              )}

              <div className="border-t border-slate-800/80 pt-4">
                {hintRevealed ? (
                  <div className="rounded-xl border border-violet-500/30 bg-violet-950/20 p-4 text-sm text-violet-100">
                    <span className="font-semibold text-violet-300">
                      {lang === 'ru' ? 'Подсказка аналитика: ' : 'Analyst Hint: '}
                    </span>
                    {activeSignal.hint[lang]}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onUseHint(activeSignal.id)}
                    className="inline-flex items-center gap-2 text-xs font-medium text-violet-300 hover:text-violet-200 transition-colors"
                  >
                    <HelpCircle className="h-4 w-4" />
                    <span>{lang === 'ru' ? 'Запросить подсказку' : 'Request Decoding Hint'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
