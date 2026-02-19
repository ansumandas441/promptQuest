"use client";

import Link from "next/link";
import { useGameStore } from "@/stores/game-store";
import { computeLevel } from "@/lib/xp";
import { REALMS } from "@/data/realms";
import { MISSIONS } from "@/data/missions";
import { ACHIEVEMENTS } from "@/data/achievements";
import { ProgressBar } from "@/components/ui/ProgressBar";

export default function ProfilePage() {
  const progress = useGameStore((s) => s.progress);
  const resetProgress = useGameStore((s) => s.resetProgress);
  const levelInfo = computeLevel(progress.totalXP);

  const totalMissions = Object.keys(MISSIONS).length;
  const totalExercises = Object.values(MISSIONS).reduce(
    (sum, m) => sum + m.exercises.length,
    0
  );
  const completedExercises = Object.keys(progress.exerciseAttempts).filter(
    (id) => progress.exerciseAttempts[id].completed
  ).length;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Profile</h1>
        <Link href="/map" className="text-sm text-slate-500 hover:text-slate-300">
          ← Back to Map
        </Link>
      </div>

      {/* Player card */}
      <div className="rounded-xl border border-slate-700 bg-slate-800/30 p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-2xl font-bold text-white">
            {progress.playerName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-white">
              {progress.playerName}
            </h2>
            <p className="text-sm text-slate-400">
              Level {levelInfo.level} — {levelInfo.title}
            </p>
            <div className="mt-2">
              <ProgressBar
                value={levelInfo.currentXP}
                max={levelInfo.xpForNext || 1}
                className="h-2"
                showLabel
              />
              <p className="mt-1 text-xs text-slate-500">
                {levelInfo.currentXP} / {levelInfo.xpForNext} XP to next level
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Total XP", value: progress.totalXP, icon: "⚡" },
          {
            label: "Missions",
            value: `${progress.completedMissions.length}/${totalMissions}`,
            icon: "📜",
          },
          {
            label: "Exercises",
            value: `${completedExercises}/${totalExercises}`,
            icon: "🧩",
          },
          {
            label: "Realms",
            value: `${progress.unlockedRealms.length}/${REALMS.length}`,
            icon: "🗺️",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-slate-700 bg-slate-800/30 p-4 text-center"
          >
            <div className="text-xl">{stat.icon}</div>
            <p className="mt-1 text-lg font-bold text-white">{stat.value}</p>
            <p className="text-xs text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <div className="rounded-xl border border-slate-700 bg-slate-800/30 p-6">
        <h3 className="mb-4 text-lg font-bold text-white">Achievements</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ACHIEVEMENTS.map((ach) => {
            const earned = progress.achievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`rounded-lg border p-3 text-center ${
                  earned
                    ? "border-yellow-500/30 bg-yellow-500/5"
                    : "border-slate-800 bg-slate-900/30 opacity-40"
                }`}
              >
                <div className="text-2xl">{ach.icon}</div>
                <p className="mt-1 text-xs font-medium text-white">
                  {ach.title}
                </p>
                <p className="text-[10px] text-slate-500">{ach.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Danger zone */}
      <div className="rounded-xl border border-red-900/30 bg-red-900/5 p-6">
        <h3 className="mb-2 text-sm font-bold text-red-400">Danger Zone</h3>
        <p className="mb-3 text-xs text-slate-500">
          This will permanently delete all your progress.
        </p>
        <button
          onClick={() => {
            if (confirm("Are you sure? This cannot be undone.")) {
              resetProgress();
              window.location.href = "/";
            }
          }}
          className="rounded-lg border border-red-800 bg-red-900/30 px-4 py-2 text-sm text-red-400 transition-colors hover:bg-red-900/50"
        >
          Reset All Progress
        </button>
      </div>
    </div>
  );
}
