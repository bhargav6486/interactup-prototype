"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { REAL_INITIATIVE_DESCRIPTIONS } from "@/data/initiatives";
import { useCollaborate } from "./SiteShell";

const LIVE_PRACTICE_NAMES = [
  "Fluency & Weekend Sessions",
  "Theatre Group",
  "InspireTalk",
  "Connect Circle",
] as const;

export function PracticeLiveStrip() {
  const { openCollaborate } = useCollaborate();

  return (
    <div className="rounded-2xl border border-border-subtle bg-stone/50 p-6 sm:p-8">
      <div>
        <p className="text-sm font-medium text-forest">Practice live</p>
        <h2 className="mt-1 font-display text-2xl font-bold text-ink">
          Step from solo practice into live peer circles.
        </h2>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {LIVE_PRACTICE_NAMES.map((name) => (
          <div
            key={name}
            className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-5"
          >
            <div>
              <h3 className="font-display text-lg font-bold text-ink">{name}</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                {REAL_INITIATIVE_DESCRIPTIONS[name]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openCollaborate("member", { selectedCircle: name })}
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:text-terracotta-hover"
            >
              Join
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
