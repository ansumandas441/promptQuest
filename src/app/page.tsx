"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/stores/game-store";

export default function LandingPage() {
  const router = useRouter();
  const { isInitialized, initPlayer, progress } = useGameStore();
  const [name, setName] = useState("");
  const [showNameInput, setShowNameInput] = useState(false);

  const handleStart = () => {
    if (isInitialized && progress.playerName) {
      router.push("/map");
      return;
    }
    setShowNameInput(true);
  };

  const handleSubmitName = () => {
    if (name.trim()) {
      initPlayer(name.trim());
      router.push("/map");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-60 w-60 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      <main className="relative z-10 max-w-lg text-center">
        {/* Logo / Title */}
        <div className="mb-2 text-6xl">⚡</div>
        <h1 className="mb-2 bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent">
          Prompt Quest
        </h1>
        <p className="mb-8 text-lg text-slate-400">
          Master the art of prompt engineering through interactive quests
        </p>

        {/* Features */}
        <div className="mb-8 grid grid-cols-3 gap-4 text-center">
          <div className="rounded-lg border border-slate-800 bg-slate-800/30 p-3">
            <div className="mb-1 text-2xl">📜</div>
            <p className="text-xs text-slate-400">8 Missions</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-800/30 p-3">
            <div className="mb-1 text-2xl">🧩</div>
            <p className="text-xs text-slate-400">32 Exercises</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-800/30 p-3">
            <div className="mb-1 text-2xl">⭐</div>
            <p className="text-xs text-slate-400">10 Levels</p>
          </div>
        </div>

        {!showNameInput ? (
          <div className="space-y-3">
            <button
              onClick={handleStart}
              className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 text-lg font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:shadow-blue-500/40 hover:brightness-110"
            >
              {isInitialized ? "Continue Quest" : "Begin Quest"}
            </button>
            {isInitialized && (
              <p className="text-sm text-slate-500">
                Welcome back, {progress.playerName}!
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmitName()}
              placeholder="Enter your name, Apprentice..."
              autoFocus
              className="w-full rounded-xl border border-slate-700 bg-slate-800/50 px-6 py-4 text-center text-lg text-white placeholder-slate-500 outline-none transition-colors focus:border-blue-500"
            />
            <button
              onClick={handleSubmitName}
              disabled={!name.trim()}
              className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 text-lg font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:shadow-blue-500/40 hover:brightness-110 disabled:opacity-40"
            >
              Start Your Journey
            </button>
          </div>
        )}

        {/* Attribution */}
        <p className="mt-12 text-xs text-slate-600">
          Based on the{" "}
          <a
            href="https://www.promptingguide.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 underline hover:text-slate-400"
          >
            Prompt Engineering Guide
          </a>{" "}
          by DAIR.AI
        </p>
      </main>
    </div>
  );
}
