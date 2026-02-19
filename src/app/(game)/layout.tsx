"use client";

import Link from "next/link";
import { useGameStore } from "@/stores/game-store";
import { XPBar } from "@/components/game/XPBar";

export default function GameLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const playerName = useGameStore((s) => s.progress.playerName);

  return (
    <div className="min-h-screen">
      {/* Top navigation bar */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-[#0a0f1a]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link
            href="/map"
            className="flex items-center gap-2 text-lg font-bold text-white transition-colors hover:text-blue-400"
          >
            <span>⚡</span>
            <span className="hidden sm:inline">Prompt Quest</span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="w-48">
              <XPBar />
            </div>
            <span className="text-sm text-slate-400">{playerName}</span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
    </div>
  );
}
