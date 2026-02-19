import { XP_CONFIG } from "@/data/xp-config";

export function computeLevel(totalXP: number): {
  level: number;
  title: string;
  currentXP: number;
  xpForNext: number;
  progress: number;
} {
  const levels = XP_CONFIG.levels;
  let current: { level: number; title: string; xpRequired: number } = levels[0];

  for (const lvl of levels) {
    if (totalXP >= lvl.xpRequired) {
      current = lvl;
    } else {
      break;
    }
  }

  const nextLevel = levels.find((l) => l.level === current.level + 1);
  const xpIntoLevel = totalXP - current.xpRequired;
  const xpForNext = nextLevel
    ? nextLevel.xpRequired - current.xpRequired
    : 0;
  const progress = nextLevel ? xpIntoLevel / xpForNext : 1;

  return {
    level: current.level,
    title: current.title,
    currentXP: xpIntoLevel,
    xpForNext,
    progress: Math.min(progress, 1),
  };
}

export function calculateExerciseXP(
  baseXP: number,
  hintsUsed: number,
  attemptNumber: number,
  scoreRatio: number
): number {
  const { hintPenalty, retryPenalty, perfectBonus } = XP_CONFIG.scoring;

  let xp = baseXP * scoreRatio;

  // Hint penalty
  xp *= Math.max(0, 1 - hintPenalty * hintsUsed);

  // Retry penalty
  if (attemptNumber > 1) {
    xp *= Math.max(0.2, 1 - retryPenalty * (attemptNumber - 1));
  }

  // Perfect bonus for first try full score
  if (attemptNumber === 1 && scoreRatio >= 0.95) {
    xp *= perfectBonus;
  }

  return Math.round(xp);
}

export function getStars(scoreRatio: number): number {
  const { oneStar, twoStars, threeStars } = XP_CONFIG.stars;
  if (scoreRatio >= threeStars) return 3;
  if (scoreRatio >= twoStars) return 2;
  if (scoreRatio >= oneStar) return 1;
  return 0;
}
