export type Language = 'ru' | 'en';

export interface LocalizedText {
  ru: string;
  en: string;
}

export type NavSection =
  | 'home'
  | 'campaign'
  | 'daily'
  | 'signals'
  | 'decoder'
  | 'worlds'
  | 'archive'
  | 'profile';

export type Difficulty = 'Apprentice' | 'Specialist' | 'Cryptarch' | 'Abyssal';

export type PuzzleCategory = 'Sequence' | 'Logic' | 'Cipher' | 'Pattern' | 'Analysis';

export interface SignalTransmission {
  id: string;
  designation: LocalizedText;
  originWorldId: string;
  originWorldName: LocalizedText;
  frequencyGHz: string;
  sector: LocalizedText;
  timestamp: string;
  difficulty: Difficulty;
  cipherMethod: LocalizedText;
  mysteriousMessage: LocalizedText;
  encodedPayload: LocalizedText;
  challengePrompt: LocalizedText;
  acceptedAnswers: string[];
  hint: LocalizedText;
  decodedInsight: LocalizedText;
  xpReward: number;
  unlocksArchiveId?: string;
}

export interface PatternCell {
  shape: 'triangle' | 'square' | 'diamond' | 'circle';
  rings: number;
  rotation: number;
}

export interface DecoderOption {
  id: string;
  label: LocalizedText;
  pattern?: PatternCell;
}

export interface DecoderPuzzle {
  id: string;
  title: LocalizedText;
  category: PuzzleCategory;
  difficulty: Difficulty;
  prompt: LocalizedText;
  inputType: 'text' | 'choice';
  sequenceItems?: string[];
  matrixRows?: string[][];
  patternGrid?: (PatternCell | null)[];
  clues?: LocalizedText[];
  options?: DecoderOption[];
  acceptedAnswers: string[];
  hint: LocalizedText;
  explanation: LocalizedText;
  xpReward: number;
  unlocksArchiveId?: string;
}

export interface WorldUnlockRequirement {
  type: 'initial' | 'xp' | 'missions';
  value: number;
  label: LocalizedText;
}

export interface LostWorld {
  id: string;
  name: LocalizedText;
  designation: string;
  sector: LocalizedText;
  distanceLy: LocalizedText;
  imageUrl: string;
  accentHex: string;
  classification: LocalizedText;
  civilization: LocalizedText;
  atmosphere: LocalizedText;
  shortHistory: LocalizedText;
  discoveries: LocalizedText[];
  unlockRequirement: WorldUnlockRequirement;
  classifiedSignalId: string;
  classifiedDossier: {
    artifactName: LocalizedText;
    anomalyIndex: LocalizedText;
    surfaceCoordinates: LocalizedText;
    hiddenTruth: LocalizedText;
  };
}

export interface ArchiveUnlockCondition {
  type: 'initial' | 'signal' | 'puzzle' | 'xp' | 'all_signals';
  targetId?: string;
  minXp?: number;
  label: LocalizedText;
}

export interface ArchiveFile {
  id: string;
  code: string;
  title: LocalizedText;
  category: 'Classified Dossier' | 'Intercepted Log' | 'Field Report' | 'Artifact Study';
  clearance: LocalizedText;
  dateRecorded: string;
  summary: LocalizedText;
  content: LocalizedText[];
  hiddenNote: LocalizedText;
  relatedWorldId?: string;
  unlockCondition: ArchiveUnlockCondition;
}

/* ============================================================================
   THE LOST SIGNAL — STORY CAMPAIGN TYPES
   ============================================================================ */

export type CampaignMissionType =
  | 'cryptography'
  | 'hidden_clues'
  | 'memory'
  | 'pattern'
  | 'logic'
  | 'investigation';

export interface EvidenceItem {
  id: string;
  chapterNumber: number;
  title: LocalizedText;
  source: LocalizedText;
  summary: LocalizedText;
  isSecret?: boolean;
}

export interface EchoReplyOption {
  id: string;
  label: LocalizedText;
  echoResponse: LocalizedText;
  trustDelta: number;
  setsFlag?: string;
}

export interface CluesRoomNode {
  id: string;
  name: LocalizedText;
  scanLog: LocalizedText;
  hasClue: boolean;
  clueLabel?: LocalizedText;
  isSecretClue?: boolean;
}

export interface CampaignMission {
  type: CampaignMissionType;
  title: LocalizedText;
  briefing: LocalizedText;
  xpReward: number;
  echoHint: LocalizedText;
  /* Cryptography / Logic / Investigation text or choice */
  encodedText?: LocalizedText;
  acceptedAnswers?: string[];
  cluesList?: LocalizedText[];
  options?: { id: string; label: LocalizedText }[];
  /* Hidden clues scanner */
  rooms?: CluesRoomNode[];
  requiredCluesCount?: number;
  /* Memory challenge */
  memorySequence?: number[];
  /* Pattern matrix */
  patternGrid?: (PatternCell | null)[];
  patternOptions?: DecoderOption[];
  /* Evidence awarded upon completion */
  rewardEvidenceId: string;
  secretEvidenceId?: string;
}

export interface StoryChoice {
  id: string;
  label: LocalizedText;
  consequencePreview: LocalizedText;
  echoReaction: LocalizedText;
  trustDelta: number;
  setsFlags?: string[];
  requiresFlag?: string;
  requiresSolvedRoomsCount?: number;
  requiresMinTrust?: number;
  requiresNotFlag?: string;
  isHidden?: boolean;
  xpBonus?: number;
}

export interface TrustEventBranch {
  title: LocalizedText;
  text: LocalizedText;
}

export interface SecretRoom {
  id: 'room-zero-deck' | 'room-echo-core' | 'room-sixth-vector';
  code: string;
  title: LocalizedText;
  discoveredVia: LocalizedText;
  atmosphere: LocalizedText;
  secretMessage: LocalizedText;
  puzzlePrompt: LocalizedText;
  encodedClue?: LocalizedText;
  acceptedAnswers: string[];
  puzzleHint: LocalizedText;
  rewardInsight: LocalizedText;
  xpReward: number;
}

export interface StoryChapter {
  number: number;
  id: string;
  title: LocalizedText;
  location: LocalizedText;
  cinematicIntro: LocalizedText;
  echoOpening: LocalizedText;
  echoFriendlyAlt?: LocalizedText;
  echoCrypticAlt?: LocalizedText;
  echoSkepticalAlt?: LocalizedText;
  echoFlagReactions?: { flag: string; line: LocalizedText }[];
  trustEvent?: {
    friendly: TrustEventBranch;
    cryptic: TrustEventBranch;
  };
  echoReplies: EchoReplyOption[];
  mission: CampaignMission;
  choices: StoryChoice[];
}

export interface StoryEnding {
  id: 'return' | 'symbiosis' | 'quarantine' | 'convergence' | 'dawn';
  title: LocalizedText;
  subtitle: LocalizedText;
  isSecret?: boolean;
  epilogue: LocalizedText[];
  echoFinalWords: LocalizedText;
  badgeLabel: LocalizedText;
}

export interface CampaignState {
  currentChapter: number;
  completedChapters: number[];
  dialogueDoneChapters: number[];
  missionDoneChapters: number[];
  choicesMade: Record<string, string>;
  echoRepliesMade: Record<number, string>;
  flags: string[];
  trustScore: number;
  collectedEvidence: string[];
  unlockedSecretRooms: string[];
  solvedSecretRooms: string[];
  unlockedEndings: string[];
  activeEndingId: string | null;
  campaignHintsUsed: number;
}

export interface DailyMission {
  id: string;
  title: LocalizedText;
  category: 'Cipher' | 'Sequence' | 'Logic';
  prompt: LocalizedText;
  payload?: string;
  options?: { id: string; label: LocalizedText }[];
  acceptedAnswers: string[];
  hint: LocalizedText;
  xpReward: number;
}

export interface DailyState {
  dateKey: string;
  completedIds: string[];
}

export interface ExplorerProgress {
  explorerName: string;
  language: Language;
  xp: number;
  solvedSignals: string[];
  solvedPuzzles: string[];
  usedHints: string[];
  discoveredWorlds: string[];
  readArchives: string[];
  lastSection: NavSection;
  soundEnabled: boolean;
  joinedAt: string;
  campaign: CampaignState;
  daily: DailyState;
}

export interface ExplorerRank {
  level: number;
  title: LocalizedText;
  minXp: number;
  nextLevelXp: number | null;
}

export interface Achievement {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  rare?: boolean;
  isUnlocked: (progress: ExplorerProgress) => boolean;
}
