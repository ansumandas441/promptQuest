"use client";

import { useGameStore } from "@/stores/game-store";
import { computeLevel } from "@/lib/xp";
import { ProgressBar } from "@/components/ui/ProgressBar";

export function XPBar() {
  const totalXP = useGameStore((s) => s.progress.totalXP);
  const info = computeLevel(totalXP);

  return (
    <div className="flex items-center gap-3">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-blue-500 text-xs font-bold text-white">
        {info.level}
      </div>
      <div className="flex-1">
        <div className="mb-0.5 flex items-center justify-between text-xs">
          <span className="font-medium text-slate-300">{info.title}</span>
          <span className="text-slate-500">{totalXP} XP</span>
        </div>
        <ProgressBar
          value={info.currentXP}
          max={info.xpForNext || 1}
          className="h-2"
        />
      </div>
    </div>
  );
}
