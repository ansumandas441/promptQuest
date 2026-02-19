export const XP_CONFIG = {
  levels: [
    { level: 1, title: "Prompt Novice", xpRequired: 0 },
    { level: 2, title: "Prompt Apprentice", xpRequired: 100 },
    { level: 3, title: "Prompt Scribe", xpRequired: 250 },
    { level: 4, title: "Prompt Adept", xpRequired: 500 },
    { level: 5, title: "Prompt Tactician", xpRequired: 800 },
    { level: 6, title: "Prompt Strategist", xpRequired: 1200 },
    { level: 7, title: "Prompt Architect", xpRequired: 1700 },
    { level: 8, title: "Prompt Master", xpRequired: 2300 },
    { level: 9, title: "Prompt Sage", xpRequired: 3000 },
    { level: 10, title: "Prompt Legend", xpRequired: 4000 },
  ],
  scoring: {
    hintPenalty: 0.2,
    retryPenalty: 0.1,
    perfectBonus: 1.5,
    missionCompletionBonus: 50,
  },
  stars: {
    oneStar: 0.4,
    twoStars: 0.7,
    threeStars: 0.95,
  },
} as const;
