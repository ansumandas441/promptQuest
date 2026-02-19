"use client";

import { useState } from "react";
import { cn } from "@/utils/cn";
import type { MultipleChoiceExercise } from "@/types/game";

export function MultipleChoice({
  exercise,
  onSubmit,
  disabled,
}: {
  exercise: MultipleChoiceExercise;
  onSubmit: (answer: string) => void;
  disabled?: boolean;
}) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <p className="text-sm leading-relaxed text-slate-300 whitespace-pre-wrap">
        {exercise.question}
      </p>
      <div className="space-y-2">
        {exercise.options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => !disabled && setSelected(opt.id)}
            className={cn(
              "w-full rounded-lg border p-3 text-left text-sm transition-all",
              selected === opt.id
                ? "border-blue-500 bg-blue-500/10 text-white"
                : "border-slate-700 bg-slate-800/50 text-slate-300 hover:border-slate-500",
              disabled && "pointer-events-none opacity-60"
            )}
          >
            <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full border border-current text-xs">
              {opt.id.toUpperCase()}
            </span>
            {opt.text}
          </button>
        ))}
      </div>
      <button
        onClick={() => selected && onSubmit(selected)}
        disabled={!selected || disabled}
        className="mt-2 rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Submit Answer
      </button>
    </div>
  );
}
