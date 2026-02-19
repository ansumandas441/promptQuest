export interface Realm {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  order: number;
  requiredLevel: number;
  missionIds: string[];
}

export interface Mission {
  id: string;
  realmId: string;
  title: string;
  narrativeIntro: string;
  narrativeOutro: string;
  sourceUrl: string;
  order: number;
  xpReward: number;
  lessonContent: LessonBlock[];
  exercises: Exercise[];
  prerequisites: string[];
}

export type LessonBlock =
  | { type: "text"; content: string }
  | { type: "heading"; content: string; level: 2 | 3 }
  | { type: "prompt-example"; prompt: string; output: string; annotation?: string }
  | { type: "comparison"; before: string; after: string; explanation: string }
  | { type: "key-concept"; title: string; content: string }
  | { type: "tip"; content: string };

export type Exercise =
  | MultipleChoiceExercise
  | FillInTheBlankExercise
  | DragAndDropExercise
  | PatternMatchExercise;

interface BaseExercise {
  id: string;
  missionId: string;
  order: number;
  title: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  xpReward: number;
  hints: string[];
  explanation: string;
}

export interface MultipleChoiceExercise extends BaseExercise {
  type: "multiple-choice";
  question: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  feedbackPerOption?: Record<string, string>;
}

export interface FillInTheBlankExercise extends BaseExercise {
  type: "fill-in-the-blank";
  template: string;
  blanks: {
    id: string;
    acceptedAnswers: string[];
    acceptedPatterns?: string[];
    placeholder?: string;
  }[];
}

export interface DragAndDropExercise extends BaseExercise {
  type: "drag-and-drop";
  instruction: string;
  items: { id: string; text: string }[];
  correctOrder: string[];
}

export interface PatternMatchExercise extends BaseExercise {
  type: "pattern-match";
  scenario: string;
  inputLabel: string;
  requiredPatterns: {
    pattern: string;
    description: string;
    points: number;
  }[];
  bonusPatterns?: {
    pattern: string;
    description: string;
    points: number;
  }[];
  maxScore: number;
  sampleAnswer: string;
}
