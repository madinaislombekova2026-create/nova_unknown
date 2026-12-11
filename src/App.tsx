import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { DailyMissions } from './components/DailyMissions';
import { ExplorerProfile } from './components/ExplorerProfile';
import { HomeLanding } from './components/HomeLanding';
import { LostSignalCampaign } from './components/LostSignalCampaign';
import { LostWorlds } from './components/LostWorlds';
import { MindDecoder } from './components/MindDecoder';
import { Navbar } from './components/Navbar';
import { SecretArchive } from './components/SecretArchive';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { UnknownSignals } from './components/UnknownSignals';
import { STORY_CHAPTERS } from './data/campaignData';
import { UI } from './data/uiStrings';
import {
  CampaignMission,
  CampaignState,
  DailyMission,
  DecoderPuzzle,
  EchoReplyOption,
  ExplorerProgress,
  Language,
  NavSection,
  SecretRoom,
  SignalTransmission,
  StoryChoice,
} from './types/nova';
import {
  clearProgress,
  getTodayDateKey,
  loadProgress,
  reconcileUnlockedSecretRooms,
  saveProgress,
} from './utils/progression';
import { playFeedbackTone } from './utils/sound';

export default function App() {
  const [progress, setProgress] = useState<ExplorerProgress>(() => loadProgress());
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [toast, setToast] = useState<string | null>(null);

  const lang = progress.language;

  const hasPreviousSession =
    progress.xp > 0 ||
    progress.solvedSignals.length > 0 ||
    progress.solvedPuzzles.length > 0 ||
    progress.readArchives.length > 0 ||
    progress.campaign.completedChapters.length > 0 ||
    progress.campaign.dialogueDoneChapters.length > 0;

  useEffect(() => {
    saveProgress(progress);
    document.documentElement.lang = progress.language;
  }, [progress]);

  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = canonicalUrl;
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleChangeLanguage = (nextLang: Language) => {
    playFeedbackTone('click', progress.soundEnabled);
    setProgress((prev) => ({
      ...prev,
      language: nextLang,
    }));
  };

  const handleNavigate = (section: NavSection) => {
    playFeedbackTone('click', progress.soundEnabled);
    setActiveSection(section);
    setProgress((prev) => ({
      ...prev,
      lastSection: section,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* Unknown Signals */
  const handleSolveSignal = (signal: SignalTransmission) => {
    setProgress((prev) => {
      if (prev.solvedSignals.includes(signal.id)) return prev;
      playFeedbackTone('unlock', prev.soundEnabled);
      return {
        ...prev,
        xp: prev.xp + signal.xpReward,
        solvedSignals: [...prev.solvedSignals, signal.id],
      };
    });
    setToast(
      lang === 'ru'
        ? signal.unlocksArchiveId
          ? `Сигнал ${signal.id} расшифрован · +${signal.xpReward} XP · Файл ${signal.unlocksArchiveId} открыт`
          : `Сигнал ${signal.id} расшифрован · +${signal.xpReward} XP`
        : signal.unlocksArchiveId
          ? `Signal ${signal.id} decoded · +${signal.xpReward} XP · Archive ${signal.unlocksArchiveId} unlocked`
          : `Signal ${signal.id} decoded · +${signal.xpReward} XP`
    );
  };

  /* Mind Decoder */
  const handleSolvePuzzle = (puzzle: DecoderPuzzle) => {
    setProgress((prev) => {
      if (prev.solvedPuzzles.includes(puzzle.id)) return prev;
      playFeedbackTone('success', prev.soundEnabled);
      return {
        ...prev,
        xp: prev.xp + puzzle.xpReward,
        solvedPuzzles: [...prev.solvedPuzzles, puzzle.id],
      };
    });
    setToast(
      lang === 'ru'
        ? `Решено: ${puzzle.title.ru} · +${puzzle.xpReward} XP`
        : `Solved: ${puzzle.title.en} · +${puzzle.xpReward} XP`
    );
  };

  const handleUseHint = (itemId: string) => {
    playFeedbackTone('click', progress.soundEnabled);
    setProgress((prev) => {
      if (prev.usedHints.includes(itemId)) return prev;
      return {
        ...prev,
        usedHints: [...prev.usedHints, itemId],
      };
    });
  };

  /* Campaign: The Lost Signal */
  const withReconciledRooms = (nextCampaign: CampaignState): CampaignState => ({
    ...nextCampaign,
    unlockedSecretRooms: reconcileUnlockedSecretRooms(nextCampaign),
  });

  const handleEchoReply = (chapterNumber: number, reply: EchoReplyOption) => {
    playFeedbackTone('click', progress.soundEnabled);
    setProgress((prev) => {
      const alreadyReplied = prev.campaign.dialogueDoneChapters.includes(chapterNumber);
      const nextFlags =
        reply.setsFlag && !prev.campaign.flags.includes(reply.setsFlag)
          ? [...prev.campaign.flags, reply.setsFlag]
          : prev.campaign.flags;
      const nextCampaign = withReconciledRooms({
        ...prev.campaign,
        dialogueDoneChapters: alreadyReplied
          ? prev.campaign.dialogueDoneChapters
          : [...prev.campaign.dialogueDoneChapters, chapterNumber],
        echoRepliesMade: {
          ...prev.campaign.echoRepliesMade,
          [chapterNumber]: alreadyReplied
            ? prev.campaign.echoRepliesMade[chapterNumber] || reply.id
            : reply.id,
        },
        trustScore: alreadyReplied
          ? prev.campaign.trustScore
          : prev.campaign.trustScore + reply.trustDelta,
        flags: nextFlags,
      });
      return {
        ...prev,
        campaign: nextCampaign,
      };
    });
  };

  const handleCompleteCampaignMission = (
    chapterNumber: number,
    mission: CampaignMission
  ) => {
    setProgress((prev) => {
      const alreadyDone = prev.campaign.missionDoneChapters.includes(chapterNumber);
      const nextEvidence = prev.campaign.collectedEvidence.includes(mission.rewardEvidenceId)
        ? prev.campaign.collectedEvidence
        : [...prev.campaign.collectedEvidence, mission.rewardEvidenceId];

      if (!alreadyDone) {
        playFeedbackTone('unlock', prev.soundEnabled);
      }

      return {
        ...prev,
        xp: alreadyDone ? prev.xp : prev.xp + mission.xpReward,
        campaign: {
          ...prev.campaign,
          missionDoneChapters: alreadyDone
            ? prev.campaign.missionDoneChapters
            : [...prev.campaign.missionDoneChapters, chapterNumber],
          collectedEvidence: nextEvidence,
        },
      };
    });

    setToast(
      lang === 'ru'
        ? `Миссия Главы ${chapterNumber} выполнена · +${mission.xpReward} XP · Получена улика`
        : `Chapter ${chapterNumber} mission cleared · +${mission.xpReward} XP · Evidence logged`
    );
  };

  const handleDiscoverSecretRoom = (flag: string, evidenceId: string) => {
    setProgress((prev) => {
      const hasFlag = prev.campaign.flags.includes(flag);
      const hasEv = prev.campaign.collectedEvidence.includes(evidenceId);
      const nextCampaign = withReconciledRooms({
        ...prev.campaign,
        flags: hasFlag ? prev.campaign.flags : [...prev.campaign.flags, flag],
        collectedEvidence: hasEv
          ? prev.campaign.collectedEvidence
          : [...prev.campaign.collectedEvidence, evidenceId],
      });
      if (hasFlag && hasEv && nextCampaign.unlockedSecretRooms.length === prev.campaign.unlockedSecretRooms.length) {
        return prev;
      }
      playFeedbackTone('unlock', prev.soundEnabled);
      return {
        ...prev,
        xp: hasFlag ? prev.xp : prev.xp + 75,
        campaign: nextCampaign,
      };
    });
    setToast(
      lang === 'ru'
        ? 'Обнаружена аномалия! Чип «Омега» найден, а во вкладке секретных комнат открылся новый отсек (+75 XP).'
        : 'Anomaly detected! Omega Chip logged and a hidden chamber appeared in Secret Chambers (+75 XP).'
    );
  };

  const handleUnlockSecretRoomByCode = (room: SecretRoom) => {
    setProgress((prev) => {
      if (prev.campaign.unlockedSecretRooms.includes(room.id)) return prev;
      playFeedbackTone('unlock', prev.soundEnabled);
      return {
        ...prev,
        campaign: {
          ...prev.campaign,
          unlockedSecretRooms: [...prev.campaign.unlockedSecretRooms, room.id],
        },
      };
    });
    setToast(
      lang === 'ru'
        ? `Скрытый отсек открыт: ${room.title.ru}`
        : `Secret Chamber unlocked: ${room.title.en}`
    );
  };

  const handleSolveSecretRoom = (room: SecretRoom) => {
    setProgress((prev) => {
      if (prev.campaign.solvedSecretRooms.includes(room.id)) return prev;
      playFeedbackTone('success', prev.soundEnabled);
      return {
        ...prev,
        xp: prev.xp + room.xpReward,
        campaign: {
          ...prev.campaign,
          solvedSecretRooms: [...prev.campaign.solvedSecretRooms, room.id],
        },
      };
    });
    setToast(
      lang === 'ru'
        ? `Тайна комнаты раскрыта: ${room.title.ru} · +${room.xpReward} XP`
        : `Chamber mystery solved: ${room.title.en} · +${room.xpReward} XP`
    );
  };

  const handleUseCampaignHint = () => {
    playFeedbackTone('click', progress.soundEnabled);
    setProgress((prev) => ({
      ...prev,
      campaign: {
        ...prev.campaign,
        campaignHintsUsed: prev.campaign.campaignHintsUsed + 1,
      },
    }));
  };

  const handleMakeCampaignChoice = (
    chapterId: string,
    chapterNumber: number,
    choice: StoryChoice
  ) => {
    playFeedbackTone('success', progress.soundEnabled);
    setProgress((prev) => {
      const prevChoice = prev.campaign.choicesMade[chapterId];
      const alreadyCompleted = prev.campaign.completedChapters.includes(chapterNumber);

      const addedFlags = [...(choice.setsFlags || [])];
      let nextFlags = [...prev.campaign.flags];
      for (const f of addedFlags) {
        if (!nextFlags.includes(f)) nextFlags.push(f);
      }

      let nextEvidence = [...prev.campaign.collectedEvidence];
      if (choice.id === 'ch4-secret-key' && !nextEvidence.includes('EV-SECRET-02')) {
        nextEvidence.push('EV-SECRET-02');
      }

      // Determine ending if Chapter 8
      let nextEndings = [...prev.campaign.unlockedEndings];
      let nextActiveEnding = prev.campaign.activeEndingId;
      if (chapterNumber === STORY_CHAPTERS.length) {
        const endingId = choice.id.replace('ending-', '');
        nextActiveEnding = endingId;
        if (!nextEndings.includes(endingId)) {
          nextEndings.push(endingId);
        }
      }

      const nextChapter = Math.min(
        STORY_CHAPTERS.length,
        Math.max(prev.campaign.currentChapter, chapterNumber + 1)
      );

      const bonusXp = !prevChoice && choice.xpBonus ? choice.xpBonus : 0;

      const nextCampaign = withReconciledRooms({
        ...prev.campaign,
        currentChapter: nextChapter,
        completedChapters: alreadyCompleted
          ? prev.campaign.completedChapters
          : [...prev.campaign.completedChapters, chapterNumber],
        choicesMade: {
          ...prev.campaign.choicesMade,
          [chapterId]: choice.id,
        },
        flags: nextFlags,
        trustScore: prevChoice
          ? prev.campaign.trustScore
          : prev.campaign.trustScore + choice.trustDelta,
        collectedEvidence: nextEvidence,
        unlockedEndings: nextEndings,
        activeEndingId: nextActiveEnding,
      });

      return {
        ...prev,
        xp: prev.xp + bonusXp,
        campaign: nextCampaign,
      };
    });

    // Notify subtly when unusual decisions unlock a secret chamber
    const potentialNext = reconcileUnlockedSecretRooms({
      ...progress.campaign,
      flags: Array.from(new Set([...progress.campaign.flags, ...(choice.setsFlags || [])])),
      trustScore: progress.campaign.choicesMade[chapterId]
        ? progress.campaign.trustScore
        : progress.campaign.trustScore + choice.trustDelta,
    });
    const newlyOpenedRoom = potentialNext.length > progress.campaign.unlockedSecretRooms.length;

    if (newlyOpenedRoom) {
      setToast(
        lang === 'ru'
          ? 'Ваши решения вызвали скрытый отклик! Проверьте «Секретные комнаты».'
          : 'Your decisions triggered a hidden resonance! Check Secret Chambers.'
      );
    } else if (choice.isHidden) {
      setToast(
        lang === 'ru'
          ? 'Активирован тайный путь! Скрытые архивы разблокированы.'
          : 'Secret path activated! Hidden telemetry unlocked.'
      );
    }
  };

  /* Daily Missions */
  const handleCompleteDaily = (mission: DailyMission) => {
    const todayKey = getTodayDateKey();
    setProgress((prev) => {
      const prevCompleted = prev.daily.dateKey === todayKey ? prev.daily.completedIds : [];
      if (prevCompleted.includes(mission.id)) return prev;
      playFeedbackTone('unlock', prev.soundEnabled);
      return {
        ...prev,
        xp: prev.xp + mission.xpReward,
        daily: {
          dateKey: todayKey,
          completedIds: [...prevCompleted, mission.id],
        },
      };
    });
    setToast(
      lang === 'ru'
        ? `Ежедневное задание выполнено · +${mission.xpReward} XP`
        : `Daily mission complete · +${mission.xpReward} XP`
    );
  };

  /* Worlds & Archive */
  const handleInspectWorld = (worldId: string) => {
    setProgress((prev) => {
      if (prev.discoveredWorlds.includes(worldId)) return prev;
      return {
        ...prev,
        discoveredWorlds: [...prev.discoveredWorlds, worldId],
      };
    });
  };

  const handleReadArchive = (archiveId: string) => {
    setProgress((prev) => {
      if (prev.readArchives.includes(archiveId)) return prev;
      return {
        ...prev,
        readArchives: [...prev.readArchives, archiveId],
      };
    });
  };

  const handleUpdateName = (name: string) => {
    setProgress((prev) => ({
      ...prev,
      explorerName: name,
    }));
    setToast(lang === 'ru' ? `Позывной обновлён: ${name}` : `Explorer callsign updated: ${name}`);
  };

  const handleToggleSound = () => {
    setProgress((prev) => {
      const next = !prev.soundEnabled;
      if (next) playFeedbackTone('click', true);
      return {
        ...prev,
        soundEnabled: next,
      };
    });
  };

  const handleResetProgress = () => {
    const currentLang = progress.language;
    const fresh = clearProgress();
    const withLang: ExplorerProgress = {
      ...fresh,
      language: currentLang,
      explorerName: currentLang === 'ru' ? 'Исследователь-01' : 'Explorer-01',
    };
    saveProgress(withLang);
    setProgress(withLang);
    setActiveSection('home');
    setToast(
      currentLang === 'ru'
        ? 'Весь прогресс исследователя сброшен.'
        : 'All explorer progress has been reset.'
    );
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#05070D] text-slate-100">
      <StarfieldCanvas />

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        progress={progress}
        lang={lang}
      />

      <main className="relative z-10 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeSection === 'home' && (
              <HomeLanding
                progress={progress}
                lang={lang}
                onChangeLanguage={handleChangeLanguage}
                onNavigate={handleNavigate}
                hasPreviousSession={hasPreviousSession}
              />
            )}
            {activeSection === 'campaign' && (
              <LostSignalCampaign
                progress={progress}
                lang={lang}
                onEchoReply={handleEchoReply}
                onCompleteMission={handleCompleteCampaignMission}
                onUseCampaignHint={handleUseCampaignHint}
                onDiscoverSecretRoom={handleDiscoverSecretRoom}
                onUnlockSecretRoomByCode={handleUnlockSecretRoomByCode}
                onSolveSecretRoom={handleSolveSecretRoom}
                onMakeChoice={handleMakeCampaignChoice}
                onNavigate={handleNavigate}
              />
            )}
            {activeSection === 'daily' && (
              <DailyMissions
                progress={progress}
                lang={lang}
                onCompleteDaily={handleCompleteDaily}
              />
            )}
            {activeSection === 'signals' && (
              <UnknownSignals
                progress={progress}
                lang={lang}
                onSolveSignal={handleSolveSignal}
                onUseHint={handleUseHint}
                onNavigate={handleNavigate}
              />
            )}
            {activeSection === 'decoder' && (
              <MindDecoder
                progress={progress}
                lang={lang}
                onSolvePuzzle={handleSolvePuzzle}
                onUseHint={handleUseHint}
                onNavigate={handleNavigate}
              />
            )}
            {activeSection === 'worlds' && (
              <LostWorlds
                progress={progress}
                lang={lang}
                onInspectWorld={handleInspectWorld}
                onNavigate={handleNavigate}
              />
            )}
            {activeSection === 'archive' && (
              <SecretArchive
                progress={progress}
                lang={lang}
                onReadArchive={handleReadArchive}
                onNavigate={handleNavigate}
              />
            )}
            {activeSection === 'profile' && (
              <ExplorerProfile
                progress={progress}
                lang={lang}
                onChangeLanguage={handleChangeLanguage}
                onUpdateName={handleUpdateName}
                onToggleSound={handleToggleSound}
                onResetProgress={handleResetProgress}
                onNavigate={handleNavigate}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="relative z-10 border-t border-slate-800/70 bg-[#05070D]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-slate-400 sm:px-6">
          <div className="font-display tracking-wider text-slate-300">
            NOVA<span className="text-cyan-400">//</span>UNKNOWN · {UI.footer.tagline[lang]}
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('campaign')}
              className="hover:text-cyan-300 transition-colors"
            >
              {UI.nav.campaign[lang]}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('daily')}
              className="hover:text-cyan-300 transition-colors"
            >
              {UI.nav.daily[lang]}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('signals')}
              className="hover:text-cyan-300 transition-colors"
            >
              {UI.nav.signals[lang]}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('decoder')}
              className="hover:text-cyan-300 transition-colors"
            >
              {UI.nav.decoder[lang]}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('worlds')}
              className="hover:text-cyan-300 transition-colors"
            >
              {UI.nav.worlds[lang]}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('archive')}
              className="hover:text-cyan-300 transition-colors"
            >
              {UI.nav.archive[lang]}
            </button>

            <div className="flex items-center gap-1 border-l border-slate-800 pl-4">
              <button
                type="button"
                onClick={() => handleChangeLanguage('ru')}
                className={`font-mono px-1.5 py-0.5 rounded ${
                  lang === 'ru' ? 'text-cyan-300 font-semibold' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                RU
              </button>
              <span className="text-slate-700">/</span>
              <button
                type="button"
                onClick={() => handleChangeLanguage('en')}
                className={`font-mono px-1.5 py-0.5 rounded ${
                  lang === 'en' ? 'text-cyan-300 font-semibold' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </footer>

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border border-cyan-400/50 bg-[#0A1124]/95 px-4 py-3 text-xs font-medium text-cyan-100 shadow-[0_0_28px_-4px_rgba(34,211,238,0.4)] backdrop-blur-xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
