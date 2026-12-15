"use client";

import React, { useState } from "react";
import { Award, Flame, PauseCircle, RotateCcw, Trophy } from "lucide-react";

const LEVELS = ["Newcomer", "Level 2", "Level 3", "Level 4", "Level 5"] as const;
const WINS_PER_LEVEL = 3; // Placeholder threshold — see docs/PLACEHOLDERS.md

export function StreakSimulator() {
  const [totalWins, setTotalWins] = useState(0);
  const [winStreak, setWinStreak] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lastEvent, setLastEvent] = useState(
    "Start at Newcomer. Win competitions, fluency debates, and showcases to climb the ladder."
  );

  const levelIndex = Math.min(LEVELS.length - 1, Math.floor(totalWins / WINS_PER_LEVEL));
  const currentLevel = LEVELS[levelIndex];
  const winsIntoLevel = totalWins % WINS_PER_LEVEL;
  const hasCertificate = levelIndex >= 1;

  function handleWin() {
    const nextTotal = totalWins + 1;
    const nextStreak = winStreak + 1;
    const nextLevelIndex = Math.min(
      LEVELS.length - 1,
      Math.floor(nextTotal / WINS_PER_LEVEL)
    );
    const wasPaused = paused;

    setTotalWins(nextTotal);
    setWinStreak(nextStreak);
    setPaused(false);

    if (nextLevelIndex > levelIndex) {
      setLastEvent(
        `Won match! ${wasPaused ? "Streak resumed and climbed" : "Climbed"} to ${LEVELS[nextLevelIndex]}.`
      );
    } else if (wasPaused) {
      setLastEvent(
        `Won match! Resumed streak at ${nextStreak} without losing ${currentLevel}.`
      );
    } else {
      setLastEvent(`Won match! Win streak is now ${nextStreak} (${currentLevel}).`);
    }
  }

  function handleLose() {
    setPaused(true);
    setLastEvent(
      `Match lost. Rank saved at ${currentLevel} and streak paused at ${winStreak}—your next win resumes right here.`
    );
  }

  function handleReset() {
    setTotalWins(0);
    setWinStreak(0);
    setPaused(false);
    setLastEvent("Simulator reset to Newcomer.");
  }

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div>
          <p className="text-sm font-medium text-forest">
            Certificate streak system · Illustrative simulator
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink">
            Climb without fear of losing your progress.
          </h2>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
            paused
              ? "border border-border-subtle bg-stone text-ink"
              : "bg-forest/10 text-forest"
          }`}
        >
          {paused ? (
            <PauseCircle className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
          ) : (
            <Flame className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
          )}
          State: {paused ? "Paused" : "Active"}
        </span>
      </div>

      <p className="mt-4 text-sm text-ink-secondary">
        Win competitions, fluency debates, and showcases to climb levels. Losing does not reset
        your rank: your level is saved, your streak pauses, and your next win resumes where you
        left off.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-border-subtle bg-ivory p-4">
              <p className="text-xs font-medium text-ink-muted">Current level</p>
              <p className="mt-1 font-display text-xl font-bold text-ink">{currentLevel}</p>
            </div>
            <div className="rounded-xl border border-border-subtle bg-ivory p-4">
              <p className="text-xs font-medium text-ink-muted">Win streak</p>
              <p className="mt-1 font-display text-xl font-bold tabular-nums text-ink">
                {winStreak}
              </p>
            </div>
            <div className="rounded-xl border border-border-subtle bg-ivory p-4">
              <p className="text-xs font-medium text-ink-muted">Next level</p>
              <p className="mt-1 font-display text-xl font-bold tabular-nums text-ink">
                {levelIndex === LEVELS.length - 1
                  ? "Max"
                  : `${winsIntoLevel}/${WINS_PER_LEVEL} wins`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleWin}
              className="inline-flex items-center gap-1.5 rounded-md bg-terracotta px-4 py-2 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
            >
              <Trophy className="h-4 w-4" aria-hidden="true" />
              Win match
            </button>
            <button
              type="button"
              onClick={handleLose}
              className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-ivory px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-stone"
            >
              Lose match
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-3.5 py-2 text-sm font-semibold text-ink-muted hover:text-ink"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset
            </button>
          </div>

          <p
            aria-live="polite"
            aria-atomic="true"
            className="rounded-lg border border-border-subtle bg-stone/50 px-4 py-3 text-sm text-ink"
          >
            {lastEvent}
          </p>
        </div>

        {/* Illustrative Certificate Preview */}
        <div className="lg:col-span-5">
          {hasCertificate ? (
            <div className="flex h-full flex-col justify-between rounded-xl border border-forest/40 bg-ivory p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest">
                    <Award className="h-4 w-4" aria-hidden="true" />
                    Certificate Preview
                  </span>
                  <span className="rounded-full bg-stone px-2.5 py-0.5 text-[11px] font-semibold text-ink-muted">
                    Example
                  </span>
                </div>
                <p className="mt-4 text-xs font-medium text-ink-muted">Awarded to</p>
                <p className="font-display text-2xl font-bold text-ink">Your Name</p>
                <p className="mt-1 text-sm text-ink-secondary">
                  InteractUp Streak Rewards — {currentLevel}
                </p>
              </div>
              <div className="mt-6 border-t border-border-subtle pt-3">
                <p className="text-xs text-ink-muted">
                  Example verification ID:{" "}
                  <code className="rounded bg-stone px-1.5 py-0.5 font-mono text-xs font-semibold text-ink">
                    IU-XXXX-XXXX
                  </code>
                </p>
                <p className="mt-1 text-[11px] text-ink-muted">
                  Illustrative format for LinkedIn &amp; resumes (live verification runs via InteractUp).
                </p>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col justify-center rounded-xl border border-dashed border-border-subtle bg-ivory/60 p-6 text-center">
              <Award className="mx-auto h-6 w-6 text-ink-muted" aria-hidden="true" />
              <p className="mt-2 text-sm font-semibold text-ink">
                Reach {LEVELS[1]} ({WINS_PER_LEVEL} wins) to preview
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Illustrative simulator: certificates carry a verification ID for LinkedIn and
                resumes.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
