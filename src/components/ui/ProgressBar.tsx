"use client";

import { cn } from "@/utils/cn";

export function ProgressBar({
  value,
  max = 100,
  className,
  barClassName,
  showLabel,
}: {
  value: number;
  max?: number;
  className?: string;
  barClassName?: string;
  showLabel?: boolean;
}) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={cn("relative h-3 w-full rounded-full bg-slate-700/50", className)}>
      <div
        className={cn(
          "h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500",
          barClassName
        )}
        style={{ width: `${pct}%` }}
      />
      {showLabel && (
        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white">
          {Math.round(pct)}%
        </span>
      )}
    </div>
  );
}
