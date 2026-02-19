"use client";

import { cn } from "@/utils/cn";

export function StarRating({ stars, max = 3, size = "md" }: { stars: number; max?: number; size?: "sm" | "md" | "lg" }) {
  const sizeClass = size === "sm" ? "text-lg" : size === "lg" ? "text-3xl" : "text-2xl";
  return (
    <div className="flex gap-1">
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          className={cn(
            sizeClass,
            "transition-all duration-300",
            i < stars ? "text-yellow-400 drop-shadow-[0_0_6px_rgba(250,204,21,0.5)]" : "text-slate-600"
          )}
        >
          ★
        </span>
      ))}
    </div>
  );
}
