import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Eye,
  FileSearch,
  GitBranch,
  HelpCircle,
  KeyRound,
  Lock,
  Play,
  RotateCcw,
  Scan,
  Send,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  CAMPAIGN_EVIDENCE,
  SECRET_ROOMS,
  STORY_CHAPTERS,
  STORY_ENDINGS,
} from '../data/campaignData';
import {
  CampaignMission,
  EchoReplyOption,
  ExplorerProgress,
  Language,
  NavSection,
  SecretRoom,
  StoryChoice,
  StoryEnding,
} from '../types/nova';
import { isAnswerMatch } from '../utils/progression';
import { EchoEntityAvatar } from './EchoEntityAvatar';
import { PatternGlyphSvg } from './PatternGlyphSvg';

interface LostSignalCampaignProps {
  progress: ExplorerProgress;
  lang: Language;
  onEchoReply: (chapterNumber: number, reply: EchoReplyOption) => void;
  onCompleteMission: (
    chapterNumber: number,
    mission: CampaignMission,
    extraFlags?: string[],
    extraEvidenceId?: string
  ) => void;
  onUseCampaignHint: () => void;
  onDiscoverSecretRoom: (flag: string, evidenceId: string) => void;
  onUnlockSecretRoomByCode: (room: SecretRoom) => void;
  onSolveSecretRoom: (room: SecretRoom) => void;
  onMakeChoice: (chapterId: string, chapterNumber: number, choice: StoryChoice) => void;
  onNavigate: (section: NavSection) => void;
}

const MEMORY_NODES = [
  {
    id: 0,
    label: { ru: 'Голубой', en: 'Cyan' },
    base: 'border-cyan-500/40 bg-cyan-950/30 text-cyan-200',
    lit: 'border-cyan-300 bg-cyan-400 text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.85)]',
  },
  {
    id: 1,
    label: { ru: 'Синий', en: 'Blue' },
    base: 'border-blue-500/40 bg-blue-950/30 text-blue-200',
    lit: 'border-blue-300 bg-blue-400 text-slate-950 shadow-[0_0_28px_rgba(96,165,250,0.85)]',
  },
  {
    id: 2,
    label: { ru: 'Фиолетовый', en: 'Violet' },
    base: 'border-violet-500/40 bg-violet-950/30 text-violet-200',
    lit: 'border-violet-300 bg-violet-400 text-slate-950 shadow-[0_0_28px_rgba(167,139,250,0.85)]',
  },
  {
    id: 3,
    label: { ru: 'Янтарный', en: 'Amber' },
    base: 'border-amber-500/40 bg-amber-950/30 text-amber-200',
    lit: 'border-amber-300 bg-amber-400 text-slate-950 shadow-[0_0_28px_rgba(251,191,36,0.85)]',
  },
];

export function LostSignalCampaign({
  progress,
  lang,
  onEchoReply,
  onCompleteMission,
  onUseCampaignHint,
  onDiscoverSecretRoom,
  onUnlockSecretRoomByCode,
  onSolveSecretRoom,
  onMakeChoice,
  onNavigate,
}: LostSignalCampaignProps) {
  const { campaign } = progress;
  const [viewMode, setViewMode] = useState<'story' | 'evidence' | 'rooms' | 'endings'>('story');
  const [viewingChapter, setViewingChapter] = useState<number>(campaign.currentChapter);

  /* Mission local UI state */
  const [textInput, setTextInput] = useState('');
  const [choiceInput, setChoiceInput] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [hintShown, setHintShown] = useState(false);

  /* Secret Rooms UI state */
  const [roomCodeInput, setRoomCodeInput] = useState('');
  const [roomCodeFeedback, setRoomCodeFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [roomAnswerInputs, setRoomAnswerInputs] = useState<Record<string, string>>({});
  const [roomHintsShown, setRoomHintsShown] = useState<Record<string, boolean>>({});
  const [roomFeedback, setRoomFeedback] = useState<
    Record<string, { type: 'success' | 'error'; text: string }>
  >({});

  /* Chapter 2 hidden-clues room scanner state */
  const [scannedRooms, setScannedRooms] = useState<string[]>([]);

  /* Chapter 3 interactive memory challenge state */
  const [isPlayingSeq, setIsPlayingSeq] = useState(false);
  const [litNode, setLitNode] = useState<number | null>(null);
  const [playerSeq, setPlayerSeq] = useState<number[]>([]);
  const timersRef = useRef<number[]>([]);

  /* Active dialogue reply display per chapter */
  const [activeEchoReply, setActiveEchoReply] = useState<Record<number, EchoReplyOption>>({});

  useEffect(() => {
    if (campaign.completedChapters.length === 0 && campaign.currentChapter === 1) {
      setViewingChapter(1);
    }
  }, [campaign.completedChapters.length, campaign.currentChapter]);

  useEffect(() => {
    // Clean up timers and reset transient per-chapter inputs when switching chapters
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setIsPlayingSeq(false);
    setLitNode(null);
    setPlayerSeq([]);
    setTextInput('');
    setChoiceInput('');
    setFeedback(null);
    setHintShown(false);
  }, [viewingChapter]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const chapter =
    STORY_CHAPTERS.find((c) => c.number === viewingChapter) || STORY_CHAPTERS[0];

  const highestUnlockedChapter = Math.min(
    STORY_CHAPTERS.length,
    Math.max(1, campaign.completedChapters.length + 1, campaign.currentChapter)
  );

  const isDialogueDone = campaign.dialogueDoneChapters.includes(chapter.number);
  const isMissionDone = campaign.missionDoneChapters.includes(chapter.number);
  const chosenId = campaign.choicesMade[chapter.id];
  const chosenOption = chapter.choices.find((c) => c.id === chosenId) || null;

  const isFriendlyTrust =
    campaign.trustScore >= 3 && !campaign.flags.includes('isolated_echo');
  const isCrypticDoubt =
    campaign.trustScore < 0 ||
    campaign.flags.includes('isolated_echo') ||
    campaign.flags.includes('purged_omega');

  const echoMood: 'guarded' | 'curious' | 'trusting' | 'awakened' =
    campaign.flags.includes('knows_echo_origin')
      ? 'awakened'
      : isCrypticDoubt
        ? 'guarded'
        : isFriendlyTrust
          ? 'trusting'
          : 'curious';

  const echoOpeningLine = isCrypticDoubt
    ? chapter.echoCrypticAlt?.[lang] ||
      chapter.echoSkepticalAlt?.[lang] ||
      chapter.echoOpening[lang]
    : isFriendlyTrust && chapter.echoFriendlyAlt
      ? chapter.echoFriendlyAlt[lang]
      : chapter.echoOpening[lang];

  const activeTrustEvent = isCrypticDoubt
    ? chapter.trustEvent?.cryptic
    : isFriendlyTrust
      ? chapter.trustEvent?.friendly
      : null;

  const extraEchoLine = chapter.echoFlagReactions?.find((r) =>
    campaign.flags.includes(r.flag)
  );

  /* Mission Handlers */
  const handleTextOrChoiceMissionSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isMissionDone) return;
    const candidate =
      chapter.mission.options || chapter.mission.patternOptions ? choiceInput : textInput;

    if (!candidate.trim()) {
      setFeedback({
        type: 'error',
        text:
          lang === 'ru'
            ? 'Введите или выберите ответ для проверки.'
            : 'Enter or select an answer first.',
      });
      return;
    }

    if (
      chapter.mission.acceptedAnswers &&
      isAnswerMatch(candidate, chapter.mission.acceptedAnswers)
    ) {
      onCompleteMission(chapter.number, chapter.mission);
      setFeedback({
        type: 'success',
        text:
          lang === 'ru'
            ? `Успешно! Начислено +${chapter.mission.xpReward} XP и получена новая улика.`
            : `Verified! +${chapter.mission.xpReward} XP awarded and evidence logged.`,
      });
    } else {
      setFeedback({
        type: 'error',
        text:
          lang === 'ru'
            ? 'Неверные данные. Попросите подсказку у ECHO или проверьте улики.'
            : 'Mismatch detected. Ask ECHO for a hint or review the clues.',
      });
    }
  };

  const handleScanRoom = (roomId: string) => {
    if (!scannedRooms.includes(roomId)) {
      const next = [...scannedRooms, roomId];
      setScannedRooms(next);

      const room = chapter.mission.rooms?.find((r) => r.id === roomId);
      if (room?.isSecretClue && chapter.mission.secretEvidenceId) {
        onDiscoverSecretRoom('found_secret_chip', chapter.mission.secretEvidenceId);
      }

      if (!isMissionDone && chapter.mission.rooms && chapter.mission.requiredCluesCount) {
        const foundPrimary = chapter.mission.rooms.filter(
          (r) => r.hasClue && next.includes(r.id)
        ).length;
        if (foundPrimary >= chapter.mission.requiredCluesCount) {
          onCompleteMission(chapter.number, chapter.mission);
        }
      }
    }
  };

  const playMemorySequence = () => {
    const seq = chapter.mission.memorySequence;
    if (!seq || isPlayingSeq) return;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setPlayerSeq([]);
    setFeedback(null);
    setIsPlayingSeq(true);

    seq.forEach((nodeId, stepIdx) => {
      const tOn = window.setTimeout(() => setLitNode(nodeId), stepIdx * 620 + 150);
      const tOff = window.setTimeout(() => setLitNode(null), stepIdx * 620 + 480);
      timersRef.current.push(tOn, tOff);
    });

    const tEnd = window.setTimeout(() => {
      setIsPlayingSeq(false);
    }, seq.length * 620 + 250);
    timersRef.current.push(tEnd);
  };

  const handleMemoryNodeClick = (nodeId: number) => {
    if (isPlayingSeq || isMissionDone) return;
    const seq = chapter.mission.memorySequence;
    if (!seq) return;

    setLitNode(nodeId);
    const clearLit = window.setTimeout(() => setLitNode(null), 200);
    timersRef.current.push(clearLit);

    const stepIndex = playerSeq.length;
    if (seq[stepIndex] === nodeId) {
      const nextSeq = [...playerSeq, nodeId];
      setPlayerSeq(nextSeq);
      setFeedback(null);
      if (nextSeq.length === seq.length) {
        onCompleteMission(chapter.number, chapter.mission);
        setFeedback({
          type: 'success',
          text:
            lang === 'ru'
              ? `Оптический замок разблокирован! +${chapter.mission.xpReward} XP.`
              : `Optical bulkhead unlocked! +${chapter.mission.xpReward} XP.`,
        });
      }
    } else {
      setPlayerSeq([]);
      setFeedback({
        type: 'error',
        text:
          lang === 'ru'
            ? 'Сбой последовательности. Нажмите «Показать серию» и повторите попытку.'
            : 'Sequence mismatch. Click "Play Sequence" and try again.',
      });
    }
  };

  const handleRequestHint = () => {
    if (!hintShown) {
      setHintShown(true);
      onUseCampaignHint();
    }
  };

  const handleSelectChoice = (choice: StoryChoice) => {
    onMakeChoice(chapter.id, chapter.number, choice);
    if (chapter.number === STORY_CHAPTERS.length) {
      setViewMode('endings');
    }
  };

  const handleTunerSubmit = (e: FormEvent) => {
    e.preventDefault();
    const val = roomCodeInput.trim();
    if (!val) return;

    // Secret Room 3 opens via reversed captain key discovered in earlier secrets/ciphers
    const sixthVectorRoom = SECRET_ROOMS.find((r) => r.id === 'room-sixth-vector');
    if (
      sixthVectorRoom &&
      isAnswerMatch(val, ['ECNAV', 'СНЭВ', 'ECNAV-0', 'VANCE-0'])
    ) {
      if (campaign.unlockedSecretRooms.includes(sixthVectorRoom.id)) {
        setRoomCodeFeedback({
          type: 'success',
          text:
            lang === 'ru'
              ? 'Этот скрытый отсек уже открыт ниже.'
              : 'This secret chamber is already unlocked below.',
        });
      } else {
        onUnlockSecretRoomByCode(sixthVectorRoom);
        setRoomCodeInput('');
        setRoomCodeFeedback({
          type: 'success',
          text:
            lang === 'ru'
              ? `Резонанс подтверждён! Открыта комната: ${sixthVectorRoom.title.ru}`
              : `Resonance locked! Chamber unlocked: ${sixthVectorRoom.title.en}`,
        });
      }
      return;
    }

    setRoomCodeFeedback({
      type: 'error',
      text:
        lang === 'ru'
          ? 'Частота молчит. Ищите нестандартные шифры и подсказки в сюжетных отсеках.'
          : 'Carrier silent. Look for unusual ciphers and hidden clues during the campaign.',
    });
  };

  const handleSecretRoomPuzzleSubmit = (e: FormEvent, room: SecretRoom) => {
    e.preventDefault();
    if (campaign.solvedSecretRooms.includes(room.id)) return;
    const candidate = (roomAnswerInputs[room.id] || '').trim();
    if (!candidate) {
      setRoomFeedback((prev) => ({
        ...prev,
        [room.id]: {
          type: 'error',
          text: lang === 'ru' ? 'Введите ответ.' : 'Enter an answer first.',
        },
      }));
      return;
    }

    if (isAnswerMatch(candidate, room.acceptedAnswers)) {
      onSolveSecretRoom(room);
      setRoomFeedback((prev) => ({
        ...prev,
        [room.id]: {
          type: 'success',
          text:
            lang === 'ru'
              ? `Секрет раскрыт! +${room.xpReward} XP.`
              : `Mystery decoded! +${room.xpReward} XP.`,
        },
      }));
    } else {
      setRoomFeedback((prev) => ({
        ...prev,
        [room.id]: {
          type: 'error',
          text:
            lang === 'ru'
              ? 'Неверный ключ. Перечитайте подсказку комнаты.'
              : 'Mismatch. Check the chamber clue or hint.',
        },
      }));
    }
  };

  const unlockedRoomsList = SECRET_ROOMS.filter((room) =>
    campaign.unlockedSecretRooms.includes(room.id)
  );

  const visibleChoices = chapter.choices.filter((c) => {
    if (c.requiresFlag && !campaign.flags.includes(c.requiresFlag)) return false;
    if (
      typeof c.requiresSolvedRoomsCount === 'number' &&
      campaign.solvedSecretRooms.length < c.requiresSolvedRoomsCount
    ) {
      return false;
    }
    if (typeof c.requiresMinTrust === 'number' && campaign.trustScore < c.requiresMinTrust) {
      return false;
    }
    if (c.requiresNotFlag && campaign.flags.includes(c.requiresNotFlag)) {
      return false;
    }
    return true;
  });

  const activeEnding: StoryEnding | null = campaign.activeEndingId
    ? STORY_ENDINGS[campaign.activeEndingId as StoryEnding['id']] || null
    : null;

  const missionTypeLabel = (type: CampaignMission['type']) => {
    const map: Record<CampaignMission['type'], { ru: string; en: string }> = {
      cryptography: { ru: 'Криптография', en: 'Cryptography' },
      hidden_clues: { ru: 'Поиск скрытых улик', en: 'Hidden Clues' },
      memory: { ru: 'Испытание памяти', en: 'Memory Challenge' },
      pattern: { ru: 'Распознавание узоров', en: 'Pattern Recognition' },
      logic: { ru: 'Логическая задача', en: 'Logic Puzzle' },
      investigation: { ru: 'Расследование', en: 'Investigation' },
    };
    return map[type][lang];
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6">
      {/* Верхняя панель кампании */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <div className="text-xs font-mono text-cyan-400">
            {lang === 'ru'
              ? `Сюжетная кампания · Пройдено ${campaign.completedChapters.length} из ${STORY_CHAPTERS.length} глав`
              : `Main Story Campaign · ${campaign.completedChapters.length} of ${STORY_CHAPTERS.length} Chapters Complete`}
          </div>
          <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            {lang === 'ru' ? 'THE LOST SIGNAL — Потерянный сигнал' : 'THE LOST SIGNAL'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            {lang === 'ru'
              ? 'Расследуйте исчезновение экспедиции «Гелиос-V», ведите диалоги с сущностью ECHO, собирайте улики и откройте тайные концовки.'
              : 'Investigate the vanished Helios-V expedition, converse with the ECHO entity, gather evidence, and unlock secret endings.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/80 p-1">
          <button
            type="button"
            onClick={() => setViewMode('story')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              viewMode === 'story'
                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {lang === 'ru' ? 'Сюжет и миссия' : 'Story & Mission'}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('evidence')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              viewMode === 'evidence'
                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {lang === 'ru'
              ? `Улики (${campaign.collectedEvidence.length}/${CAMPAIGN_EVIDENCE.length})`
              : `Evidence (${campaign.collectedEvidence.length}/${CAMPAIGN_EVIDENCE.length})`}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('rooms')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              viewMode === 'rooms'
                ? 'bg-violet-500/20 text-violet-200 border border-violet-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {campaign.unlockedSecretRooms.length > 0
              ? lang === 'ru'
                ? `Секретные комнаты (${campaign.unlockedSecretRooms.length})`
                : `Secret Chambers (${campaign.unlockedSecretRooms.length})`
              : lang === 'ru'
                ? 'Секретные комнаты'
                : 'Secret Chambers'}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('endings')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              viewMode === 'endings'
                ? 'bg-violet-500/20 text-violet-200 border border-violet-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {lang === 'ru'
              ? `Концовки (${campaign.unlockedEndings.length}/5)`
              : `Endings (${campaign.unlockedEndings.length}/5)`}
          </button>
        </div>
      </div>

      {/* Интерактивная карта прогресса (8 глав) */}
      <div className="mt-6 nova-glass rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-2 text-xs font-mono text-slate-300">
            <Compass className="h-4 w-4 text-cyan-400" />
            <span>{lang === 'ru' ? 'Карта прогресса кампании' : 'Campaign Progress Map'}</span>
          </span>
          <span className="font-mono text-xs text-slate-400">
            {lang === 'ru' ? 'Доверие ECHO:' : 'ECHO Trust:'}{' '}
            <span className={campaign.trustScore >= 0 ? 'text-cyan-300' : 'text-amber-300'}>
              {campaign.trustScore >= 0 ? `+${campaign.trustScore}` : campaign.trustScore}
            </span>
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
          {STORY_CHAPTERS.map((ch) => {
            const done = campaign.completedChapters.includes(ch.number);
            const unlocked = ch.number <= highestUnlockedChapter || done;
            const active = ch.number === chapter.number && viewMode === 'story';

            return (
              <button
                key={ch.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  setViewingChapter(ch.number);
                  setViewMode('story');
                }}
                className={`flex flex-col items-center justify-center rounded-xl border px-2 py-2.5 text-center transition-all ${
                  active
                    ? 'border-cyan-400 bg-cyan-500/15 text-white shadow-[0_0_20px_-4px_rgba(34,211,238,0.4)]'
                    : done
                      ? 'border-emerald-500/40 bg-emerald-950/20 text-emerald-200 hover:border-emerald-400/70'
                      : unlocked
                        ? 'border-slate-700 bg-slate-900/70 text-slate-200 hover:border-cyan-400/50'
                        : 'border-slate-800/70 bg-[#050812]/60 text-slate-600 cursor-not-allowed'
                }`}
              >
                <span className="font-mono text-xs font-semibold">
                  {done ? '✓' : unlocked ? `0${ch.number}` : <Lock className="h-3 w-3 inline" />}
                </span>
                <span className="mt-0.5 text-[11px] truncate max-w-full">
                  {lang === 'ru' ? `Гл. ${ch.number}` : `Ch. ${ch.number}`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* РЕЖИМ 1: СЮЖЕТ И МИССИЯ */}
      {viewMode === 'story' && (
        <motion.div
          key={chapter.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="mt-6 space-y-6"
        >
          {/* Кинематографическое введение главы */}
          <section className="nova-glass overflow-hidden rounded-2xl p-6 sm:p-8 border-cyan-500/25">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-cyan-300">
              <span>
                {chapter.id} · {chapter.location[lang]}
              </span>
              {campaign.completedChapters.includes(chapter.number) && (
                <span className="text-emerald-400">
                  {lang === 'ru' ? '✓ Глава завершена' : '✓ Chapter Completed'}
                </span>
              )}
            </div>

            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              {chapter.title[lang]}
            </h2>

            <p className="mt-4 max-w-4xl text-sm sm:text-base leading-relaxed text-slate-200">
              {chapter.cinematicIntro[lang]}
            </p>
          </section>

          {/* Интерфейс диалога с ИИ ECHO */}
          <section className="nova-glass rounded-2xl p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <EchoEntityAvatar mood={echoMood} />
              <div className="flex-1 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-display text-base font-bold text-cyan-300">
                    ECHO <span className="text-slate-500 font-normal">·</span>{' '}
                    <span className="font-mono text-xs text-slate-400">
                      {echoMood === 'awakened'
                        ? lang === 'ru'
                          ? 'Пробуждённый синтез'
                          : 'Awakened Synthesis'
                        : isCrypticDoubt
                          ? lang === 'ru'
                            ? 'Загадочный контур · Сомнение'
                            : 'Cryptic Mode · Guarded'
                          : isFriendlyTrust
                            ? lang === 'ru'
                              ? 'Дружелюбный союз · Доверие'
                              : 'Friendly Link · High Trust'
                            : lang === 'ru'
                              ? 'Восстановление связи'
                              : 'Link Stabilizing'}
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-100">
                  {echoOpeningLine}
                </p>

                {activeTrustEvent && (
                  <div
                    className={`rounded-xl border px-4 py-3 text-xs sm:text-sm ${
                      isCrypticDoubt
                        ? 'border-amber-500/35 bg-amber-950/20 text-amber-100'
                        : 'border-cyan-500/35 bg-cyan-950/20 text-cyan-100'
                    }`}
                  >
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-wider opacity-90">
                      {activeTrustEvent.title[lang]}
                    </div>
                    <p className="mt-1 leading-relaxed">{activeTrustEvent.text[lang]}</p>
                  </div>
                )}

                {extraEchoLine && (
                  <p className="rounded-xl border border-violet-500/30 bg-violet-950/20 px-4 py-3 text-sm text-violet-100">
                    {extraEchoLine.line[lang]}
                  </p>
                )}

                {/* Варианты ответа игрока */}
                {!isDialogueDone ? (
                  <div className="pt-2 space-y-2.5">
                    <div className="text-xs font-mono text-slate-400">
                      {lang === 'ru' ? 'Выберите ответ для ECHO:' : 'Choose your response to ECHO:'}
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {chapter.echoReplies.map((reply) => (
                        <button
                          key={reply.id}
                          type="button"
                          onClick={() => {
                            setActiveEchoReply((prev) => ({ ...prev, [chapter.number]: reply }));
                            onEchoReply(chapter.number, reply);
                          }}
                          className="rounded-xl border border-cyan-500/25 bg-[#050812] p-3.5 text-left text-xs sm:text-sm text-slate-200 hover:border-cyan-400/60 hover:bg-cyan-500/10 transition-colors"
                        >
                          {reply.label[lang]}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-cyan-500/20 bg-[#050812] p-4 text-sm text-cyan-100">
                    {(
                      activeEchoReply[chapter.number] ||
                      chapter.echoReplies.find(
                        (r) => r.id === campaign.echoRepliesMade?.[chapter.number]
                      ) ||
                      chapter.echoReplies.find(
                        (r) => r.setsFlag && campaign.flags.includes(r.setsFlag)
                      ) ||
                      chapter.echoReplies[0]
                    ).echoResponse[lang]}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Игровая миссия главы */}
          {isDialogueDone && (
            <section className="nova-glass rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <div className="text-xs font-mono text-blue-300">
                    {missionTypeLabel(chapter.mission.type)} · +{chapter.mission.xpReward} XP
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {chapter.mission.title[lang]}
                  </h3>
                </div>

                {isMissionDone && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{lang === 'ru' ? 'Миссия выполнена' : 'Mission Complete'}</span>
                  </span>
                )}
              </div>

              <p className="text-sm leading-relaxed text-slate-200">
                {chapter.mission.briefing[lang]}
              </p>

              {/* ТИП 1: Поиск скрытых улик (Глава 2) */}
              {chapter.mission.type === 'hidden_clues' && chapter.mission.rooms && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {chapter.mission.rooms.map((room) => {
                      const scanned = room.isSecretClue
                        ? scannedRooms.includes(room.id) || campaign.flags.includes('found_secret_chip')
                        : scannedRooms.includes(room.id) || isMissionDone;
                      return (
                        <button
                          key={room.id}
                          type="button"
                          onClick={() => handleScanRoom(room.id)}
                          className={`rounded-xl border p-4 text-left transition-all ${
                            scanned
                              ? room.isSecretClue
                                ? 'border-violet-400/60 bg-violet-950/25'
                                : room.hasClue
                                  ? 'border-emerald-500/50 bg-emerald-950/20'
                                  : 'border-slate-700 bg-slate-900/50'
                              : 'border-slate-800 bg-[#050812] hover:border-cyan-400/60'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="text-white font-semibold">{room.name[lang]}</span>
                            <Scan
                              className={`h-4 w-4 ${
                                scanned ? 'text-cyan-400' : 'text-slate-500'
                              }`}
                            />
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-slate-300">
                            {scanned
                              ? room.scanLog[lang]
                              : lang === 'ru'
                                ? 'Нажмите для сканирования отсека'
                                : 'Click to scan compartment'}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                  <div className="text-xs font-mono text-slate-400">
                    {lang === 'ru'
                      ? `Найдено основных улик: ${
                          isMissionDone
                            ? chapter.mission.requiredCluesCount
                            : chapter.mission.rooms.filter(
                                (r) => r.hasClue && scannedRooms.includes(r.id)
                              ).length
                        } / ${chapter.mission.requiredCluesCount}`
                      : `Primary clues found: ${
                          isMissionDone
                            ? chapter.mission.requiredCluesCount
                            : chapter.mission.rooms.filter(
                                (r) => r.hasClue && scannedRooms.includes(r.id)
                              ).length
                        } / ${chapter.mission.requiredCluesCount}`}
                  </div>
                </div>
              )}

              {/* ТИП 2: Испытание памяти (Глава 3) */}
              {chapter.mission.type === 'memory' && chapter.mission.memorySequence && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={isPlayingSeq || isMissionDone}
                      onClick={playMemorySequence}
                      className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/50 bg-cyan-500/15 px-4 py-2.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 disabled:opacity-50"
                    >
                      <Play className="h-3.5 w-3.5" />
                      <span>
                        {isPlayingSeq
                          ? lang === 'ru'
                            ? 'Воспроизведение...'
                            : 'Playing...'
                          : lang === 'ru'
                            ? 'Показать серию'
                            : 'Play Sequence'}
                      </span>
                    </button>

                    <span className="font-mono text-xs text-slate-400">
                      {lang === 'ru' ? 'Шаг:' : 'Step:'}{' '}
                      <span className="text-cyan-300">
                        {isMissionDone ? chapter.mission.memorySequence.length : playerSeq.length} /{' '}
                        {chapter.mission.memorySequence.length}
                      </span>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {MEMORY_NODES.map((node) => {
                      const isLit = litNode === node.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          disabled={isPlayingSeq || isMissionDone}
                          onClick={() => handleMemoryNodeClick(node.id)}
                          className={`flex h-24 flex-col items-center justify-center rounded-xl border font-display text-sm font-semibold transition-all ${
                            isLit ? node.lit : node.base
                          }`}
                        >
                          <span className="font-mono text-xs opacity-75">0{node.id + 1}</span>
                          <span className="mt-1">{node.label[lang]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ТИП 3: Распознавание узора 3x3 (Глава 4) */}
              {chapter.mission.patternGrid && (
                <div className="inline-block rounded-xl border border-slate-800 bg-[#050812] p-4">
                  <div className="grid grid-cols-3 gap-3">
                    {chapter.mission.patternGrid.map((cell, idx) => (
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

              {/* Доп. шифр или улики */}
              {chapter.mission.encodedText && (
                <div className="rounded-xl border border-cyan-500/25 bg-[#050812] p-4 font-mono text-lg font-semibold tracking-wider text-cyan-200 text-center">
                  {chapter.mission.encodedText[lang]}
                </div>
              )}

              {chapter.mission.cluesList && (
                <div className="space-y-2 rounded-xl border border-slate-800 bg-[#050812] p-4">
                  {chapter.mission.cluesList.map((clue, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-slate-800/80 bg-slate-900/50 px-3.5 py-2.5 font-mono text-xs sm:text-sm text-slate-200"
                    >
                      {clue[lang]}
                    </div>
                  ))}
                </div>
              )}

              {/* Форма ввода или выбора для миссий кроме hidden_clues и memory */}
              {chapter.mission.type !== 'hidden_clues' &&
                chapter.mission.type !== 'memory' &&
                !isMissionDone && (
                  <form onSubmit={handleTextOrChoiceMissionSubmit} className="space-y-4">
                    {chapter.mission.patternOptions ? (
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {chapter.mission.patternOptions.map((opt) => {
                          const checked = choiceInput === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setChoiceInput(opt.id)}
                              className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                                checked
                                  ? 'border-cyan-400 bg-cyan-500/15 text-white'
                                  : 'border-slate-800 bg-[#050812] text-slate-300 hover:border-slate-600'
                              }`}
                            >
                              {opt.pattern && <PatternGlyphSvg cell={opt.pattern} />}
                              <span className="text-sm font-medium">{opt.label[lang]}</span>
                            </button>
                          );
                        })}
                      </div>
                    ) : chapter.mission.options ? (
                      <div className="space-y-2.5">
                        {chapter.mission.options.map((opt) => {
                          const checked = choiceInput === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setChoiceInput(opt.id)}
                              className={`w-full rounded-xl border p-4 text-left text-sm transition-all ${
                                checked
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
                      <div className="flex flex-col sm:flex-row gap-3">
                        <input
                          type="text"
                          value={textInput}
                          onChange={(e) => setTextInput(e.target.value)}
                          placeholder={lang === 'ru' ? 'Введите ответ...' : 'Enter answer...'}
                          className="flex-1 rounded-xl border border-slate-700 bg-[#050812] px-4 py-3 font-mono text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="nova-glow-btn inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950"
                        >
                          <Send className="h-4 w-4" />
                          <span>{lang === 'ru' ? 'Подтвердить' : 'Verify'}</span>
                        </button>
                      </div>
                    )}

                    {(chapter.mission.options || chapter.mission.patternOptions) && (
                      <button
                        type="submit"
                        className="nova-glow-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950"
                      >
                        <Send className="h-4 w-4" />
                        <span>{lang === 'ru' ? 'Проверить решение' : 'Verify Solution'}</span>
                      </button>
                    )}
                  </form>
                )}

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

              {/* Подсказка от ECHO */}
              {!isMissionDone && (
                <div className="border-t border-slate-800/80 pt-4">
                  {hintShown ? (
                    <div className="rounded-xl border border-violet-500/30 bg-violet-950/20 p-4 text-sm text-violet-100">
                      <span className="font-semibold text-violet-300">
                        {lang === 'ru' ? 'Подсказка ECHO: ' : 'ECHO Hint: '}
                      </span>
                      {chapter.mission.echoHint[lang]}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={handleRequestHint}
                      className="inline-flex items-center gap-2 text-xs font-medium text-violet-300 hover:text-violet-200 transition-colors"
                    >
                      <HelpCircle className="h-4 w-4" />
                      <span>
                        {lang === 'ru' ? 'Спросить подсказку у ECHO' : 'Ask ECHO for a Hint'}
                      </span>
                    </button>
                  )}
                </div>
              )}
            </section>
          )}

          {/* ВЫБОР ПУТИ И ПОСЛЕДСТВИЯ */}
          {isMissionDone && (
            <section className="nova-glass rounded-2xl border-violet-500/30 p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5">
                <GitBranch className="h-5 w-5 text-violet-400" />
                <h3 className="font-display text-2xl font-bold text-white">
                  {lang === 'ru' ? 'Выберите ваш путь' : 'Choose Your Path'}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {visibleChoices.map((choice) => {
                  const selected = chosenId === choice.id;
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => handleSelectChoice(choice)}
                      className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-all ${
                        selected
                          ? 'border-cyan-400 bg-cyan-500/15 shadow-[0_0_24px_-6px_rgba(34,211,238,0.35)]'
                          : choice.isHidden
                            ? 'border-violet-400/60 bg-violet-950/25 hover:border-violet-300'
                            : 'border-slate-800 bg-[#050812] hover:border-cyan-400/50'
                      }`}
                    >
                      <div>
                        {choice.isHidden && (
                          <div className="mb-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-violet-300">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>
                              {lang === 'ru' ? 'ТАЙНЫЙ ПУТЬ ОТКРЫТ' : 'SECRET CHOICE UNLOCKED'}
                            </span>
                          </div>
                        )}
                        <div className="font-display text-base font-semibold text-white">
                          {choice.label[lang]}
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-slate-300">
                          {choice.consequencePreview[lang]}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between text-xs font-mono text-cyan-300">
                        <span>
                          {selected
                            ? lang === 'ru'
                              ? '✓ Выбрано'
                              : '✓ Selected'
                            : lang === 'ru'
                              ? 'Принять решение →'
                              : 'Commit Decision →'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {chosenOption && (
                <div className="rounded-xl border border-cyan-500/30 bg-[#050812] p-5 space-y-4">
                  <div className="text-xs font-mono text-cyan-300">
                    {lang === 'ru' ? 'Реакция ECHO на ваш выбор:' : 'ECHO Reaction:'}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-100">
                    {chosenOption.echoReaction[lang]}
                  </p>
                  {chapter.number < STORY_CHAPTERS.length ? (
                    <button
                      type="button"
                      onClick={() => setViewingChapter(chapter.number + 1)}
                      className="nova-glow-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-xs font-semibold text-slate-950"
                    >
                      <span>
                        {lang === 'ru'
                          ? `Перейти к Главе ${chapter.number + 1}`
                          : `Proceed to Chapter ${chapter.number + 1}`}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setViewMode('endings')}
                      className="nova-glow-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-2.5 text-xs font-semibold text-slate-950"
                    >
                      <span>
                        {lang === 'ru' ? 'Открыть итоги экспедиции' : 'View Final Mission Summary'}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              )}
            </section>
          )}
        </motion.div>
      )}

      {/* РЕЖИМ 2: КОЛЛЕКЦИЯ УЛИК */}
      {viewMode === 'evidence' && (
        <section className="mt-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                {lang === 'ru' ? 'Собранные улики «Гелиоса-V»' : 'Helios-V Collected Evidence'}
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                {lang === 'ru'
                  ? 'Улики сохраняются автоматически по мере прохождения глав и исследования тайных отсеков.'
                  : 'Evidence is logged automatically as you complete chapters and uncover hidden compartments.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {CAMPAIGN_EVIDENCE.map((ev) => {
              const collected = campaign.collectedEvidence.includes(ev.id);
              return (
                <div
                  key={ev.id}
                  className={`rounded-xl border p-5 ${
                    collected
                      ? ev.isSecret
                        ? 'nova-glass border-violet-400/50 bg-violet-950/15'
                        : 'nova-glass border-cyan-500/35'
                      : 'border-slate-800/80 bg-[#070A14]/65 opacity-65'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className={ev.isSecret ? 'text-violet-300' : 'text-cyan-300'}>
                      {ev.id} · {ev.source[lang]}
                    </span>
                    <span className={collected ? 'text-emerald-400' : 'text-slate-500'}>
                      {collected
                        ? lang === 'ru'
                          ? '✓ Собрано'
                          : '✓ Collected'
                        : lang === 'ru'
                          ? 'Не найдено'
                          : 'Undiscovered'}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {collected
                      ? ev.title[lang]
                      : ev.isSecret
                        ? lang === 'ru'
                          ? 'Скрытая улика (требуется тщательный поиск)'
                          : 'Hidden Evidence (Requires Thorough Search)'
                        : lang === 'ru'
                          ? `Улика Главы ${ev.chapterNumber}`
                          : `Chapter ${ev.chapterNumber} Evidence`}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {collected
                      ? ev.summary[lang]
                      : lang === 'ru'
                        ? 'Пройдите соответствующую главу кампании «Потерянный сигнал», чтобы раскрыть детали.'
                        : 'Complete the corresponding chapter of The Lost Signal to log this evidence.'}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* РЕЖИМ 2.5: СЕКРЕТНЫЕ КОМНАТЫ (Без спойлеров) */}
      {viewMode === 'rooms' && (
        <section className="mt-8 space-y-6">
          <div className="nova-glass rounded-2xl p-6 sm:p-7 border-violet-500/30">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-violet-300">
                  <KeyRound className="h-4 w-4" />
                  <span>
                    {lang === 'ru'
                      ? 'Внештатный приёмник аномалий'
                      : 'Anomalous Frequency Tuner'}
                  </span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-white">
                  {lang === 'ru' ? 'Секретные комнаты «Гелиоса-V»' : 'Helios-V Secret Chambers'}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-300">
                  {lang === 'ru'
                    ? 'Скрытые отсеки открываются через найденные улики, нестандартные решения и особые коды доступа.'
                    : 'Hidden chambers reveal themselves through discovered clues, unusual decisions, and rare override codes.'}
                </p>
              </div>
            </div>

            <form
              onSubmit={handleTunerSubmit}
              className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <input
                type="text"
                value={roomCodeInput}
                onChange={(e) => setRoomCodeInput(e.target.value)}
                placeholder={
                  lang === 'ru'
                    ? 'Введите найденный секретный код (если обнаружили)...'
                    : 'Enter discovered override code (if found)...'
                }
                className="flex-1 rounded-xl border border-slate-700 bg-[#050812] px-4 py-2.5 font-mono text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
              />
              <button
                type="submit"
                className="nova-glow-btn inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-400 to-cyan-400 px-5 py-2.5 text-xs font-semibold text-slate-950"
              >
                <Scan className="h-4 w-4" />
                <span>{lang === 'ru' ? 'Настроить частоту' : 'Tune Frequency'}</span>
              </button>
            </form>

            {roomCodeFeedback && (
              <div
                role="status"
                className={`mt-3 flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs ${
                  roomCodeFeedback.type === 'success'
                    ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                    : 'border-rose-500/35 bg-rose-950/25 text-rose-200'
                }`}
              >
                {roomCodeFeedback.type === 'success' ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-rose-400 shrink-0" />
                )}
                <span>{roomCodeFeedback.text}</span>
              </div>
            )}
          </div>

          {unlockedRoomsList.length === 0 ? (
            <div className="nova-glass rounded-2xl p-8 text-center">
              <Lock className="mx-auto h-9 w-9 text-violet-400/70" />
              <h3 className="mt-3 font-display text-lg font-semibold text-white">
                {lang === 'ru'
                  ? 'Скрытые комнаты пока не обнаружены'
                  : 'No Secret Chambers Uncovered Yet'}
              </h3>
              <p className="mt-2 mx-auto max-w-md text-xs sm:text-sm text-slate-400">
                {lang === 'ru'
                  ? 'Внимательно осматривайте отсеки корабля, прислушивайтесь к нестандартным выборам и проверяйте скрытые подсказки.'
                  : 'Sweep every deck carefully, explore unusual decisions, and pay close attention to hidden hints.'}
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {unlockedRoomsList.map((room) => {
                const isSolved = campaign.solvedSecretRooms.includes(room.id);
                const hintOpen = Boolean(roomHintsShown[room.id]);
                const rFeedback = roomFeedback[room.id];

                return (
                  <div
                    key={room.id}
                    className={`nova-glass rounded-2xl p-6 sm:p-8 space-y-5 ${
                      isSolved ? 'border-emerald-400/45' : 'border-violet-400/45'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
                      <div>
                        <div className="text-xs font-mono text-violet-300">
                          {room.discoveredVia[lang]} · +{room.xpReward} XP
                        </div>
                        <h3 className="mt-1 font-display text-2xl font-bold text-white">
                          {room.title[lang]}
                        </h3>
                      </div>
                      {isSolved && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                          <CheckCircle2 className="h-4 w-4" />
                          <span>{lang === 'ru' ? 'Тайна раскрыта' : 'Chamber Decoded'}</span>
                        </span>
                      )}
                    </div>

                    <p className="text-sm leading-relaxed text-slate-300">
                      {room.atmosphere[lang]}
                    </p>

                    <div className="rounded-xl border border-violet-500/30 bg-violet-950/20 p-4 text-sm leading-relaxed text-violet-100">
                      {room.secretMessage[lang]}
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-[#050812] p-5 space-y-4">
                      <p className="text-sm text-slate-200">{room.puzzlePrompt[lang]}</p>

                      {room.encodedClue && (
                        <div className="rounded-lg border border-cyan-500/20 bg-slate-900/70 px-4 py-3 text-center font-mono text-base font-semibold tracking-wider text-cyan-200">
                          {room.encodedClue[lang]}
                        </div>
                      )}

                      {isSolved ? (
                        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/25 p-4 text-sm leading-relaxed text-emerald-100">
                          {room.rewardInsight[lang]}
                        </div>
                      ) : (
                        <form
                          onSubmit={(e) => handleSecretRoomPuzzleSubmit(e, room)}
                          className="space-y-3"
                        >
                          <div className="flex flex-col gap-3 sm:flex-row">
                            <input
                              type="text"
                              value={roomAnswerInputs[room.id] || ''}
                              onChange={(e) =>
                                setRoomAnswerInputs((prev) => ({
                                  ...prev,
                                  [room.id]: e.target.value,
                                }))
                              }
                              placeholder={lang === 'ru' ? 'Введите ответ...' : 'Enter answer...'}
                              className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 font-mono text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                            />
                            <button
                              type="submit"
                              className="nova-glow-btn inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-xs font-semibold text-slate-950"
                            >
                              <Send className="h-3.5 w-3.5" />
                              <span>{lang === 'ru' ? 'Расшифровать' : 'Unlock Secret'}</span>
                            </button>
                          </div>

                          {rFeedback && (
                            <div
                              className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs ${
                                rFeedback.type === 'success'
                                  ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                                  : 'border-rose-500/40 bg-rose-950/30 text-rose-200'
                              }`}
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                              <span>{rFeedback.text}</span>
                            </div>
                          )}

                          {hintOpen ? (
                            <div className="rounded-lg border border-violet-500/30 bg-violet-950/25 px-3.5 py-2.5 text-xs text-violet-100">
                              {room.puzzleHint[lang]}
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                setRoomHintsShown((prev) => ({ ...prev, [room.id]: true }))
                              }
                              className="inline-flex items-center gap-1.5 text-xs text-violet-300 hover:text-violet-200"
                            >
                              <HelpCircle className="h-3.5 w-3.5" />
                              <span>{lang === 'ru' ? 'Подсказка' : 'Show Hint'}</span>
                            </button>
                          )}
                        </form>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* РЕЖИМ 3: ИТОГИ МИССИИ И КОНЦОВКИ */}
      {viewMode === 'endings' && (
        <section className="mt-8 space-y-8">
          {activeEnding ? (
            <div
              className={`nova-glass rounded-2xl p-6 sm:p-10 space-y-6 ${
                activeEnding.isSecret ? 'border-violet-400/60' : 'border-cyan-400/45'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-5">
                <div>
                  <div className="text-xs font-mono text-violet-300">
                    {activeEnding.subtitle[lang]}
                  </div>
                  <h2 className="mt-2 font-display text-3xl font-bold text-white">
                    {activeEnding.title[lang]}
                  </h2>
                </div>
                <Award className="h-8 w-8 text-cyan-300 shrink-0" />
              </div>

              <div className="space-y-4">
                {activeEnding.epilogue.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-base leading-relaxed text-slate-200">
                    {p[lang]}
                  </p>
                ))}
              </div>

              <div className="rounded-xl border border-cyan-500/25 bg-[#050812] p-5 flex items-start gap-4">
                <EchoEntityAvatar mood="awakened" />
                <div>
                  <div className="font-mono text-xs text-cyan-300">
                    {lang === 'ru' ? 'Финальное послание ECHO' : 'ECHO Final Transmission'}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-100">
                    {activeEnding.echoFinalWords[lang]}
                  </p>
                </div>
              </div>

              {/* Сводка решений игрока */}
              <div className="border-t border-slate-800 pt-6">
                <h3 className="font-display text-lg font-semibold text-white mb-4">
                  {lang === 'ru' ? 'Итоговая сводка экспедиции' : 'Final Mission Summary'}
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 text-sm">
                  <div className="rounded-xl border border-slate-800 bg-[#050812] p-4">
                    <div className="text-xs text-slate-400">
                      {lang === 'ru' ? 'Пройдено глав' : 'Chapters Cleared'}
                    </div>
                    <div className="mt-1 font-mono text-xl font-bold text-white">
                      {campaign.completedChapters.length} / {STORY_CHAPTERS.length}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-[#050812] p-4">
                    <div className="text-xs text-slate-400">
                      {lang === 'ru' ? 'Собрано улик' : 'Evidence Collected'}
                    </div>
                    <div className="mt-1 font-mono text-xl font-bold text-cyan-300">
                      {campaign.collectedEvidence.length} / {CAMPAIGN_EVIDENCE.length}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-[#050812] p-4">
                    <div className="text-xs text-slate-400">
                      {lang === 'ru' ? 'Отношение с ECHO' : 'ECHO Bond'}
                    </div>
                    <div className="mt-1 font-mono text-xl font-bold text-violet-300">
                      {campaign.trustScore >= 0 ? `+${campaign.trustScore}` : campaign.trustScore}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-[#050812] p-4">
                    <div className="text-xs text-slate-400">
                      {lang === 'ru' ? 'Открыто концовок' : 'Endings Unlocked'}
                    </div>
                    <div className="mt-1 font-mono text-xl font-bold text-emerald-300">
                      {campaign.unlockedEndings.length} / 5
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="nova-glass rounded-2xl p-8 text-center">
              <ShieldAlert className="mx-auto h-10 w-10 text-cyan-400/80" />
              <h2 className="mt-3 font-display text-2xl font-bold text-white">
                {lang === 'ru' ? 'Финал ещё впереди' : 'Finale Not Yet Reached'}
              </h2>
              <p className="mt-2 mx-auto max-w-md text-sm text-slate-300">
                {lang === 'ru'
                  ? 'Пройдите все 8 глав кампании «Потерянный сигнал», чтобы открыть итоговый отчёт и одну из концовок.'
                  : 'Complete all 8 chapters of The Lost Signal to unlock your final mission summary and reach an ending.'}
              </p>
              <button
                type="button"
                onClick={() => setViewMode('story')}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-xs font-semibold text-slate-950"
              >
                <Eye className="h-4 w-4" />
                <span>{lang === 'ru' ? 'Вернуться к сюжету' : 'Return to Story'}</span>
              </button>
            </div>
          )}

          {/* Галерея всех 5 концовок */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h3 className="font-display text-xl font-bold text-white">
                {lang === 'ru' ? 'Архив концовок (5 веток)' : 'Endings Archive (5 Branches)'}
              </h3>
              {campaign.completedChapters.includes(8) && (
                <button
                  type="button"
                  onClick={() => {
                    setViewingChapter(8);
                    setViewMode('story');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-cyan-200"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'ru'
                      ? 'Переиграть выбор Главы 8'
                      : 'Replay Chapter 8 Finale Choice'}
                  </span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {Object.values(STORY_ENDINGS).map((end) => {
                const unlocked = campaign.unlockedEndings.includes(end.id);
                return (
                  <div
                    key={end.id}
                    className={`rounded-xl border p-5 ${
                      unlocked
                        ? end.isSecret
                          ? 'nova-glass border-violet-400/55 bg-violet-950/20'
                          : 'nova-glass border-cyan-400/45'
                        : 'border-slate-800/80 bg-[#070A14]/65 opacity-70'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className={end.isSecret ? 'text-violet-300' : 'text-cyan-300'}>
                        {unlocked || !end.isSecret
                          ? end.badgeLabel[lang]
                          : lang === 'ru'
                            ? 'Засекречено'
                            : 'Classified'}
                      </span>
                      <span className={unlocked ? 'text-emerald-400' : 'text-slate-500'}>
                        {unlocked
                          ? lang === 'ru'
                            ? '✓ Открыта'
                            : '✓ Unlocked'
                          : lang === 'ru'
                            ? 'Закрыта'
                            : 'Locked'}
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-base font-bold text-white">
                      {unlocked
                        ? end.title[lang]
                        : end.id === 'dawn'
                          ? lang === 'ru'
                            ? 'Тайная концовка V'
                            : 'Secret Ending V'
                          : end.isSecret
                            ? lang === 'ru'
                              ? 'Секретная концовка IV'
                              : 'Secret Ending IV'
                            : end.title[lang]}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {unlocked
                        ? end.epilogue[0][lang]
                        : end.isSecret
                          ? lang === 'ru'
                            ? 'Условия скрыты. Ищите тайные подсказки, секретные комнаты и наблюдайте за реакцией ECHO.'
                            : 'Conditions classified. Uncover hidden clues, secret chambers, and pay attention to ECHO.'
                          : lang === 'ru'
                            ? 'Доступна при соответствующем финальном решении в Главе 8.'
                            : 'Reach Chapter 8 and select this final directive to unlock.'}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-medium text-slate-200 hover:border-cyan-400/50"
            >
              <FileSearch className="h-4 w-4 text-cyan-400" />
              <span>{lang === 'ru' ? 'Проверить достижения в профиле' : 'Check Profile Achievements'}</span>
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
