export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: AchievementCondition;
  xpBonus: number;
}

export type AchievementCondition =
  | { type: "missions-completed"; count: number }
  | { type: "realm-completed"; realmId: string }
  | { type: "total-xp"; threshold: number }
  | { type: "first-exercise" };
