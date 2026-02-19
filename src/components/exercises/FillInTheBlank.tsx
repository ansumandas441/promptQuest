"use client";

import { useState } from "react";
import { cn } from "@/utils/cn";
import type { FillInTheBlankExercise } from "@/types/game";

export function FillInTheBlank({
  exercise,
  onSubmit,
  disabled,
}: {
  exercise: FillInTheBlankExercise;
  onSubmit: (answers: Record<string, string>) => void;
  disabled?: boolean;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const parts = exercise.template.split(/(\{\{[^}]+\}\})/g);

  const allFilled = exercise.blanks.every(
    (b) => (answers[b.id] ?? "").trim().length > 0
  );

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-700 bg-slate-900 p-4 text-sm leading-relaxed">
        <div className="whitespace-pre-wrap">
          {parts.map((part, i) => {
            const match = part.match(/^\{\{(.+)\}\}$/);
            if (match) {
              const blankId = match[1];
              const blank = exercise.blanks.find((b) => b.id === blankId);
              return (
                <input
                  key={i}
                  type="text"
                  value={answers[blankId] ?? ""}
                  onChange={(e) =>
                    setAnswers((prev) => ({
                      ...prev,
                      [blankId]: e.target.value,
                    }))
                  }
                  placeholder={blank?.placeholder ?? "Type here..."}
                  disabled={disabled}
                  className={cn(
                    "inline-block min-w-[140px] rounded border-b-2 border-blue-500 bg-slate-800 px-2 py-1 text-sm text-blue-300 placeholder-slate-500 outline-none transition-colors focus:border-blue-400 focus:bg-slate-700",
                    disabled && "opacity-60"
                  )}
                />
              );
            }
            return (
              <span key={i} className="text-slate-300">
                {part}
              </span>
            );
          })}
        </div>
      </div>
      <button
        onClick={() => onSubmit(answers)}
        disabled={!allFilled || disabled}
        className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Submit Answer
      </button>
    </div>
  );
}
