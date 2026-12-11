import {
  ACHIEVEMENTS,
  ARCHIVE_FILES,
  DECODER_PUZZLES,
  EXPLORER_RANKS,
  LOST_WORLDS,
  SIGNALS,
} from '../data/novaData';
import { STORY_CHAPTERS } from '../data/campaignData';
import {
  ArchiveFile,
  CampaignState,
  DailyState,
  ExplorerProgress,
  ExplorerRank,
  LostWorld,
} from '../types/nova';

const STORAGE_KEY = 'nova_unknown_explorer_v1';

export function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createInitialCampaign(): CampaignState {
  return {
    currentChapter: 1,
    completedChapters: [],
    dialogueDoneChapters: [],
    missionDoneChapters: [],
    choicesMade: {},
    echoRepliesMade: {},
    flags: [],
    trustScore: 0,
    collectedEvidence: [],
    unlockedSecretRooms: [],
    solvedSecretRooms: [],
    unlockedEndings: [],
    activeEndingId: null,
    campaignHintsUsed: 0,
  };
}

export function createInitialDaily(): DailyState {
  return {
    dateKey: getTodayDateKey(),
    completedIds: [],
  };
}

export function createInitialProgress(): ExplorerProgress {
  return {
    explorerName: 'Исследователь-01',
    language: 'ru',
    xp: 0,
    solvedSignals: [],
    solvedPuzzles: [],
    usedHints: [],
    discoveredWorlds: ['vaelora-ix', 'aethelgard-drift'],
    readArchives: [],
    lastSection: 'home',
    soundEnabled: true,
    joinedAt: new Date().toISOString(),
    campaign: createInitialCampaign(),
    daily: createInitialDaily(),
  };
}

export function reconcileUnlockedSecretRooms(campaign: CampaignState): string[] {
  const next = new Set(campaign.unlockedSecretRooms || []);

  // Room 1: Clue-triggered (found hidden chip in Chapter 2 Cargo Lock)
  if (campaign.flags.includes('found_secret_chip')) {
    next.add('room-zero-deck');
  }

  // Room 2: Unusual decision path (e.g. respected privacy + high trust / preserved omega, or isolated + preserved omega)
  const empatheticPath =
    campaign.flags.includes('respected_privacy') &&
    (campaign.trustScore >= 3 || campaign.flags.includes('preserved_omega'));
  const paradoxicalPath =
    campaign.flags.includes('isolated_echo') && campaign.flags.includes('preserved_omega');
  if (empatheticPath || paradoxicalPath || campaign.flags.includes('secret_rift_key')) {
    next.add('room-echo-core');
  }

  return Array.from(next);
}

export function loadProgress(): ExplorerProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<ExplorerProgress>;
    const base = createInitialProgress();
    const today = getTodayDateKey();

    const parsedCampaign = parsed.campaign;
    const baseCampaign = createInitialCampaign();
    const rawCampaign: CampaignState = parsedCampaign
      ? {
          currentChapter:
            typeof parsedCampaign.currentChapter === 'number'
              ? Math.min(STORY_CHAPTERS.length, Math.max(1, parsedCampaign.currentChapter))
              : 1,
          completedChapters: Array.isArray(parsedCampaign.completedChapters)
            ? parsedCampaign.completedChapters
            : [],
          dialogueDoneChapters: Array.isArray(parsedCampaign.dialogueDoneChapters)
            ? parsedCampaign.dialogueDoneChapters
            : [],
          missionDoneChapters: Array.isArray(parsedCampaign.missionDoneChapters)
            ? parsedCampaign.missionDoneChapters
            : [],
          choicesMade:
            parsedCampaign.choicesMade && typeof parsedCampaign.choicesMade === 'object'
              ? parsedCampaign.choicesMade
              : {},
          echoRepliesMade:
            parsedCampaign.echoRepliesMade && typeof parsedCampaign.echoRepliesMade === 'object'
              ? parsedCampaign.echoRepliesMade
              : {},
          flags: Array.isArray(parsedCampaign.flags) ? parsedCampaign.flags : [],
          trustScore:
            typeof parsedCampaign.trustScore === 'number' ? parsedCampaign.trustScore : 0,
          collectedEvidence: Array.isArray(parsedCampaign.collectedEvidence)
            ? parsedCampaign.collectedEvidence
            : [],
          unlockedSecretRooms: Array.isArray(parsedCampaign.unlockedSecretRooms)
            ? parsedCampaign.unlockedSecretRooms
            : [],
          solvedSecretRooms: Array.isArray(parsedCampaign.solvedSecretRooms)
            ? parsedCampaign.solvedSecretRooms
            : [],
          unlockedEndings: Array.isArray(parsedCampaign.unlockedEndings)
            ? parsedCampaign.unlockedEndings
            : [],
          activeEndingId:
            typeof parsedCampaign.activeEndingId === 'string'
              ? parsedCampaign.activeEndingId
              : null,
          campaignHintsUsed:
            typeof parsedCampaign.campaignHintsUsed === 'number'
              ? parsedCampaign.campaignHintsUsed
              : 0,
        }
      : baseCampaign;

    const campaign: CampaignState = {
      ...rawCampaign,
      unlockedSecretRooms: reconcileUnlockedSecretRooms(rawCampaign),
    };

    const parsedDaily = parsed.daily;
    const daily: DailyState =
      parsedDaily && parsedDaily.dateKey === today && Array.isArray(parsedDaily.completedIds)
        ? { dateKey: today, completedIds: parsedDaily.completedIds }
        : createInitialDaily();

    return {
      explorerName:
        typeof parsed.explorerName === 'string' && parsed.explorerName.trim()
          ? parsed.explorerName
          : base.explorerName,
      language: parsed.language === 'en' ? 'en' : 'ru',
      xp: typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) ? parsed.xp : 0,
      solvedSignals: Array.isArray(parsed.solvedSignals) ? parsed.solvedSignals : [],
      solvedPuzzles: Array.isArray(parsed.solvedPuzzles) ? parsed.solvedPuzzles : [],
      usedHints: Array.isArray(parsed.usedHints) ? parsed.usedHints : [],
      discoveredWorlds:
        Array.isArray(parsed.discoveredWorlds) && parsed.discoveredWorlds.length > 0
          ? parsed.discoveredWorlds
          : base.discoveredWorlds,
      readArchives: Array.isArray(parsed.readArchives) ? parsed.readArchives : [],
      lastSection: parsed.lastSection || 'home',
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      joinedAt: typeof parsed.joinedAt === 'string' ? parsed.joinedAt : base.joinedAt,
      campaign,
      daily,
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: ExplorerProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function clearProgress(): ExplorerProgress {
  const fresh = createInitialProgress();
  saveProgress(fresh);
  return fresh;
}

export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toUpperCase()
    .replace(/Ё/g, 'Е')
    .replace(/[^A-ZА-Я0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isAnswerMatch(userInput: string, accepted: string[]): boolean {
  const norm = normalizeAnswer(userInput);
  if (!norm) return false;
  return accepted.some((ans) => normalizeAnswer(ans) === norm);
}

export function getExplorerRank(xp: number): ExplorerRank {
  let current = EXPLORER_RANKS[0];
  for (const rank of EXPLORER_RANKS) {
    if (xp >= rank.minXp) {
      current = rank;
    }
  }
  return current;
}

export function getLevelProgressPercent(xp: number): number {
  const rank = getExplorerRank(xp);
  if (rank.nextLevelXp === null) return 100;
  const span = rank.nextLevelXp - rank.minXp;
  const gained = xp - rank.minXp;
  return Math.min(100, Math.max(0, Math.round((gained / span) * 100)));
}

export function isWorldUnlocked(world: LostWorld, progress: ExplorerProgress): boolean {
  if (world.unlockRequirement.type === 'initial') return true;
  if (world.unlockRequirement.type === 'xp') return progress.xp >= world.unlockRequirement.value;
  const totalMissions = progress.solvedSignals.length + progress.solvedPuzzles.length;
  return totalMissions >= world.unlockRequirement.value;
}

export function isArchiveUnlocked(file: ArchiveFile, progress: ExplorerProgress): boolean {
  const cond = file.unlockCondition;
  if (cond.type === 'initial') return true;
  if (cond.type === 'signal' && cond.targetId) {
    return progress.solvedSignals.includes(cond.targetId);
  }
  if (cond.type === 'puzzle' && cond.targetId) {
    return progress.solvedPuzzles.includes(cond.targetId);
  }
  if (cond.type === 'xp' && typeof cond.minXp === 'number') {
    return progress.xp >= cond.minXp;
  }
  if (cond.type === 'all_signals') {
    return progress.solvedSignals.length >= SIGNALS.length;
  }
  return false;
}

export function getUnlockedAchievementIds(progress: ExplorerProgress): string[] {
  return ACHIEVEMENTS.filter((a) => a.isUnlocked(progress)).map((a) => a.id);
}

export function getOverallCompletion(progress: ExplorerProgress): {
  completedMissions: number;
  totalMissions: number;
  unlockedWorlds: number;
  unlockedArchives: number;
  completedChapters: number;
  percent: number;
} {
  const completedMissions = progress.solvedSignals.length + progress.solvedPuzzles.length;
  const totalMissions = SIGNALS.length + DECODER_PUZZLES.length;
  const unlockedWorlds = LOST_WORLDS.filter((w) => isWorldUnlocked(w, progress)).length;
  const unlockedArchives = ARCHIVE_FILES.filter((f) => isArchiveUnlocked(f, progress)).length;
  const completedChapters = progress.campaign.completedChapters.length;

  const totalItems =
    totalMissions + LOST_WORLDS.length + ARCHIVE_FILES.length + STORY_CHAPTERS.length;
  const doneItems =
    completedMissions + unlockedWorlds + unlockedArchives + completedChapters;
  const percent = Math.min(100, Math.round((doneItems / totalItems) * 100));

  return {
    completedMissions,
    totalMissions,
    unlockedWorlds,
    unlockedArchives,
    completedChapters,
    percent,
  };
}
