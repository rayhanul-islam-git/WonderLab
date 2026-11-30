import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  AgeGroup,
  ChildProfile,
  ExperimentAttempt,
  JournalEntry,
  LabId,
  Language,
  NavSection,
  ParentAccount,
  SyncEvent,
  ThemeMode,
} from '../types/wonderlab';
import { MISSIONS } from '../data/labsData';

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

interface WonderLabState {
  // UI & Preferences
  theme: ThemeMode;
  language: Language;
  activeSection: NavSection;
  activeLabId: LabId;
  isOnline: boolean;

  // Parent & Child Profiles
  parent: ParentAccount;
  children: ChildProfile[];
  activeChildId: string;

  // Records & Offline Sync Queue
  attempts: ExperimentAttempt[];
  journalEntries: JournalEntry[];
  syncQueue: SyncEvent[];

  // Actions
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  setActiveSection: (section: NavSection) => void;
  openLab: (labId: LabId, target?: 'virtual-lab' | 'real-lab') => void;
  setOnlineStatus: (online: boolean) => void;

  // Profile management
  selectChild: (childId: string) => void;
  addChildProfile: (displayName: string, ageGroup: AgeGroup, avatarId: string) => void;
  updateChildAgeGroup: (childId: string, ageGroup: AgeGroup) => void;
  updateParentSettings: (patch: Partial<ParentAccount>) => void;

  // Learning & Gamification actions
  recordExperimentAttempt: (
    labId: LabId,
    hypothesis: string,
    inputParameters: Record<string, number | string>,
    resultSummary: Record<string, number | string>,
    completed: boolean
  ) => void;
  completeQuiz: (labId: LabId, score: number, total: number) => void;
  approveRealLab: (childId: string, labId: LabId) => void;
  completeRealLab: (labId: LabId) => void;
  addJournalEntry: (entry: Omit<JournalEntry, 'id' | 'childId' | 'createdAt'>) => void;
  flushSyncQueue: () => void;
  resetDemoData: () => void;
}

const DEFAULT_PARENT: ParentAccount = {
  id: 'parent-demo-1',
  name: 'Parent Guardian',
  email: 'parent@wonderlab.edu',
  pin: '1234',
  allowVoiceNarration: true,
  showCaptions: true,
};

const DEFAULT_CHILDREN: ChildProfile[] = [
  {
    id: 'child-explorer-1',
    displayName: 'Ayaan',
    ageGroup: 'explorer',
    avatarId: 'astronaut',
    xp: 40,
    completedLabIds: [],
    completedRealLabIds: [],
    approvedRealLabIds: ['plant-growth'],
    earnedBadgeIds: [],
    completedMissionIds: [],
    quizScores: {},
    learningMinutes: 12,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'child-junior-2',
    displayName: 'Maya',
    ageGroup: 'junior',
    avatarId: 'chemist',
    xp: 95,
    completedLabIds: [],
    completedRealLabIds: [],
    approvedRealLabIds: ['water-cycle', 'volcano', 'plant-growth'],
    earnedBadgeIds: [],
    completedMissionIds: [],
    quizScores: {},
    learningMinutes: 25,
    createdAt: new Date().toISOString(),
  },
];

function evaluateRewards(
  child: ChildProfile,
  attemptsCount: number,
  journalCount: number
): ChildProfile {
  const missions = new Set(child.completedMissionIds);
  const badges = new Set(child.earnedBadgeIds);
  let bonusXp = 0;

  const grantMission = (missionId: string) => {
    if (!missions.has(missionId)) {
      missions.add(missionId);
      const def = MISSIONS.find((m) => m.id === missionId);
      if (def) bonusXp += def.rewardXp;
    }
  };

  if (child.completedLabIds.includes('water-cycle')) {
    grantMission('m-water-virtual');
    badges.add('water-scientist');
  }
  if (child.completedLabIds.includes('volcano')) {
    grantMission('m-volcano-virtual');
    badges.add('volcano-explorer');
  }
  if (child.completedLabIds.includes('plant-growth')) {
    grantMission('m-plant-virtual');
    badges.add('green-scientist');
  }

  if (child.completedRealLabIds.includes('water-cycle')) grantMission('m-water-real');
  if (child.completedRealLabIds.includes('volcano')) grantMission('m-volcano-real');
  if (child.completedRealLabIds.includes('plant-growth')) grantMission('m-plant-real');
  if (child.completedRealLabIds.length > 0) badges.add('hands-on-hero');

  if (journalCount >= 1) grantMission('m-journal-first');
  if (journalCount >= 2) badges.add('curious-journaler');
  if (attemptsCount >= 2) grantMission('m-repeat-curious');

  return {
    ...child,
    xp: child.xp + bonusXp,
    completedMissionIds: Array.from(missions),
    earnedBadgeIds: Array.from(badges),
  };
}

export const useWonderLabStore = create<WonderLabState>()(
  persist(
    (set, get) => ({
      theme: 'night',
      language: 'en',
      activeSection: 'universe',
      activeLabId: 'water-cycle',
      isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,

      parent: DEFAULT_PARENT,
      children: DEFAULT_CHILDREN,
      activeChildId: DEFAULT_CHILDREN[0].id,

      attempts: [],
      journalEntries: [],
      syncQueue: [],

      toggleTheme: () =>
        set((s) => ({ theme: s.theme === 'day' ? 'night' : 'day' })),
      setTheme: (theme) => set({ theme }),

      toggleLanguage: () =>
        set((s) => ({ language: s.language === 'en' ? 'bn' : 'en' })),
      setLanguage: (language) => set({ language }),

      setActiveSection: (activeSection) => set({ activeSection }),

      openLab: (labId, target = 'virtual-lab') =>
        set({ activeLabId: labId, activeSection: target }),

      setOnlineStatus: (isOnline) => set({ isOnline }),

      selectChild: (activeChildId) => set({ activeChildId }),

      addChildProfile: (displayName, ageGroup, avatarId) => {
        const cleanName = displayName.trim();
        if (!cleanName) return;
        const newChild: ChildProfile = {
          id: uid('child'),
          displayName: cleanName,
          ageGroup,
          avatarId,
          xp: 20,
          completedLabIds: [],
          completedRealLabIds: [],
          approvedRealLabIds: ['plant-growth'],
          earnedBadgeIds: [],
          completedMissionIds: [],
          quizScores: {},
          learningMinutes: 0,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({
          children: [...s.children, newChild],
          activeChildId: newChild.id,
          syncQueue: [
            ...s.syncQueue,
            {
              id: uid('sync'),
              type: 'PROFILE_UPDATED',
              payload: { childId: newChild.id, displayName: cleanName, ageGroup },
              createdAt: new Date().toISOString(),
              synced: false,
            },
          ],
        }));
      },

      updateChildAgeGroup: (childId, ageGroup) =>
        set((s) => ({
          children: s.children.map((c) =>
            c.id === childId ? { ...c, ageGroup } : c
          ),
        })),

      updateParentSettings: (patch) =>
        set((s) => ({ parent: { ...s.parent, ...patch } })),

      recordExperimentAttempt: (labId, hypothesis, inputParameters, resultSummary, completed) => {
        const state = get();
        const childId = state.activeChildId;
        const prevAttempts = state.attempts.filter(
          (a) => a.childId === childId && a.labId === labId
        );
        const attempt: ExperimentAttempt = {
          id: uid('att'),
          childId,
          labId,
          attemptNumber: prevAttempts.length + 1,
          hypothesis,
          inputParameters,
          resultSummary,
          completed,
          timestamp: new Date().toISOString(),
        };

        const nextAttempts = [attempt, ...state.attempts];
        const childAttemptsCount = nextAttempts.filter((a) => a.childId === childId).length;
        const childJournalCount = state.journalEntries.filter((j) => j.childId === childId).length;

        const nextChildren = state.children.map((c) => {
          if (c.id !== childId) return c;
          const completedLabs = completed
            ? Array.from(new Set([...c.completedLabIds, labId]))
            : c.completedLabIds;
          const baseXp = completed ? 45 : 15;
          return evaluateRewards(
            {
              ...c,
              xp: c.xp + baseXp,
              completedLabIds: completedLabs,
              learningMinutes: c.learningMinutes + 4,
            },
            childAttemptsCount,
            childJournalCount
          );
        });

        set({
          attempts: nextAttempts,
          children: nextChildren,
          syncQueue: [
            ...state.syncQueue,
            {
              id: uid('sync'),
              type: 'EXPERIMENT_COMPLETED',
              payload: { childId, labId, completed, attemptNumber: attempt.attemptNumber },
              createdAt: new Date().toISOString(),
              synced: false,
            },
          ],
        });
      },

      completeQuiz: (labId, score, total) => {
        const state = get();
        const childId = state.activeChildId;
        const passed = score >= Math.ceil(total * 0.5);
        const childAttemptsCount = state.attempts.filter((a) => a.childId === childId).length;
        const childJournalCount = state.journalEntries.filter((j) => j.childId === childId).length;

        const nextChildren = state.children.map((c) => {
          if (c.id !== childId) return c;
          const prev = c.quizScores[labId];
          const xpGain = prev?.passed ? 10 : 35;
          const completedLabs = passed
            ? Array.from(new Set([...c.completedLabIds, labId]))
            : c.completedLabIds;
          return evaluateRewards(
            {
              ...c,
              xp: c.xp + xpGain,
              completedLabIds: completedLabs,
              quizScores: {
                ...c.quizScores,
                [labId]: { score, total, passed },
              },
              learningMinutes: c.learningMinutes + 2,
            },
            childAttemptsCount,
            childJournalCount
          );
        });

        set({ children: nextChildren });
      },

      approveRealLab: (childId, labId) =>
        set((s) => ({
          children: s.children.map((c) =>
            c.id === childId
              ? {
                  ...c,
                  approvedRealLabIds: Array.from(new Set([...c.approvedRealLabIds, labId])),
                }
              : c
          ),
        })),

      completeRealLab: (labId) => {
        const state = get();
        const childId = state.activeChildId;
        const childAttemptsCount = state.attempts.filter((a) => a.childId === childId).length;
        const childJournalCount = state.journalEntries.filter((j) => j.childId === childId).length;

        const nextChildren = state.children.map((c) => {
          if (c.id !== childId) return c;
          const alreadyDone = c.completedRealLabIds.includes(labId);
          return evaluateRewards(
            {
              ...c,
              xp: c.xp + (alreadyDone ? 15 : 50),
              completedRealLabIds: Array.from(new Set([...c.completedRealLabIds, labId])),
              learningMinutes: c.learningMinutes + 6,
            },
            childAttemptsCount,
            childJournalCount
          );
        });

        set({
          children: nextChildren,
          syncQueue: [
            ...state.syncQueue,
            {
              id: uid('sync'),
              type: 'REAL_LAB_COMPLETED',
              payload: { childId, labId },
              createdAt: new Date().toISOString(),
              synced: false,
            },
          ],
        });
      },

      addJournalEntry: (entry) => {
        const state = get();
        const childId = state.activeChildId;
        const newEntry: JournalEntry = {
          ...entry,
          id: uid('jrn'),
          childId,
          createdAt: new Date().toISOString(),
        };
        const nextEntries = [newEntry, ...state.journalEntries];
        const childAttemptsCount = state.attempts.filter((a) => a.childId === childId).length;
        const childJournalCount = nextEntries.filter((j) => j.childId === childId).length;

        const nextChildren = state.children.map((c) => {
          if (c.id !== childId) return c;
          return evaluateRewards(
            {
              ...c,
              xp: c.xp + 25,
              learningMinutes: c.learningMinutes + 3,
            },
            childAttemptsCount,
            childJournalCount
          );
        });

        set({
          journalEntries: nextEntries,
          children: nextChildren,
          syncQueue: [
            ...state.syncQueue,
            {
              id: uid('sync'),
              type: 'JOURNAL_SAVED',
              payload: { childId, labId: entry.labId, entryId: newEntry.id },
              createdAt: new Date().toISOString(),
              synced: false,
            },
          ],
        });
      },

      flushSyncQueue: () =>
        set((s) => ({
          syncQueue: s.syncQueue.map((e) => ({ ...e, synced: true })),
        })),

      resetDemoData: () =>
        set({
          parent: DEFAULT_PARENT,
          children: DEFAULT_CHILDREN,
          activeChildId: DEFAULT_CHILDREN[0].id,
          attempts: [],
          journalEntries: [],
          syncQueue: [],
        }),
    }),
    {
      name: 'wonderlab-offline-v1',
    }
  )
);
