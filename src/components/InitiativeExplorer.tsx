"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { m, useReducedMotion } from "motion/react";
import { ArrowRight, Mic, Briefcase, Rocket, Globe, Search, RotateCcw } from "lucide-react";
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

function TrackIcon({ track }: { track: string }) {
  const cls =
    "h-4 w-4 text-terracotta transition-transform duration-150 group-hover:translate-x-0.5";
  if (track === "Voice & Stage") return <Mic className={cls} aria-hidden="true" />;
  if (track === "Career & Live Audits") return <Briefcase className={cls} aria-hidden="true" />;
  if (track === "Ventures & Mind") return <Rocket className={cls} aria-hidden="true" />;
  return <Globe className={cls} aria-hidden="true" />;
}

export function InitiativeExplorer() {
  const [selectedTrack, setSelectedTrack] = useState("All (13)");
  const [query, setQuery] = useState("");
  const { openCollaborate } = useCollaborate();
  const reduced = useReducedMotion();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INITIATIVES_DIRECTORY.filter((item) => {
      const matchesTrack = selectedTrack === "All (13)" || item.track === selectedTrack;
      if (!matchesTrack) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.track.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });
  }, [selectedTrack, query]);

  return (
    <div>
      {/* Dual-Direction Scroll-Driven CSS Marquee */}
      <div
        aria-label="Initiatives and Pan-India Hubs Showcase"
        className="glass marquee-stage mb-8 space-y-2.5 overflow-x-clip rounded-[20px] py-4"
      >
        <div className="flex w-max gap-3 marquee-track-left marquee-scroll-left">
          {[...INITIATIVES_DIRECTORY, ...INITIATIVES_DIRECTORY].map((item, idx) => (
            <span
              key={`top-${item.slug}-${idx}`}
              className="glass-strong inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-ink"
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
              className="glass-strong inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-ink-secondary"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-forest" aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* 4-Track Quick Overview Strip */}
      <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {INITIATIVE_PILLARS.map((pillar) => {
          const isSelected = selectedTrack === pillar.track;
          return (
            <button
              key={pillar.track}
              type="button"
              onClick={() => setSelectedTrack(isSelected ? "All (13)" : pillar.track)}
              className={`press group flex min-h-[44px] flex-col items-start rounded-[20px] p-4 text-left transition-colors ${
                isSelected ? "glass-strong border-ink/50" : "glass hover:bg-surface/80"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.04em] text-forest">
                  <TrackIcon track={pillar.track} />
                  {pillar.track}
                </span>
                <span className="rounded-full bg-stone px-2.5 py-0.5 text-xs font-semibold tabular-nums text-ink">
                  {pillar.items.length}
                </span>
              </div>
              <p className="mt-2 text-sm leading-snug text-ink-secondary">
                {pillar.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Filter Tabs + Instant Keyword Search */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div
          className="glass inline-flex flex-wrap gap-1.5 rounded-full p-1.5"
          role="tablist"
          aria-label="Initiative Tracks"
        >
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
                  active ? "text-ivory" : "text-ink-secondary hover:text-ink"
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

        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="initiative-search" className="sr-only">
            Search initiatives
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id="initiative-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name or skill..."
            className="glass-strong min-h-[44px] w-full rounded-full pl-10 pr-4 text-base text-ink placeholder:text-ink-muted/70"
          />
        </div>
      </div>

      <p className="mt-4 text-sm font-medium tabular-nums text-ink-muted" aria-live="polite">
        Showing {filtered.length} of {INITIATIVES_DIRECTORY.length} initiatives
      </p>

      {/* Initiative Grid with smooth layout rearrange */}
      {filtered.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <m.div
              key={item.slug}
              layout={!reduced}
              transition={SPRING_TRANSITION}
              className="card-rise"
            >
              <div className="glass hover-lift group flex h-full flex-col justify-between rounded-[20px] p-6 transition-colors hover:border-ink/40">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.04em] text-terracotta">
                      <TrackIcon track={item.track} />
                      {item.track}
                    </span>
                    {item.featured && (
                      <span className="rounded-full bg-forest/10 px-2.5 py-0.5 text-xs font-semibold text-forest">
                        Featured
                      </span>
                    )}
                  </div>
                  <h2 className="text-display-card mt-3 font-display font-semibold text-ink">
                    <Link href={`/initiatives/${item.slug}`} className="link-underline">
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
                    className="btn-primary-glass press inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-surface transition-colors hover:bg-terracotta-hover"
                  >
                    {item.name === "Live Projects" ? "Partner" : "Join free"}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <Link
                    href={`/initiatives/${item.slug}`}
                    className="link-underline inline-flex min-h-[44px] items-center px-2 text-sm font-semibold text-ink-secondary hover:text-ink"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </m.div>
          ))}
        </div>
      ) : (
        <div className="glass mt-6 flex flex-col items-start justify-between gap-4 rounded-[20px] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-semibold text-ink">
              No initiatives matched &ldquo;{query}&rdquo;.
            </p>
            <p className="mt-1 text-base text-ink-secondary">
              Clear your search or switch back to all 13 initiatives.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedTrack("All (13)");
            }}
            className="glass-strong press inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-ink hover:bg-surface"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
