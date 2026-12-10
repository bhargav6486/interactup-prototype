"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { AUDIENCE_PROFILES } from "@/data/site";
import { useCollaborate } from "./SiteShell";

export function AudienceRouter() {
  const [activeId, setActiveId] = useState<(typeof AUDIENCE_PROFILES)[number]["id"]>("student");
  const { openCollaborate } = useCollaborate();

  const active = AUDIENCE_PROFILES.find((p) => p.id === activeId) ?? AUDIENCE_PROFILES[0];

  return (
    <section aria-labelledby="audience-router-heading" className="border-y border-border-subtle bg-stone/60 py-16 sm:py-20">
      <div className="mx-auto max-w-[var(--max-width)] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-terracotta">
              Choose your path
            </p>
            <h2 id="audience-router-heading" className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              One ecosystem, four distinct journeys.
            </h2>
          </div>

          {/* Interactive 4-Path Switcher */}
          <div
            role="tablist"
            aria-label="Audience Paths"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-border-subtle bg-surface p-1.5"
          >
            {AUDIENCE_PROFILES.map((profile) => {
              const selected = profile.id === activeId;
              return (
                <button
                  key={profile.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveId(profile.id)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    selected ? "text-ivory" : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="audience-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-stage"
                    />
                  )}
                  <span className="relative z-10">{profile.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Spotlight Card */}
        <div
          role="tabpanel"
          className="mt-8 grid grid-cols-1 gap-8 rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm sm:p-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-forest">
              {active.eyebrow}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              {active.headline}
            </h3>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
              {active.summary}
            </p>

            <ul className="mt-6 space-y-2.5">
              {active.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                  <span className="mt-0.5 rounded-full bg-forest/10 p-1 text-forest">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={active.ctaHref}
                className="inline-flex items-center gap-2 rounded-md bg-terracotta px-5 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-terracotta-hover"
              >
                {active.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() =>
                  openCollaborate(
                    active.id === "college"
                      ? "campus"
                      : active.id === "partner"
                        ? "partner"
                        : "member"
                  )
                }
                className="inline-flex items-center gap-2 rounded-md border border-border-subtle bg-ivory px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-stone"
              >
                Quick Inquiry
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-ivory p-6 lg:col-span-4">
            <div>
              <p className="text-xs font-medium text-ink-muted">
                Verified footprint
              </p>
              <p className="mt-3 font-display text-5xl font-bold tracking-tight text-ink">
                {active.metricValue}
              </p>
              <p className="mt-2 text-sm text-ink-secondary">{active.metricLabel}</p>
            </div>
            <p className="mt-6 border-t border-border-subtle pt-4 text-xs text-ink-muted">
              100% free for students across Engineering, Medical, Law, Management, Commerce &amp; Arts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
