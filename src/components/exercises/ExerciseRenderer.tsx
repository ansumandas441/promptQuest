"use client";

import { useState, useCallback } from "react";
import { cn } from "@/utils/cn";
import type { Exercise } from "@/types/game";
import { evaluateExercise, type EvaluationResult } from "@/lib/scoring";
import { calculateExerciseXP, getStars } from "@/lib/xp";
import { useGameStore } from "@/stores/game-store";
import { MultipleChoice } from "./MultipleChoice";
import { FillInTheBlank } from "./FillInTheBlank";
import { DragAndDrop } from "./DragAndDrop";
import { PatternMatch } from "./PatternMatch";
import { StarRating } from "@/components/ui/StarRating";

export function ExerciseRenderer({
  exercise,
  onComplete,
}: {
  exercise: Exercise;
  onComplete?: () => void;
}) {
  const [result, setResult] = useState<EvaluationResult | null>(null);
  const [revealedHints, setRevealedHints] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [earned, setEarned] = useState<{ xp: number; stars: number } | null>(null);

  const completeExercise = useGameStore((s) => s.completeExercise);
  const useHint = useGameStore((s) => s.useHint);
  const existingAttempt = useGameStore(
    (s) => s.progress.exerciseAttempts[exercise.id]
  );

  const handleSubmit = useCallback(
    (answer: unknown) => {
      const evaluation = evaluateExercise(exercise, answer);
      setResult(evaluation);
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);

      const stars = getStars(evaluation.scoreRatio);
      const xp = calculateExerciseXP(
        exercise.xpReward,
        revealedHints,
        newAttempts,
        evaluation.scoreRatio
      );
      setEarned({ xp, stars });
      completeExercise(exercise.id, stars, xp);
    },
    [exercise, attempts, revealedHints, completeExercise]
  );

  const handleRevealHint = () => {
    if (revealedHints < exercise.hints.length) {
      useHint(exercise.id);
      setRevealedHints((prev) => prev + 1);
    }
  };

  const handleTryAgain = () => {
    setResult(null);
    setEarned(null);
  };

  const alreadyCompleted = existingAttempt?.completed && !result;

  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6">
      {/* Header */}
      <div className="mb-4 flex items-start justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <span
              className={cn(
                "rounded px-2 py-0.5 text-[10px] font-bold uppercase",
                exercise.difficulty === "beginner" && "bg-green-500/20 text-green-400",
                exercise.difficulty === "intermediate" && "bg-yellow-500/20 text-yellow-400",
                exercise.difficulty === "advanced" && "bg-red-500/20 text-red-400"
              )}
            >
              {exercise.difficulty}
            </span>
            <span className="text-[10px] text-slate-500">
              {exercise.xpReward} XP
            </span>
            {alreadyCompleted && (
              <StarRating stars={existingAttempt.score} size="sm" />
            )}
          </div>
          <h3 className="text-lg font-semibold text-white">{exercise.title}</h3>
          <p className="mt-1 text-sm text-slate-400">{exercise.description}</p>
        </div>
      </div>

      {/* Exercise body */}
      {!result ? (
        <div className="mt-4">
          {exercise.type === "multiple-choice" && (
            <MultipleChoice exercise={exercise} onSubmit={handleSubmit} />
          )}
          {exercise.type === "fill-in-the-blank" && (
            <FillInTheBlank exercise={exercise} onSubmit={handleSubmit} />
          )}
          {exercise.type === "drag-and-drop" && (
            <DragAndDrop exercise={exercise} onSubmit={handleSubmit} />
          )}
          {exercise.type === "pattern-match" && (
            <PatternMatch exercise={exercise} onSubmit={handleSubmit} />
          )}

          {/* Hints */}
          {exercise.hints.length > 0 && (
            <div className="mt-4">
              {revealedHints > 0 && (
                <div className="mb-2 space-y-1">
                  {exercise.hints.slice(0, revealedHints).map((hint, i) => (
                    <p key={i} className="text-sm text-amber-400/80">
                      💡 Hint {i + 1}: {hint}
                    </p>
                  ))}
                </div>
              )}
              {revealedHints < exercise.hints.length && (
                <button
                  onClick={handleRevealHint}
                  className="text-xs text-slate-500 underline transition-colors hover:text-amber-400"
                >
                  Show hint ({revealedHints + 1}/{exercise.hints.length}) — costs 20% XP
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        /* Result feedback */
        <div className="mt-4 space-y-4">
          <div
            className={cn(
              "rounded-lg border p-4",
              result.correct
                ? "border-green-500/30 bg-green-500/10"
                : "border-orange-500/30 bg-orange-500/10"
            )}
          >
            <div className="flex items-center gap-2">
              <span className="text-xl">
                {result.correct ? "✅" : "❌"}
              </span>
              <p
                className={cn(
                  "font-medium",
                  result.correct ? "text-green-400" : "text-orange-400"
                )}
              >
                {result.feedback}
              </p>
            </div>

            {result.details && result.details.length > 0 && (
              <ul className="mt-2 space-y-1">
                {result.details.map((d, i) => (
                  <li key={i} className="text-xs text-slate-400">
                    {d}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Explanation */}
          <div className="rounded-lg border border-slate-700 bg-slate-900/50 p-4">
            <p className="mb-1 text-xs font-semibold uppercase text-slate-500">
              Explanation
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              {exercise.explanation}
            </p>
          </div>

          {/* Sample answer for pattern match */}
          {exercise.type === "pattern-match" && (
            <div className="rounded-lg border border-slate-700 bg-slate-900/50 p-4">
              <p className="mb-1 text-xs font-semibold uppercase text-slate-500">
                Sample Answer
              </p>
              <pre className="whitespace-pre-wrap font-mono text-sm text-blue-300">
                {exercise.sampleAnswer}
              </pre>
            </div>
          )}

          {/* XP earned */}
          {earned && (
            <div className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-3">
              <div className="flex items-center gap-3">
                <StarRating stars={earned.stars} />
                <span className="text-sm text-slate-400">
                  {earned.stars === 3
                    ? "Perfect!"
                    : earned.stars === 2
                      ? "Great job!"
                      : earned.stars === 1
                        ? "Good start!"
                        : "Keep practicing!"}
                </span>
              </div>
              <span className="font-bold text-yellow-400">+{earned.xp} XP</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2">
            {!result.correct && (
              <button
                onClick={handleTryAgain}
                className="rounded-lg border border-slate-600 px-4 py-2 text-sm text-slate-300 transition-colors hover:bg-slate-700"
              >
                Try Again
              </button>
            )}
            <button
              onClick={onComplete}
              className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-500"
            >
              {result.correct ? "Continue" : "Next Exercise"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
