"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { INITIATIVE_PILLARS } from "@/data/site";
import { useCollaborate } from "./SiteShell";

const ALL_ITEMS = INITIATIVE_PILLARS.flatMap((pillar) =>
  pillar.items.map((name) => ({
    name,
    track: pillar.track,
    trackDescription: pillar.description,
  }))
);

const TRACKS = ["All (13)", ...INITIATIVE_PILLARS.map((p) => p.track)];

export function InitiativeExplorer() {
  const [selectedTrack, setSelectedTrack] = useState("All (13)");
  const { openCollaborate } = useCollaborate();

  const filtered =
    selectedTrack === "All (13)"
      ? ALL_ITEMS
      : ALL_ITEMS.filter((item) => item.track === selectedTrack);

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Initiative Tracks">
        {TRACKS.map((track) => {
          const active = track === selectedTrack;
          return (
            <button
              key={track}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedTrack(track)}
              className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                active ? "text-ivory" : "border border-border-subtle bg-surface text-ink-secondary hover:text-ink"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="initiative-track-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-stage"
                />
              )}
              <span className="relative z-10">{track}</span>
            </button>
          );
        })}
      </div>

      {/* Initiative Grid */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.name}
            className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-5 transition-colors hover:border-ink/40"
          >
            <div>
              <span className="text-xs font-medium text-terracotta">
                {item.track}
              </span>
              <h3 className="mt-1.5 font-display text-xl font-bold text-ink">{item.name}</h3>
              <p className="mt-2 text-sm text-ink-secondary">{item.trackDescription}</p>
            </div>
            <button
              type="button"
              onClick={() => openCollaborate(item.name === "Live Projects" ? "partner" : "member")}
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-ink"
            >
              Inquire / Join Circle <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
