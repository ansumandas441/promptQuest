"use client";

import { useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MISSIONS } from "@/data/missions";
import { REALMS } from "@/data/realms";
import { useGameStore } from "@/stores/game-store";
import { LessonContent } from "@/components/game/LessonContent";
import { ExerciseRenderer } from "@/components/exercises/ExerciseRenderer";
import { StarRating } from "@/components/ui/StarRating";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/utils/cn";

type Phase = "briefing" | "lesson" | "exercises" | "debrief";

export default function MissionPage({
  params,
}: {
  params: Promise<{ realmId: string; missionId: string }>;
}) {
  const { realmId, missionId } = use(params);
  const router = useRouter();
  const mission = MISSIONS[missionId];
  const realm = REALMS.find((r) => r.id === realmId);
  const progress = useGameStore((s) => s.progress);
  const completeMission = useGameStore((s) => s.completeMission);
  const unlockRealm = useGameStore((s) => s.unlockRealm);

  const [phase, setPhase] = useState<Phase>("briefing");
  const [currentExercise, setCurrentExercise] = useState(0);

  if (!mission || !realm) {
    return (
      <div className="py-20 text-center">
        <p className="text-slate-400">Mission not found.</p>
        <Link href="/map" className="mt-4 text-blue-400 underline">
          Back to Map
        </Link>
      </div>
    );
  }

  const isAlreadyComplete = progress.completedMissions.includes(missionId);

  const handleExerciseComplete = () => {
    if (currentExercise < mission.exercises.length - 1) {
      setCurrentExercise((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // All exercises done
      completeMission(missionId);

      // Check if completing this mission unlocks the next realm
      const currentRealmIdx = REALMS.findIndex((r) => r.id === realmId);
      if (currentRealmIdx < REALMS.length - 1) {
        const nextRealm = REALMS[currentRealmIdx + 1];
        const allMissionsInRealm = realm.missionIds.every(
          (id) =>
            progress.completedMissions.includes(id) || id === missionId
        );
        if (allMissionsInRealm) {
          unlockRealm(nextRealm.id);
        }
      }

      setPhase("debrief");
    }
  };

  // Get next mission in realm
  const currentMissionIdx = realm.missionIds.indexOf(missionId);
  const nextMissionId =
    currentMissionIdx < realm.missionIds.length - 1
      ? realm.missionIds[currentMissionIdx + 1]
      : null;

  // Calculate mission stats
  const exerciseScores = mission.exercises.map(
    (ex) => progress.exerciseAttempts[ex.id]?.score ?? 0
  );
  const totalXPEarned = mission.exercises.reduce(
    (sum, ex) => sum + (progress.exerciseAttempts[ex.id]?.xpEarned ?? 0),
    0
  );
  const avgStars =
    exerciseScores.length > 0
      ? Math.round(
          exerciseScores.reduce((a, b) => a + b, 0) / exerciseScores.length
        )
      : 0;

  return (
    <div className="mx-auto max-w-3xl">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-slate-500">
        <Link href="/map" className="hover:text-slate-300">
          Map
        </Link>
        <span>/</span>
        <span className="text-slate-400">{realm.title}</span>
        <span>/</span>
        <span className="text-slate-300">{mission.title}</span>
      </nav>

      {/* === BRIEFING PHASE === */}
      {phase === "briefing" && (
        <div className="space-y-6 text-center">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
              Mission {currentMissionIdx + 1}
            </p>
            <h1 className="text-4xl font-extrabold text-white">
              {mission.title}
            </h1>
          </div>

          <div className="mx-auto max-w-md rounded-xl border border-slate-700 bg-slate-800/30 p-6">
            <p className="text-sm leading-relaxed text-slate-300 italic">
              {mission.narrativeIntro}
            </p>
          </div>

          <div className="flex items-center justify-center gap-6 text-sm text-slate-500">
            <span>📝 {mission.exercises.length} exercises</span>
            <span>⭐ {mission.xpReward} XP</span>
          </div>

          <button
            onClick={() => setPhase("lesson")}
            className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-10 py-4 text-lg font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:shadow-blue-500/40 hover:brightness-110"
          >
            {isAlreadyComplete ? "Review Lesson" : "Begin Mission"}
          </button>

          <p className="text-xs text-slate-600">
            Source:{" "}
            <a
              href={`https://www.promptingguide.ai${mission.sourceUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-slate-400"
            >
              promptingguide.ai
            </a>
          </p>
        </div>
      )}

      {/* === LESSON PHASE === */}
      {phase === "lesson" && (
        <div className="space-y-6">
          <h1 className="text-2xl font-bold text-white">{mission.title}</h1>
          <LessonContent blocks={mission.lessonContent} />
          <div className="flex justify-end pt-4">
            <button
              onClick={() => {
                setPhase("exercises");
                setCurrentExercise(0);
              }}
              className="rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition-colors hover:bg-blue-500"
            >
              Start Exercises →
            </button>
          </div>
        </div>
      )}

      {/* === EXERCISES PHASE === */}
      {phase === "exercises" && (
        <div className="space-y-6">
          {/* Progress indicator */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPhase("lesson")}
              className="text-xs text-slate-500 hover:text-slate-300"
            >
              ← Back to lesson
            </button>
            <div className="flex-1" />
            <span className="text-xs text-slate-500">
              {currentExercise + 1} / {mission.exercises.length}
            </span>
          </div>
          <ProgressBar
            value={currentExercise + 1}
            max={mission.exercises.length}
            className="h-1.5"
          />

          {/* Exercise step indicators */}
          <div className="flex justify-center gap-2">
            {mission.exercises.map((ex, i) => {
              const attempt = progress.exerciseAttempts[ex.id];
              return (
                <button
                  key={ex.id}
                  onClick={() => setCurrentExercise(i)}
                  className={cn(
                    "h-3 w-3 rounded-full transition-all",
                    i === currentExercise
                      ? "scale-125 bg-blue-500"
                      : attempt?.completed
                        ? "bg-green-500"
                        : "bg-slate-700"
                  )}
                />
              );
            })}
          </div>

          {/* Current exercise */}
          <ExerciseRenderer
            key={mission.exercises[currentExercise].id}
            exercise={mission.exercises[currentExercise]}
            onComplete={handleExerciseComplete}
          />
        </div>
      )}

      {/* === DEBRIEF PHASE === */}
      {phase === "debrief" && (
        <div className="space-y-6 text-center">
          <div>
            <p className="mb-2 text-4xl">🎉</p>
            <h1 className="text-3xl font-extrabold text-white">
              Mission Complete!
            </h1>
          </div>

          <div className="mx-auto max-w-md rounded-xl border border-slate-700 bg-slate-800/30 p-6">
            <p className="text-sm leading-relaxed text-slate-300 italic">
              {mission.narrativeOutro}
            </p>
          </div>

          {/* Stats */}
          <div className="mx-auto max-w-sm space-y-4 rounded-xl border border-slate-700 bg-slate-800/30 p-6">
            <div className="flex justify-center">
              <StarRating stars={avgStars} size="lg" />
            </div>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-yellow-400">
                  +{totalXPEarned + 50}
                </p>
                <p className="text-xs text-slate-500">Total XP Earned</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-400">
                  {mission.exercises.length}/{mission.exercises.length}
                </p>
                <p className="text-xs text-slate-500">Exercises Done</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-center gap-3">
            <button
              onClick={() => {
                setPhase("exercises");
                setCurrentExercise(0);
              }}
              className="rounded-lg border border-slate-600 px-6 py-3 text-sm text-slate-300 transition-colors hover:bg-slate-800"
            >
              Review Exercises
            </button>
            {nextMissionId ? (
              <Link
                href={`/realm/${realmId}/mission/${nextMissionId}`}
                className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-bold text-white transition-all hover:brightness-110"
              >
                Next Mission →
              </Link>
            ) : (
              <Link
                href="/map"
                className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-bold text-white transition-all hover:brightness-110"
              >
                Back to Map
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
