import { AlertCircle, CheckCircle2, Cpu, HelpCircle, Send, Sparkles } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { DECODER_PUZZLES } from '../data/novaData';
import { CATEGORY_TEXT_MAP, DIFFICULTY_TEXT_MAP } from '../data/uiStrings';
import {
  DecoderPuzzle,
  Difficulty,
  ExplorerProgress,
  Language,
  NavSection,
  PuzzleCategory,
} from '../types/nova';
import { isAnswerMatch } from '../utils/progression';
import { CipherToolkit } from './CipherToolkit';
import { PatternGlyphSvg } from './PatternGlyphSvg';

interface MindDecoderProps {
  progress: ExplorerProgress;
  lang: Language;
  onSolvePuzzle: (puzzle: DecoderPuzzle) => void;
  onUseHint: (itemId: string) => void;
  onNavigate: (section: NavSection) => void;
}

const DIFFICULTY_TEXT: Record<Difficulty, string> = {
  Apprentice: 'text-cyan-300',
  Specialist: 'text-blue-300',
  Cryptarch: 'text-violet-300',
  Abyssal: 'text-amber-300',
};

export function MindDecoder({
  progress,
  lang,
  onSolvePuzzle,
  onUseHint,
  onNavigate,
}: MindDecoderProps) {
  const [category, setCategory] = useState<'All' | PuzzleCategory>('All');
  const [selectedId, setSelectedId] = useState<string>(DECODER_PUZZLES[0].id);
  const [textAnswer, setTextAnswer] = useState('');
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const filteredPuzzles = useMemo(() => {
    if (category === 'All') return DECODER_PUZZLES;
    return DECODER_PUZZLES.filter((p) => p.category === category);
  }, [category]);

  const activePuzzle =
    DECODER_PUZZLES.find((p) => p.id === selectedId) || filteredPuzzles[0] || DECODER_PUZZLES[0];

  const isSolved = progress.solvedPuzzles.includes(activePuzzle.id);
  const hintRevealed = progress.usedHints.includes(activePuzzle.id) || isSolved;

  const handleSelectPuzzle = (id: string) => {
    setSelectedId(id);
    setTextAnswer('');
    setSelectedOption('');
    setFeedback(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isSolved) return;

    const candidate = activePuzzle.inputType === 'choice' ? selectedOption : textAnswer;
    if (!candidate.trim()) {
      setFeedback({
        type: 'error',
        text:
          activePuzzle.inputType === 'choice'
            ? lang === 'ru'
              ? 'Выберите один из вариантов перед проверкой.'
              : 'Select one of the options before verifying.'
            : lang === 'ru'
              ? 'Введите ответ перед проверкой.'
              : 'Enter your answer before verifying.',
      });
      return;
    }

    if (isAnswerMatch(candidate, activePuzzle.acceptedAnswers)) {
      onSolvePuzzle(activePuzzle);
      setFeedback({
        type: 'success',
        text:
          lang === 'ru'
            ? `Решение подтверждено. В профиль добавлено +${activePuzzle.xpReward} XP.`
            : `Cipher verified. +${activePuzzle.xpReward} XP added to your explorer record.`,
      });
    } else {
      setFeedback({
        type: 'error',
        text:
          lang === 'ru'
            ? 'Неверный ответ. Перепроверьте закономерность или запросите подсказку.'
            : 'Incorrect solution. Re-evaluate the pattern or reveal the hint.',
      });
    }
  };

  const categories: ('All' | PuzzleCategory)[] = [
    'All',
    'Sequence',
    'Logic',
    'Cipher',
    'Pattern',
    'Analysis',
  ];

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <div className="text-xs font-mono text-blue-400">
            {lang === 'ru'
              ? `Когнитивный массив · Решено ${progress.solvedPuzzles.length} из ${DECODER_PUZZLES.length}`
              : `Cognitive Array · ${progress.solvedPuzzles.length} of ${DECODER_PUZZLES.length} Solved`}
          </div>
          <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            {lang === 'ru' ? 'Дешифратор разума' : 'Mind Decoder'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            {lang === 'ru'
              ? 'Испытайте аналитическое мышление в числовых последовательностях, логических задачах, секретных кодах, распознавании узоров и фазовом анализе.'
              : 'Test your analytical reasoning across number sequences, logic relays, secret codes, visual pattern grids, and wave interference challenges.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/80 p-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                category === cat
                  ? 'bg-blue-500/20 text-blue-200 border border-blue-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat === 'All'
                ? lang === 'ru'
                  ? 'Все'
                  : 'All'
                : CATEGORY_TEXT_MAP[cat][lang]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <CipherToolkit lang={lang} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 space-y-3">
          {filteredPuzzles.map((puzzle) => {
            const solved = progress.solvedPuzzles.includes(puzzle.id);
            const selected = puzzle.id === activePuzzle.id;
            return (
              <button
                key={puzzle.id}
                type="button"
                onClick={() => handleSelectPuzzle(puzzle.id)}
                className={`w-full rounded-xl p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  selected
                    ? 'nova-glass border-blue-400/60 shadow-[0_0_24px_-6px_rgba(59,130,246,0.3)]'
                    : 'nova-glass nova-glass-hover opacity-90 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-blue-300">{puzzle.id}</span>
                  <span className={solved ? 'text-emerald-400' : DIFFICULTY_TEXT[puzzle.difficulty]}>
                    {solved
                      ? lang === 'ru'
                        ? '✓ Решено'
                        : '✓ Solved'
                      : DIFFICULTY_TEXT_MAP[puzzle.difficulty][lang]}
                  </span>
                </div>
                <div className="mt-1.5 font-display text-lg font-semibold text-white">
                  {puzzle.title[lang]}
                </div>
                <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                  <span>{CATEGORY_TEXT_MAP[puzzle.category][lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-cyan-300">+{puzzle.xpReward} XP</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7">
          <div className="nova-glass rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <span className="text-blue-300">{activePuzzle.id}</span>
                  <span aria-hidden="true">·</span>
                  <span>{CATEGORY_TEXT_MAP[activePuzzle.category][lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className={DIFFICULTY_TEXT[activePuzzle.difficulty]}>
                    {DIFFICULTY_TEXT_MAP[activePuzzle.difficulty][lang]}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-white">
                  {activePuzzle.title[lang]}
                </h2>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                <Cpu className="h-4 w-4" />
                <span>+{activePuzzle.xpReward} XP</span>
              </div>
            </div>

            <div className="mt-6 space-y-6">
              <p className="text-sm leading-relaxed text-slate-200">
                {activePuzzle.prompt[lang]}
              </p>

              {activePuzzle.sequenceItems && (
                <div className="flex flex-wrap items-center gap-2.5">
                  {activePuzzle.sequenceItems.map((val, idx) => (
                    <div
                      key={idx}
                      className={`flex h-12 min-w-[52px] items-center justify-center rounded-lg border px-3 font-mono text-base font-semibold ${
                        val === '?'
                          ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                          : 'border-slate-700/80 bg-[#050812] text-white'
                      }`}
                    >
                      {val}
                    </div>
                  ))}
                </div>
              )}

              {activePuzzle.matrixRows && (
                <div className="inline-block rounded-xl border border-slate-800 bg-[#050812] p-4">
                  <div className="grid grid-cols-3 gap-2.5">
                    {activePuzzle.matrixRows.flat().map((cell, idx) => (
                      <div
                        key={idx}
                        className={`flex h-12 w-16 items-center justify-center rounded-lg border font-mono text-base font-semibold ${
                          cell === '?'
                            ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                            : 'border-slate-800 bg-slate-900/70 text-white'
                        }`}
                      >
                        {cell}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activePuzzle.patternGrid && (
                <div className="inline-block rounded-xl border border-slate-800 bg-[#050812] p-4">
                  <div className="grid grid-cols-3 gap-3">
                    {activePuzzle.patternGrid.map((cell, idx) => (
                      <div
                        key={idx}
                        className={`flex h-20 w-20 items-center justify-center rounded-lg border ${
                          cell === null
                            ? 'border-cyan-400/60 bg-cyan-500/10 font-mono text-xl font-bold text-cyan-300'
                            : 'border-slate-800 bg-slate-900/60'
                        }`}
                      >
                        {cell ? <PatternGlyphSvg cell={cell} /> : '?'}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activePuzzle.clues && (
                <div className="space-y-2 rounded-xl border border-slate-800 bg-[#050812] p-4">
                  <div className="text-xs font-mono text-slate-400 mb-2">
                    {lang === 'ru' ? 'Перехваченные подсказки' : 'Intercepted Clues'}
                  </div>
                  {activePuzzle.clues.map((clue, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-slate-800/80 bg-slate-900/50 px-3.5 py-2.5 font-mono text-xs sm:text-sm text-slate-200"
                    >
                      {clue[lang]}
                    </div>
                  ))}
                </div>
              )}

              {isSolved ? (
                <div className="rounded-xl border border-emerald-500/35 bg-emerald-950/25 p-5 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{lang === 'ru' ? 'Головоломка решена' : 'Puzzle Verified'}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-200">
                    {activePuzzle.explanation[lang]}
                  </p>
                  {activePuzzle.unlocksArchiveId && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => onNavigate('archive')}
                        className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-xs font-medium text-cyan-200 hover:bg-cyan-500/20 transition-colors"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                        <span>
                          {lang === 'ru'
                            ? `Открыть рассекреченный отчёт (${activePuzzle.unlocksArchiveId})`
                            : `Open Declassified Study (${activePuzzle.unlocksArchiveId})`}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {activePuzzle.inputType === 'choice' && activePuzzle.options ? (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {activePuzzle.options.map((opt) => {
                        const checked = selectedOption === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setSelectedOption(opt.id)}
                            className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                              checked
                                ? 'border-cyan-400 bg-cyan-500/15 text-white'
                                : 'border-slate-800 bg-[#050812] text-slate-300 hover:border-slate-600'
                            }`}
                          >
                            {opt.pattern && (
                              <div className="shrink-0">
                                <PatternGlyphSvg cell={opt.pattern} />
                              </div>
                            )}
                            <span className="text-sm font-medium">{opt.label[lang]}</span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div>
                      <label
                        htmlFor="puzzle-answer"
                        className="block text-xs font-medium text-slate-300 mb-2"
                      >
                        {lang === 'ru' ? 'Введите решение' : 'Enter Solution'}
                      </label>
                      <input
                        id="puzzle-answer"
                        type="text"
                        value={textAnswer}
                        onChange={(e) => setTextAnswer(e.target.value)}
                        placeholder={lang === 'ru' ? 'Введите ваш ответ...' : 'Type your answer...'}
                        className="w-full rounded-xl border border-slate-700 bg-[#050812] px-4 py-3 font-mono text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/30"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="submit"
                      className="nova-glow-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950"
                    >
                      <Send className="h-4 w-4" />
                      <span>{lang === 'ru' ? 'Проверить ответ' : 'Verify Solution'}</span>
                    </button>

                    {!hintRevealed && (
                      <button
                        type="button"
                        onClick={() => onUseHint(activePuzzle.id)}
                        className="inline-flex items-center gap-2 text-xs font-medium text-violet-300 hover:text-violet-200 transition-colors"
                      >
                        <HelpCircle className="h-4 w-4" />
                        <span>{lang === 'ru' ? 'Запросить подсказку' : 'Request Hint'}</span>
                      </button>
                    )}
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

              {hintRevealed && !isSolved && (
                <div className="rounded-xl border border-violet-500/30 bg-violet-950/20 p-4 text-sm text-violet-100">
                  <span className="font-semibold text-violet-300">
                    {lang === 'ru' ? 'Подсказка дешифратора: ' : 'Decoder Hint: '}
                  </span>
                  {activePuzzle.hint[lang]}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
