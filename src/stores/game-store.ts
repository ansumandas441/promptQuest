import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PlayerProgress, ExerciseAttempt } from "@/types/progress";
import { computeLevel } from "@/lib/xp";

const DEFAULT_PROGRESS: PlayerProgress = {
  version: 1,
  playerName: "",
  totalXP: 0,
  level: 1,
  exerciseAttempts: {},
  completedMissions: [],
  unlockedRealms: ["foundations"],
  achievements: [],
  hintsUsed: {},
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

interface GameStore {
  progress: PlayerProgress;
  isInitialized: boolean;

  initPlayer: (name: string) => void;
  completeExercise: (
    exerciseId: string,
    score: number,
    xpEarned: number
  ) => void;
  completeMission: (missionId: string) => void;
  unlockRealm: (realmId: string) => void;
  useHint: (exerciseId: string) => void;
  earnAchievement: (achievementId: string) => void;
  resetProgress: () => void;
}

export const useGameStore = create<GameStore>()(
  persist(
    (set) => ({
      progress: DEFAULT_PROGRESS,
      isInitialized: false,

      initPlayer: (name: string) =>
        set((state) => ({
          isInitialized: true,
          progress: {
            ...state.progress,
            playerName: name,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
        })),

      completeExercise: (
        exerciseId: string,
        score: number,
        xpEarned: number
      ) =>
        set((state) => {
          const existing = state.progress.exerciseAttempts[exerciseId];
          // Only add XP if this attempt earned more than previous best
          const previousBestXP = existing?.xpEarned ?? 0;
          const xpDelta = Math.max(0, xpEarned - previousBestXP);
          const newTotalXP = state.progress.totalXP + xpDelta;

          const attempt: ExerciseAttempt = {
            exerciseId,
            score: Math.max(score, existing?.score ?? 0),
            xpEarned: Math.max(xpEarned, previousBestXP),
            completed: true,
            attempts: (existing?.attempts ?? 0) + 1,
            lastAttemptDate: new Date().toISOString(),
          };

          return {
            progress: {
              ...state.progress,
              totalXP: newTotalXP,
              level: computeLevel(newTotalXP).level,
              exerciseAttempts: {
                ...state.progress.exerciseAttempts,
                [exerciseId]: attempt,
              },
              updatedAt: new Date().toISOString(),
            },
          };
        }),

      completeMission: (missionId: string) =>
        set((state) => {
          if (state.progress.completedMissions.includes(missionId)) {
            return state;
          }
          const newXP = state.progress.totalXP + 50; // mission completion bonus
          return {
            progress: {
              ...state.progress,
              completedMissions: [
                ...state.progress.completedMissions,
                missionId,
              ],
              totalXP: newXP,
              level: computeLevel(newXP).level,
              updatedAt: new Date().toISOString(),
            },
          };
        }),

      unlockRealm: (realmId: string) =>
        set((state) => {
          if (state.progress.unlockedRealms.includes(realmId)) return state;
          return {
            progress: {
              ...state.progress,
              unlockedRealms: [...state.progress.unlockedRealms, realmId],
              updatedAt: new Date().toISOString(),
            },
          };
        }),

      useHint: (exerciseId: string) =>
        set((state) => ({
          progress: {
            ...state.progress,
            hintsUsed: {
              ...state.progress.hintsUsed,
              [exerciseId]: (state.progress.hintsUsed[exerciseId] ?? 0) + 1,
            },
            updatedAt: new Date().toISOString(),
          },
        })),

      earnAchievement: (achievementId: string) =>
        set((state) => {
          if (state.progress.achievements.includes(achievementId)) return state;
          return {
            progress: {
              ...state.progress,
              achievements: [...state.progress.achievements, achievementId],
              updatedAt: new Date().toISOString(),
            },
          };
        }),

      resetProgress: () =>
        set({
          progress: { ...DEFAULT_PROGRESS, createdAt: new Date().toISOString() },
          isInitialized: false,
        }),
    }),
    {
      name: "prompt-quest-progress",
      version: 1,
    }
  )
);
