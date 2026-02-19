"use client";

import Link from "next/link";
import { useGameStore } from "@/stores/game-store";
import { REALMS } from "@/data/realms";
import { MISSIONS } from "@/data/missions";
import { computeLevel } from "@/lib/xp";
import { cn } from "@/utils/cn";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { StarRating } from "@/components/ui/StarRating";

export default function MapPage() {
  const progress = useGameStore((s) => s.progress);
  const levelInfo = computeLevel(progress.totalXP);

  return (
    <div>
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">World Map</h1>
        <p className="mt-1 text-slate-400">
          Choose a realm to continue your quest, {progress.playerName}.
        </p>
      </div>

      {/* Realms */}
      <div className="space-y-6">
        {REALMS.map((realm) => {
          const isUnlocked = progress.unlockedRealms.includes(realm.id) || levelInfo.level >= realm.requiredLevel;
          const missions = realm.missionIds
            .map((id) => MISSIONS[id])
            .filter(Boolean);
          const completedMissions = missions.filter((m) =>
            progress.completedMissions.includes(m.id)
          );
          const realmProgress =
            missions.length > 0
              ? completedMissions.length / missions.length
              : 0;
          const isComplete = realmProgress === 1;

          return (
            <div
              key={realm.id}
              className={cn(
                "rounded-2xl border p-6 transition-all",
                isComplete
                  ? "border-yellow-500/30 bg-yellow-500/5"
                  : isUnlocked
                    ? "border-slate-700 bg-slate-800/30 hover:border-slate-600"
                    : "border-slate-800 bg-slate-900/30 opacity-60"
              )}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      "flex h-14 w-14 items-center justify-center rounded-xl text-2xl",
                      realm.color === "blue" && "bg-blue-500/10",
                      realm.color === "purple" && "bg-purple-500/10"
                    )}
                  >
                    {realm.icon}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">
                      {realm.title}
                    </h2>
                    <p className="text-sm text-slate-400">{realm.subtitle}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {realm.description}
                    </p>
                  </div>
                </div>
                {!isUnlocked && (
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-500">
                    🔒 Level {realm.requiredLevel}
                  </span>
                )}
              </div>

              {/* Mission list */}
              {isUnlocked && (
                <div className="mt-4 space-y-2">
                  <div className="mb-3 flex items-center gap-2">
                    <ProgressBar
                      value={completedMissions.length}
                      max={missions.length}
                      className="h-2 flex-1"
                      barClassName={
                        isComplete
                          ? "bg-gradient-to-r from-yellow-500 to-amber-500"
                          : undefined
                      }
                    />
                    <span className="text-xs text-slate-500">
                      {completedMissions.length}/{missions.length}
                    </span>
                  </div>

                  {missions.map((mission, idx) => {
                    const isCompleted = progress.completedMissions.includes(mission.id);
                    const prevCompleted =
                      idx === 0 ||
                      progress.completedMissions.includes(missions[idx - 1].id);
                    const isAccessible = prevCompleted;
                    const missionStars = getMissionStars(mission.id, progress);

                    return (
                      <Link
                        key={mission.id}
                        href={
                          isAccessible
                            ? `/realm/${realm.id}/mission/${mission.id}`
                            : "#"
                        }
                        className={cn(
                          "flex items-center gap-3 rounded-lg border p-3 transition-all",
                          isCompleted
                            ? "border-green-500/20 bg-green-500/5"
                            : isAccessible
                              ? "border-slate-700 bg-slate-800/50 hover:border-blue-500/50 hover:bg-slate-800"
                              : "pointer-events-none border-slate-800 bg-slate-900/30 opacity-40"
                        )}
                      >
                        <div
                          className={cn(
                            "flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold",
                            isCompleted
                              ? "bg-green-500/20 text-green-400"
                              : isAccessible
                                ? "bg-blue-500/20 text-blue-400"
                                : "bg-slate-800 text-slate-600"
                          )}
                        >
                          {isCompleted ? "✓" : idx + 1}
                        </div>
                        <div className="flex-1">
                          <p
                            className={cn(
                              "text-sm font-medium",
                              isCompleted ? "text-green-300" : isAccessible ? "text-white" : "text-slate-500"
                            )}
                          >
                            {mission.title}
                          </p>
                          <p className="text-xs text-slate-500">
                            {mission.exercises.length} exercises · {mission.xpReward} XP
                          </p>
                        </div>
                        {isCompleted && <StarRating stars={missionStars} size="sm" />}
                        {!isAccessible && (
                          <span className="text-xs text-slate-600">🔒</span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function getMissionStars(
  missionId: string,
  progress: { exerciseAttempts: Record<string, { score: number }> }
): number {
  const mission = MISSIONS[missionId];
  if (!mission) return 0;
  const scores = mission.exercises.map(
    (ex) => progress.exerciseAttempts[ex.id]?.score ?? 0
  );
  if (scores.length === 0) return 0;
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  return Math.round(avg);
}
