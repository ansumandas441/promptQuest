import type {
  Exercise,
  MultipleChoiceExercise,
  FillInTheBlankExercise,
  DragAndDropExercise,
  PatternMatchExercise,
} from "@/types/game";

export interface EvaluationResult {
  correct: boolean;
  scoreRatio: number;
  feedback: string;
  details?: string[];
}

export function evaluateExercise(
  exercise: Exercise,
  answer: unknown
): EvaluationResult {
  switch (exercise.type) {
    case "multiple-choice":
      return evaluateMultipleChoice(exercise, answer as string);
    case "fill-in-the-blank":
      return evaluateFillInTheBlank(exercise, answer as Record<string, string>);
    case "drag-and-drop":
      return evaluateDragAndDrop(exercise, answer as string[]);
    case "pattern-match":
      return evaluatePatternMatch(exercise, answer as string);
  }
}

function evaluateMultipleChoice(
  exercise: MultipleChoiceExercise,
  selectedId: string
): EvaluationResult {
  const correct = selectedId === exercise.correctOptionId;
  const feedback =
    exercise.feedbackPerOption?.[selectedId] ??
    (correct ? "Correct!" : "Not quite. Try again!");
  return { correct, scoreRatio: correct ? 1 : 0, feedback };
}

function evaluateFillInTheBlank(
  exercise: FillInTheBlankExercise,
  answers: Record<string, string>
): EvaluationResult {
  let correctCount = 0;
  const details: string[] = [];

  for (const blank of exercise.blanks) {
    const userAnswer = (answers[blank.id] ?? "").trim();
    const exactMatch = blank.acceptedAnswers.some(
      (a) => a.toLowerCase() === userAnswer.toLowerCase()
    );
    const patternMatch =
      !exactMatch &&
      blank.acceptedPatterns?.some((p) => new RegExp(p, "i").test(userAnswer));

    if (exactMatch || patternMatch) {
      correctCount++;
      details.push(`"${blank.id}": Correct!`);
    } else {
      details.push(
        `"${blank.id}": Expected something like "${blank.acceptedAnswers[0]}"`
      );
    }
  }

  const scoreRatio = exercise.blanks.length > 0 ? correctCount / exercise.blanks.length : 0;
  return {
    correct: scoreRatio === 1,
    scoreRatio,
    feedback:
      scoreRatio === 1
        ? "All blanks filled correctly!"
        : `${correctCount}/${exercise.blanks.length} correct.`,
    details,
  };
}

function evaluateDragAndDrop(
  exercise: DragAndDropExercise,
  userOrder: string[]
): EvaluationResult {
  let correctPositions = 0;
  const details: string[] = [];

  for (let i = 0; i < exercise.correctOrder.length; i++) {
    if (userOrder[i] === exercise.correctOrder[i]) {
      correctPositions++;
    } else {
      const item = exercise.items.find((it) => it.id === exercise.correctOrder[i]);
      details.push(`Position ${i + 1}: should be "${item?.text}"`);
    }
  }

  const scoreRatio =
    exercise.correctOrder.length > 0
      ? correctPositions / exercise.correctOrder.length
      : 0;

  return {
    correct: scoreRatio === 1,
    scoreRatio,
    feedback:
      scoreRatio === 1
        ? "Perfect order!"
        : `${correctPositions}/${exercise.correctOrder.length} in the correct position.`,
    details,
  };
}

function evaluatePatternMatch(
  exercise: PatternMatchExercise,
  answer: string
): EvaluationResult {
  let earnedPoints = 0;
  const matched: string[] = [];
  const missed: string[] = [];

  for (const req of exercise.requiredPatterns) {
    try {
      const regex = new RegExp(req.pattern, "i");
      if (regex.test(answer)) {
        earnedPoints += req.points;
        matched.push(req.description);
      } else {
        missed.push(req.description);
      }
    } catch {
      // Invalid regex, skip
    }
  }

  for (const bonus of exercise.bonusPatterns ?? []) {
    try {
      const regex = new RegExp(bonus.pattern, "i");
      if (regex.test(answer)) {
        earnedPoints += bonus.points;
        matched.push(`Bonus: ${bonus.description}`);
      }
    } catch {
      // Invalid regex, skip
    }
  }

  const scoreRatio = exercise.maxScore > 0 ? Math.min(earnedPoints / exercise.maxScore, 1) : 0;
  return {
    correct: scoreRatio >= 0.7,
    scoreRatio,
    feedback:
      scoreRatio >= 0.95
        ? "Excellent prompt!"
        : scoreRatio >= 0.7
          ? "Good job! You hit most of the key criteria."
          : scoreRatio >= 0.4
            ? "Decent attempt. Review the criteria below."
            : "Keep trying! Check the hints and criteria.",
    details: [...matched.map((m) => `✓ ${m}`), ...missed.map((m) => `✗ ${m}`)],
  };
}
