"use client";

import React, { Suspense, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { m, useReducedMotion } from "motion/react";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { AUDIENCE_TABS, type AudienceTabId } from "@/data/home";
import { CONTACT } from "@/data/contact";
import { useCollaborate } from "./SiteShell";
import { SectionIndex } from "./SectionIndex";
import { MaskTextReveal } from "./MaskTextReveal";

const SPRING_TRANSITION = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.45,
};

const VALID_TABS = new Set<AudienceTabId>(["students", "colleges", "companies", "founders"]);

function AudienceRouterInner() {
  const searchParams = useSearchParams();
  const pathParam = searchParams.get("path") as AudienceTabId | null;
  const initialTab: AudienceTabId = pathParam && VALID_TABS.has(pathParam) ? pathParam : "students";

  const [selectedTab, setSelectedTab] = useState<AudienceTabId | null>(null);
  const activeId: AudienceTabId = selectedTab ?? initialTab;

  const { openCollaborate } = useCollaborate();
  const reduced = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const active = AUDIENCE_TABS.find((t) => t.id === activeId) ?? AUDIENCE_TABS[0];

  function handleTabKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx = idx;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % AUDIENCE_TABS.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + AUDIENCE_TABS.length) % AUDIENCE_TABS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = AUDIENCE_TABS.length - 1;
    else return;

    e.preventDefault();
    const target = AUDIENCE_TABS[nextIdx];
    setSelectedTab(target.id);
    tabRefs.current[nextIdx]?.focus();
  }

  return (
    <section
      aria-labelledby="audience-router-heading"
      className="border-y border-border-subtle/70 py-16 md:py-24"
    >
      <div className="mx-auto max-w-[var(--max-width)] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6">
          <div>
            <SectionIndex number="02" label="Choose Your Path" />
            <MaskTextReveal
              as="h2"
              text="Four pathways across one (national) ecosystem."
              className="text-display-section mt-3 font-display text-ink"
            />
          </div>

          {/* 2x2 on mobile, 4 equal tabs in one row on desktop */}
          <div
            role="tablist"
            aria-label="Choose your path"
            className="glass grid w-full grid-cols-2 gap-1.5 rounded-[20px] p-1.5 md:grid-cols-4 md:rounded-full"
          >
            {AUDIENCE_TABS.map((tab, idx) => {
              const selected = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`audience-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`audience-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setSelectedTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`relative min-h-[44px] rounded-[14px] px-3 py-2 text-center text-xs font-semibold transition-colors sm:text-sm md:rounded-full ${
                    selected ? "text-on-dark" : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {selected && (
                    <m.span
                      layoutId="audience-pill"
                      transition={reduced ? { duration: 0 } : SPRING_TRANSITION}
                      className="absolute inset-0 rounded-[14px] bg-stage md:rounded-full"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Panel */}
        <div className="glass mt-6 overflow-hidden rounded-[20px] p-6 sm:p-10">
          <m.div
            key={active.id}
            id={`audience-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`audience-tab-${active.id}`}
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

              {/* Tab 1: Students & Young Pros (2 columns) */}
              {active.id === "students" && (
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-semibold tracking-[0.04em] text-terracotta">
                      {active.studentsColumnTitle}
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {active.studentsPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-sm text-ink-secondary">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold tracking-[0.04em] text-terracotta">
                      {active.prosColumnTitle}
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {active.prosPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-sm text-ink-secondary">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Tab 2: Colleges & Institutions */}
              {active.id === "colleges" && (
                <div className="mt-6 space-y-5">
                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {active.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2 text-sm font-medium text-ink">
                        <Check className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-ink-secondary">{active.benefitsNote}</p>
                  <div className="glass-strong rounded-[16px] p-4">
                    <p className="text-xs font-semibold tracking-[0.04em] text-terracotta">
                      {active.immersion.title}
                    </p>
                    <p className="mt-1 text-sm text-ink-secondary">
                      {active.immersion.duration} · {active.immersion.cohortSize} ·{" "}
                      <strong className="text-ink">{active.immersion.startingPrice}</strong>
                    </p>
                  </div>
                </div>
              )}

              {/* Tab 3: Companies & Brands */}
              {active.id === "companies" && (
                <div className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {active.tracks.map((track) => (
                      <div key={track.title} className="glass-strong rounded-[14px] p-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-ink">{track.title}</span>
                          <span className="rounded-full bg-stone px-2 py-0.5 text-[11px] font-semibold text-forest">
                            {track.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-ink-secondary">
                    Hubs: {active.hubs.join(" · ")}
                  </p>
                </div>
              )}

              {/* Tab 4: Communities & Founders */}
              {active.id === "founders" && (
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-semibold tracking-[0.04em] text-terracotta">
                      {active.startupTitle}
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {active.startupPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-sm text-ink-secondary">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold tracking-[0.04em] text-terracotta">
                      {active.communityTitle}
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {active.communityPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-sm text-ink-secondary">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {"href" in active.primaryCta ? (
                  <Link
                    href={active.primaryCta.href}
                    className="btn-primary-glass press inline-flex min-h-[44px] items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
                  >
                    {active.primaryCta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      openCollaborate("campus", { sourcePage: "audience-router" })
                    }
                    className="btn-primary-glass press inline-flex min-h-[44px] items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
                  >
                    {active.primaryCta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}

                {"href" in active.secondaryCta ? (
                  <Link
                    href={active.secondaryCta.href}
                    className="glass press inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface/80"
                  >
                    {active.secondaryCta.label}
                  </Link>
                ) : active.secondaryCta.kind === "whatsapp" ? (
                  <a
                    href={CONTACT.whatsappCommunityUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass press inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface/80"
                  >
                    {active.secondaryCta.label}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      openCollaborate("partner", { sourcePage: "audience-router" })
                    }
                    className="glass press inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface/80"
                  >
                    {active.secondaryCta.label}
                  </button>
                )}
              </div>
            </div>

            {/* Filled Right-Hand Card */}
            <div className="glass-strong flex flex-col justify-between rounded-[20px] p-6 lg:col-span-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.04em] text-ink-muted">
                  {active.rightCard.eyebrow}
                </p>
                <p className="mt-3 font-display text-5xl font-semibold tracking-tight tabular-nums text-ink">
                  {active.rightCard.metric}
                </p>
                <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                  {active.rightCard.metricLabel}
                </p>
              </div>
              <p className="mt-6 border-t border-border-subtle pt-4 text-sm text-ink-muted">
                {active.rightCard.footnote}
              </p>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}

export function AudienceRouter() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[var(--max-width)] px-4 py-16 sm:px-6 lg:px-8">
          <div className="glass h-80 rounded-[20px]" />
        </div>
      }
    >
      <AudienceRouterInner />
    </Suspense>
  );
}
