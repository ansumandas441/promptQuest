export interface PlayerProgress {
  version: number;
  playerName: string;
  totalXP: number;
  level: number;
  exerciseAttempts: Record<string, ExerciseAttempt>;
  completedMissions: string[];
  unlockedRealms: string[];
  achievements: string[];
  hintsUsed: Record<string, number>;
  createdAt: string;
  updatedAt: string;
}

export interface ExerciseAttempt {
  exerciseId: string;
  score: number;
  xpEarned: number;
  completed: boolean;
  attempts: number;
  lastAttemptDate: string;
}
