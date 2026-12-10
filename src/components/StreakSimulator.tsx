"use client";

import React, { useState } from "react";
import { Flame, CheckCircle2 } from "lucide-react";

const MILESTONES = [
  {
    week: 1,
    tier: "First Step on Stage",
    unlock: "Core Student Community access & Weekend Fluency Sessions",
  },
  {
    week: 4,
    tier: "Consistent Speaker",
    unlock: "InspireTalk spotlight eligibility & peer feedback circles",
  },
  {
    week: 8,
    tier: "Field Contributor",
    unlock: "Live Projects eligibility (Mystery, Stock & Youth Research)",
  },
  {
    week: 12,
    tier: "Chapter & Immersion Ready",
    unlock: "Campus Chapter leadership & New Delhi Immersion track",
  },
];

export function StreakSimulator() {
  const [weeks, setWeeks] = useState(4);

  const activeMilestone =
    [...MILESTONES].reverse().find((m) => weeks >= m.week) ?? MILESTONES[0];

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-forest">Streak reward simulator</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink">
            See how weekly consistency compounds.
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-stone px-3 py-1 text-xs font-semibold text-ink">
          <Flame className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
          {weeks} {weeks === 1 ? "week" : "weeks"} streak
        </span>
      </div>

      <div className="mt-6">
        <label htmlFor="streak-weeks-range" className="block text-xs font-semibold text-ink-secondary">
          Simulate consecutive weeks of participation (1 to 12 weeks)
        </label>
        <input
          id="streak-weeks-range"
          type="range"
          min={1}
          max={12}
          value={weeks}
          onChange={(e) => setWeeks(Number(e.target.value))}
          className="mt-3 w-full accent-terracotta"
        />
        <div className="mt-1 flex justify-between text-xs text-ink-muted">
          <span>Week 1</span>
          <span>Week 4</span>
          <span>Week 8</span>
          <span>Week 12</span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {MILESTONES.map((m) => {
          const unlocked = weeks >= m.week;
          const current = activeMilestone.week === m.week;
          return (
            <div
              key={m.week}
              className={`rounded-xl border p-4 transition-colors ${
                current
                  ? "border-terracotta bg-ivory"
                  : unlocked
                    ? "border-forest/40 bg-forest/5"
                    : "border-border-subtle bg-stone/40 opacity-65"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-ink-muted">Week {m.week}+</span>
                <CheckCircle2
                  className={`h-4 w-4 ${unlocked ? "text-forest" : "text-ink-muted/40"}`}
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-ink">{m.tier}</h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{m.unlock}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
