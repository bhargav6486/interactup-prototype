"use client";

import React, { useState } from "react";
import Link from "next/link";
import { m, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { CITY_HUBS, INITIATIVE_PILLARS } from "@/data/site";
import { INITIATIVES_DIRECTORY } from "@/data/initiatives";
import { useCollaborate } from "./SiteShell";

const TRACKS = ["All (13)", ...INITIATIVE_PILLARS.map((p) => p.track)];

const SPRING_TRANSITION = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.45,
};

export function InitiativeExplorer() {
  const [selectedTrack, setSelectedTrack] = useState("All (13)");
  const { openCollaborate } = useCollaborate();
  const reduced = useReducedMotion();

  const filtered =
    selectedTrack === "All (13)"
      ? INITIATIVES_DIRECTORY
      : INITIATIVES_DIRECTORY.filter((item) => item.track === selectedTrack);

  return (
    <div>
      {/* Dual-Direction Scroll-Driven CSS Marquee */}
      <div
        aria-label="Initiatives and Pan-India Hubs Showcase"
        className="marquee-stage mb-10 space-y-2.5 overflow-x-clip rounded-[20px] border border-border-subtle bg-stone/50 py-4"
      >
        <div className="flex w-max gap-3 marquee-track-left marquee-scroll-left">
          {[...INITIATIVES_DIRECTORY, ...INITIATIVES_DIRECTORY].map((item, idx) => (
            <span
              key={`top-${item.slug}-${idx}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border-subtle bg-surface px-4 py-1.5 text-xs font-semibold text-ink"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-terracotta" aria-hidden="true" />
              {item.name}
            </span>
          ))}
        </div>
        <div className="flex w-max gap-3 marquee-track-right marquee-scroll-right">
          {[
            ...CITY_HUBS,
            ...INITIATIVE_PILLARS.map((p) => p.track),
            ...CITY_HUBS,
            ...INITIATIVE_PILLARS.map((p) => p.track),
          ].map((label, idx) => (
            <span
              key={`bot-${label}-${idx}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border-subtle bg-ivory px-4 py-1.5 text-xs font-semibold text-ink-secondary"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-forest" aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>
      </div>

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
              className={`relative min-h-[44px] rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                active
                  ? "text-ivory"
                  : "border border-border-subtle bg-surface text-ink-secondary hover:text-ink"
              }`}
            >
              {active && (
                <m.span
                  layoutId="initiative-track-pill"
                  transition={reduced ? { duration: 0 } : SPRING_TRANSITION}
                  className="absolute inset-0 rounded-full bg-stage"
                />
              )}
              <span className="relative z-10">{track}</span>
            </button>
          );
        })}
      </div>

      {/* Initiative Grid with smooth layout rearrange */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <m.div
            key={item.slug}
            id={item.slug}
            layout={!reduced}
            transition={SPRING_TRANSITION}
            className="hover-lift scroll-mt-28 flex flex-col justify-between rounded-[20px] border border-border-subtle bg-surface p-6 transition-colors hover:border-ink/40"
          >
            <div>
              <span className="text-xs font-semibold tracking-[0.04em] text-terracotta">
                {item.track}
              </span>
              <h2 className="text-display-card mt-2 font-display font-semibold text-ink">
                <Link href={`/initiatives/${item.slug}`} className="hover:underline">
                  {item.name}
                </Link>
              </h2>
              <p className="mt-2 text-base leading-relaxed text-ink-secondary">
                {item.summary}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() =>
                  openCollaborate(item.name === "Live Projects" ? "partner" : "member", {
                    sourcePage: "initiatives",
                    selectedCircle: item.name,
                  })
                }
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-border-subtle bg-ivory px-4 py-2 text-xs font-semibold text-forest transition-colors hover:bg-stage hover:text-ivory"
              >
                {item.name === "Live Projects" ? "Partner" : "Join free"}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <Link
                href={`/initiatives/${item.slug}`}
                className="inline-flex min-h-[44px] items-center px-2 text-sm font-semibold text-ink-secondary hover:text-ink"
              >
                Details
              </Link>
            </div>
          </m.div>
        ))}
      </div>
    </div>
  );
}
