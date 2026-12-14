import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LIVE_PROJECT_TRACKS } from "@/data/home";
import { SectionIndex } from "./SectionIndex";

export function HomeLiveProjectsTeaser() {
  return (
    <section
      aria-labelledby="live-projects-teaser-heading"
      className="section-clip mx-auto max-w-[var(--max-width)] px-4 py-16 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="glass rounded-[20px] p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionIndex number="05" label="Live Projects" />
            <h2
              id="live-projects-teaser-heading"
              className="text-display-section mt-3 font-display text-ink"
            >
              Hands-on live projects beyond textbooks.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              Vetted pan-India cohorts of multidisciplinary student leaders executing structured
              on-ground assignments across Indian cities.
            </p>
          </div>

          <Link
            href="/partners"
            className="btn-primary-glass press inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-surface hover:bg-terracotta-hover"
          >
            Explore Partner Tracks
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LIVE_PROJECT_TRACKS.map((track) => (
            <li
              key={track.title}
              className="glass-strong flex flex-col justify-between rounded-[16px] p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-ink">{track.title}</h3>
                <span className="shrink-0 rounded-full bg-stone px-2.5 py-0.5 text-[11px] font-semibold text-forest">
                  {track.status}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-ink-secondary">{track.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
