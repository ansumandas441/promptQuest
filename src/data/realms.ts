import type { Realm } from "@/types/game";

export const REALMS: Realm[] = [
  {
    id: "foundations",
    title: "The Foundations",
    subtitle: "Where every prompt apprentice begins",
    description: "Master the fundamental building blocks of prompt engineering.",
    icon: "📜",
    color: "blue",
    order: 1,
    requiredLevel: 1,
    missionIds: ["intro-settings", "intro-basics", "intro-elements", "intro-tips"],
  },
  {
    id: "core-techniques",
    title: "Core Techniques",
    subtitle: "The essential methods of prompt craft",
    description: "Learn the most powerful and widely-used prompting techniques.",
    icon: "⚔️",
    color: "purple",
    order: 2,
    requiredLevel: 2,
    missionIds: ["tech-zero-shot", "tech-few-shot", "tech-cot", "tech-self-consistency"],
  },
];
