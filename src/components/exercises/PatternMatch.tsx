"use client";

import { useState } from "react";
import { cn } from "@/utils/cn";
import type { PatternMatchExercise } from "@/types/game";

export function PatternMatch({
  exercise,
  onSubmit,
  disabled,
}: {
  exercise: PatternMatchExercise;
  onSubmit: (answer: string) => void;
  disabled?: boolean;
}) {
  const [text, setText] = useState("");

  return (
    <div className="space-y-4">
      <p className="text-sm leading-relaxed text-slate-300 whitespace-pre-wrap">
        {exercise.scenario}
      </p>
      <div>
        <label className="mb-2 block text-xs font-medium text-slate-400">
          {exercise.inputLabel}
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={disabled}
          rows={6}
          placeholder="Write your prompt here..."
          className={cn(
            "w-full rounded-lg border border-slate-700 bg-slate-900 p-3 font-mono text-sm text-slate-200 placeholder-slate-500 outline-none transition-colors focus:border-blue-500",
            disabled && "opacity-60"
          )}
        />
      </div>
      <button
        onClick={() => text.trim() && onSubmit(text)}
        disabled={!text.trim() || disabled}
        className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Submit Prompt
      </button>
    </div>
  );
}
