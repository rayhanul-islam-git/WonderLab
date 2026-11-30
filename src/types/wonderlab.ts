export type Language = 'en' | 'bn';
export type ThemeMode = 'day' | 'night';
export type AgeGroup = 'explorer' | 'junior'; // explorer: 6-8, junior: 9-12

export interface LocalizedText {
  en: string;
  bn: string;
}

export type LabId = 'water-cycle' | 'volcano' | 'plant-growth';

export type NavSection =
  | 'universe'
  | 'virtual-lab'
  | 'real-lab'
  | 'missions'
  | 'journal'
  | 'parent';

export type ExperimentStage =
  | 'introduction'
  | 'hypothesis'
  | 'experiment'
  | 'observation'
  | 'explanation'
  | 'assessment'
  | 'reward';

export interface ChildProfile {
  id: string;
  displayName: string;
  ageGroup: AgeGroup;
  avatarId: string;
  xp: number;
  completedLabIds: LabId[];
  completedRealLabIds: LabId[];
  approvedRealLabIds: LabId[];
  earnedBadgeIds: string[];
  completedMissionIds: string[];
  quizScores: Partial<Record<LabId, { score: number; total: number; passed: boolean }>>;
  learningMinutes: number;
  createdAt: string;
}

export interface ParentAccount {
  id: string;
  name: string;
  email: string;
  pin: string; // 4-digit parent gate PIN
  allowVoiceNarration: boolean;
  showCaptions: boolean;
}

export interface ExperimentAttempt {
  id: string;
  childId: string;
  labId: LabId;
  attemptNumber: number;
  hypothesis: string;
  inputParameters: Record<string, number | string>;
  resultSummary: Record<string, number | string>;
  completed: boolean;
  timestamp: string;
}

export interface JournalEntry {
  id: string;
  childId: string;
  labId: LabId;
  hypothesis: string;
  whatIDid: string;
  observation: string;
  quickObservations: string[];
  conclusion: string;
  drawingDataUrl?: string;
  isRealLab: boolean;
  createdAt: string;
}

export interface SyncEvent {
  id: string; // Unique idempotency UUID to prevent duplicate rewards
  type: 'EXPERIMENT_COMPLETED' | 'MISSION_COMPLETED' | 'JOURNAL_SAVED' | 'REAL_LAB_COMPLETED' | 'PROFILE_UPDATED';
  payload: Record<string, unknown>;
  createdAt: string;
  synced: boolean;
}

export interface QuizQuestion {
  id: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface RealWorldActivity {
  labId: LabId;
  title: LocalizedText;
  ageSuitability: LocalizedText;
  learningObjective: LocalizedText;
  safetyRating: 'green' | 'amber';
  adultSupervisionRequired: boolean;
  materials: LocalizedText[];
  safetyNotes: LocalizedText[];
  preparation: LocalizedText[];
  steps: LocalizedText[];
  expectedObservations: LocalizedText[];
  scientificExplanation: LocalizedText;
  reflectionQuestions: LocalizedText[];
}

export interface LabDefinition {
  id: LabId;
  title: LocalizedText;
  shortTitle: LocalizedText;
  zoneName: LocalizedText;
  tagline: LocalizedText;
  color: string;
  accentHex: string;
  emoji: string;
  badgeId: string;
  learningObjectives: LocalizedText[];
  introStory: {
    explorer: LocalizedText;
    junior: LocalizedText;
  };
  hypothesisPrompt: LocalizedText;
  hypothesisChoices: LocalizedText[];
  scientificModelNote: LocalizedText;
  explanation: {
    explorer: LocalizedText;
    junior: LocalizedText;
  };
  quickObservations: LocalizedText[];
  quiz: QuizQuestion[];
  realActivity: RealWorldActivity;
}

export interface MissionDefinition {
  id: string;
  labId: LabId | 'any';
  title: LocalizedText;
  description: LocalizedText;
  rewardXp: number;
  type: 'virtual' | 'real' | 'journal' | 'quiz' | 'repeat';
}

export interface BadgeDefinition {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  icon: string;
  color: string;
  labId?: LabId;
}

export interface RankDefinition {
  level: number;
  title: LocalizedText;
  minXp: number;
  minMissions: number;
  emoji: string;
}
