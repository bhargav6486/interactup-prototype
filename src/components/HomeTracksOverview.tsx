import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOME_TRACK_CARDS } from "@/data/home";
import { SectionIndex } from "./SectionIndex";

export function HomeTracksOverview() {
  return (
    <section
      aria-labelledby="tracks-overview-heading"
      className="section-clip mx-auto max-w-[var(--max-width)] px-4 py-16 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <SectionIndex number="03" label="Everything Under One Roof" />
          <div className="heading-mask-wrap mt-3">
            <h2
              id="tracks-overview-heading"
              className="heading-mask text-display-section font-display text-ink"
            >
              Four tracks across 13 initiatives.
            </h2>
          </div>
        </div>

        <Link
          href="/initiatives"
          className="glass press inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface/80"
        >
          Explore all 13 initiatives
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HOME_TRACK_CARDS.map((track) => (
          <div key={track.slug} className="card-rise">
            <Link
              href={`/initiatives?track=${track.slug}`}
              className="glass hover-lift group flex h-full flex-col justify-between rounded-[20px] p-6 transition-colors hover:border-ink/40"
            >
              <div>
                <h3 className="text-display-card font-display font-semibold text-ink">
                  {track.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {track.summary}
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-border-subtle pt-3">
                  {track.initiatives.map((name) => (
                    <li key={name} className="text-xs font-semibold text-forest">
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta group-hover:text-ink">
                View track
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
