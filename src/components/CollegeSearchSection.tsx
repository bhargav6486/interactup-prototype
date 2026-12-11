"use client";

import React, { useMemo, useState } from "react";
import { Search, MapPin, ArrowRight, Building2 } from "lucide-react";
import { CAMPUS_CHAPTERS } from "@/data/chapters";
import { SectionIndex } from "./SectionIndex";
import { useCollaborate } from "./SiteShell";

export function CollegeSearchSection() {
  const [query, setQuery] = useState("");
  const { openCollaborate } = useCollaborate();

  const trimmed = query.trim();

  const matches = useMemo(() => {
    if (!trimmed) return CAMPUS_CHAPTERS.slice(0, 6);
    const q = trimmed.toLowerCase();
    return CAMPUS_CHAPTERS.filter(
      (c) =>
        c.college.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.hub.toLowerCase().includes(q)
    );
  }, [trimmed]);

  return (
    <section
      aria-labelledby="college-search-heading"
      className="clip-reveal mx-auto max-w-[var(--max-width)] px-4 py-16 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="glass rounded-[20px] p-6 sm:p-8 lg:p-10">
        <SectionIndex number="05" label="Find Your College" />
        <h2
          id="college-search-heading"
          className="text-display-section mt-3 font-display text-ink"
        >
          Search 45+ campus chapters across India.
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-secondary">
          Check if your college or city already has an InteractUp chapter—or start one in minutes.
        </p>

        <div className="mt-6">
          <label htmlFor="college-search-input" className="block text-sm font-semibold text-ink-secondary">
            College name or city
          </label>
          <div className="relative mt-2 max-w-xl">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="college-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type your college or city (e.g., Delhi, Pune, Bengaluru)..."
              className="glass-strong min-h-[48px] w-full rounded-full pl-10 pr-4 text-base text-ink placeholder:text-ink-muted/70"
            />
          </div>
        </div>

        <div className="mt-6">
          {matches.length > 0 ? (
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {matches.map((chapter) => (
                <li
                  key={chapter.id}
                  className="glass-strong flex items-center justify-between gap-3 rounded-[20px] p-4"
                >
                  <div>
                    <p className="font-display text-base font-semibold text-ink">
                      {chapter.college}
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-sm text-ink-muted">
                      <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                      {chapter.city}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openCollaborate("member", {
                        sourcePage: "college-search",
                        prefillOrganization: chapter.college,
                      })
                    }
                    className="glass min-h-[44px] shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold text-ink hover:bg-surface/80"
                  >
                    Join
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="glass-strong flex flex-col items-start justify-between gap-4 rounded-[20px] p-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
                <div>
                  <p className="text-base font-semibold text-ink">
                    {trimmed
                      ? `No listed chapter matched "${trimmed}" yet.`
                      : "Verified college directory is being updated."}
                  </p>
                  <p className="mt-1 text-sm text-ink-secondary">
                    InteractUp runs 45+ chapters across Delhi NCR, Mumbai, Bengaluru, Pune,
                    Kolkata, and Tier-2/3 hubs. Start a chapter at your campus—100% free.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  openCollaborate("campus", {
                    sourcePage: "college-search",
                    prefillOrganization: trimmed || undefined,
                  })
                }
                className="btn-primary-glass press inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-terracotta-hover"
              >
                Start a chapter
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
