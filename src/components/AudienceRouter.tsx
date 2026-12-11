"use client";

import React, { useState } from "react";
import Link from "next/link";
import { m, useReducedMotion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { useCollaborate } from "./SiteShell";
import { SectionIndex } from "./SectionIndex";
import { MaskTextReveal } from "./MaskTextReveal";

const SPRING_TRANSITION = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.45,
};

const JOINING_PATHS = [
  {
    id: "member" as const,
    tabLabel: "Students & Founders",
    eyebrow: "100% free · All academic streams",
    headline: "Speak, practice, and build projects with peers.",
    summary:
      "Open to Engineering, Medical, Law, Management, Commerce, and Arts students, working professionals, and early-stage founders.",
    metricValue: "6,000+",
    metricLabel: "members across 13 initiatives",
    highlights: [
      "Daily 30-second Impromptu practice & Weekend Fluency Sessions",
      "Startup Launchpad, Blueprint Syndicate & Mind Nutrients circles",
      "LinkedIn Personal Branding & peer Circle Matcher",
    ],
    primaryCtaLabel: "Join free",
    secondaryLabel: "Try Practice Studio",
    secondaryHref: "/practice",
  },
  {
    id: "campus" as const,
    tabLabel: "Colleges & Chapters",
    eyebrow: "45+ campus chapters active",
    headline: "Launch an official InteractUp chapter on your campus.",
    summary:
      "Equip your student body with structured speaking circles, campus competitions, live industry projects, R&D integration, and New Delhi Immersion.",
    metricValue: "45+",
    metricLabel: "official campus chapters across India",
    highlights: [
      "Campus Competitions, Internships & Live Projects",
      "R&D Integration & International Delegation Exposure",
      "University Immersion Program (New Delhi Edition)",
    ],
    primaryCtaLabel: "Start a campus chapter",
    secondaryLabel: "Explore Campuses",
    secondaryHref: "/campuses",
  },
  {
    id: "partner" as const,
    tabLabel: "Companies & Brands",
    eyebrow: "Pan-India youth execution",
    headline: "Commission real-world audits, research, and activations.",
    summary:
      "Deploy trained student teams across Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata, and Tier-2/3 hubs for measurable field execution.",
    metricValue: "6",
    metricLabel: "live project verticals across India",
    highlights: [
      "Mystery Audit, Fixed Asset Audit & Stock Audit",
      "Pan-India Market & Youth Research",
      "Campus Activation, Youth Awareness & Competitions",
    ],
    primaryCtaLabel: "Scope a live project",
    secondaryLabel: "View Partner Capabilities",
    secondaryHref: "/partners",
  },
];

export function AudienceRouter() {
  const [activeId, setActiveId] = useState<(typeof JOINING_PATHS)[number]["id"]>("member");
  const { openCollaborate } = useCollaborate();
  const reduced = useReducedMotion();

  const active = JOINING_PATHS.find((p) => p.id === activeId) ?? JOINING_PATHS[0];

  return (
    <section
      aria-labelledby="audience-router-heading"
      className="border-y border-border-subtle/70 py-16 md:py-24"
    >
      <div className="mx-auto max-w-[var(--max-width)] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionIndex number="03" label="Choose Your Path" />
            <MaskTextReveal
              as="h2"
              text="Three ways to (step) onto the stage."
              className="text-display-section mt-3 font-display text-ink"
            />
          </div>

          {/* 3-Path Switcher matching the 3 drawer paths */}
          <div
            role="tablist"
            aria-label="Joining Paths"
            className="glass inline-flex flex-wrap gap-1.5 rounded-full p-1.5"
          >
            {JOINING_PATHS.map((pathItem) => {
              const selected = pathItem.id === activeId;
              return (
                <button
                  key={pathItem.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveId(pathItem.id)}
                  className={`relative min-h-[44px] rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    selected ? "text-ivory" : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {selected && (
                    <m.span
                      layoutId="audience-pill"
                      transition={reduced ? { duration: 0 } : SPRING_TRANSITION}
                      className="absolute inset-0 rounded-full bg-stage"
                    />
                  )}
                  <span className="relative z-10">{pathItem.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Spotlight Panel */}
        <div className="glass mt-8 overflow-hidden rounded-[20px] p-6 sm:p-10">
          <m.div
            key={active.id}
            role="tabpanel"
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduced ? { duration: 0 } : { duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.04em] text-forest">
                {active.eyebrow}
              </p>
              <h3 className="text-display-card mt-2 font-display font-semibold text-ink sm:text-3xl">
                {active.headline}
              </h3>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
                {active.summary}
              </p>

              <ul className="mt-6 space-y-2.5">
                {active.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-base text-ink-secondary">
                    <span className="mt-1 rounded-full bg-forest/10 p-1 text-forest">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openCollaborate(active.id, {
                      sourcePage: "audience-router",
                      selectedCircle: active.tabLabel,
                    })
                  }
                  className="btn-primary-glass press inline-flex min-h-[44px] items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-terracotta-hover"
                >
                  {active.primaryCtaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  href={active.secondaryHref}
                  className="glass press inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface/80"
                >
                  {active.secondaryLabel}
                </Link>
              </div>
            </div>

            <div className="glass-strong flex flex-col justify-between rounded-[20px] p-6 lg:col-span-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.04em] text-ink-muted">
                  Verified footprint
                </p>
                <p className="mt-3 font-display text-5xl font-semibold tracking-tight tabular-nums text-ink">
                  {active.metricValue}
                </p>
                <p className="mt-2 text-base text-ink-secondary">{active.metricLabel}</p>
              </div>
              <p className="mt-6 border-t border-border-subtle pt-4 text-sm text-ink-muted">
                100% free for students across Engineering, Medical, Law, Management, Commerce &amp; Arts.
              </p>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
