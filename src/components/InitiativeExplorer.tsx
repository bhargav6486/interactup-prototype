"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, ExternalLink } from "lucide-react";
import {
  INITIATIVE_TRACKS,
  type InitiativeDetail,
  type InitiativeTrackSlug,
} from "@/data/initiatives";
import { useCollaborate } from "./SiteShell";

const VALID_SLUGS = new Set<InitiativeTrackSlug>([
  "voice-stage",
  "career-audits",
  "ventures-mind",
  "global-social",
]);

function InitiativeExplorerInner({ items }: { items: InitiativeDetail[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawTrack = searchParams.get("track") as InitiativeTrackSlug | null;
  const activeTrack: "all" | InitiativeTrackSlug =
    rawTrack && VALID_SLUGS.has(rawTrack) ? rawTrack : "all";

  const { openCollaborate } = useCollaborate();

  function selectTrack(slug: "all" | InitiativeTrackSlug) {
    const nextUrl = slug === "all" ? "/initiatives" : `/initiatives?track=${slug}`;
    router.replace(nextUrl, { scroll: false });
  }

  const filtered =
    activeTrack === "all"
      ? items
      : items.filter((item) => item.trackSlug === activeTrack);

  // Add "Not sure where to start?" card when visible count leaves an orphan single card on 3-col desktop
  const showMatcherFiller = filtered.length % 3 === 1;

  return (
    <div>
      {/* Filter Chips synced with ?track=... */}
      <div
        className="glass inline-flex flex-wrap gap-1.5 rounded-[20px] p-1.5 sm:rounded-full"
        role="group"
        aria-label="Filter initiatives by track"
      >
        <button
          type="button"
          aria-pressed={activeTrack === "all"}
          onClick={() => selectTrack("all")}
          className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
            activeTrack === "all"
              ? "bg-stage text-on-dark"
              : "text-ink-secondary hover:bg-surface/60 hover:text-ink"
          }`}
        >
          All ({items.length})
        </button>

        {INITIATIVE_TRACKS.map((track) => {
          const active = activeTrack === track.slug;
          const count = items.filter((item) => item.trackSlug === track.slug).length;
          return (
            <button
              key={track.slug}
              type="button"
              aria-pressed={active}
              onClick={() => selectTrack(track.slug)}
              className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                active
                  ? "bg-stage text-on-dark"
                  : "text-ink-secondary hover:bg-surface/60 hover:text-ink"
              }`}
            >
              {track.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Live region announcing result count */}
      <p className="mt-4 text-sm font-medium tabular-nums text-ink-muted" aria-live="polite">
        Showing {filtered.length} of {items.length} initiatives
      </p>

      {/* 3 cols desktop, 2 tablet, 1 mobile; opacity-only transitions to prevent layout jumps */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.slug}
            id={item.slug}
            className="glass flex h-full scroll-mt-28 flex-col justify-between rounded-[20px] p-6 transition-opacity duration-200"
          >
            <div>
              <span className="text-xs font-semibold tracking-[0.04em] text-forest">
                {item.track}
              </span>
              <h2 className="text-display-card mt-2 font-display font-semibold text-ink">
                <Link href={`/initiatives/${item.slug}`} className="link-underline">
                  {item.name}
                </Link>
              </h2>
              <p className="mt-1 text-xs font-semibold tracking-[0.04em] text-terracotta">
                {item.tagline}
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                {item.description}
              </p>
            </div>

            <div className="mt-6">
              {item.cta.type === "drawer" ? (
                <button
                  type="button"
                  onClick={() =>
                    openCollaborate("member", {
                      sourcePage: "initiatives",
                      selectedCircle: item.name,
                    })
                  }
                  className="btn-primary-glass press inline-flex min-h-[44px] items-center gap-2 rounded-full bg-terracotta px-5 py-2 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
                >
                  {item.cta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : item.cta.type === "external" ? (
                <a
                  href={item.cta.target}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.cta.label} (opens in a new tab)`}
                  className="btn-primary-glass press inline-flex min-h-[44px] items-center gap-2 rounded-full bg-terracotta px-5 py-2 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
                >
                  {item.cta.label}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={item.cta.target}
                  className="btn-primary-glass press inline-flex min-h-[44px] items-center gap-2 rounded-full bg-terracotta px-5 py-2 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
                >
                  {item.cta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </article>
        ))}

        {showMatcherFiller && (
          <article className="glass-strong flex h-full flex-col justify-between rounded-[20px] p-6">
            <div>
              <span className="text-xs font-semibold tracking-[0.04em] text-forest">
                Guided Match
              </span>
              <h2 className="text-display-card mt-2 font-display font-semibold text-ink">
                Not sure where to start?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                Answer three quick questions in Practice Studio to find the circle that fits your
                goals and weekly schedule.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/practice#matcher"
                className="glass press inline-flex min-h-[44px] items-center gap-2 rounded-full bg-stage px-5 py-2 text-sm font-semibold text-on-dark hover:bg-stage/90"
              >
                Open Circle Matcher
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}

export function InitiativeExplorer({ items }: { items: InitiativeDetail[] }) {
  return (
    <Suspense fallback={<div className="glass h-96 rounded-[20px]" />}>
      <InitiativeExplorerInner items={items} />
    </Suspense>
  );
}
