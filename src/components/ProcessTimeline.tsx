"use client";

import React, { useState } from "react";
import { m, useReducedMotion } from "motion/react";
import { Check, ArrowRight } from "lucide-react";
import { SectionIndex } from "./SectionIndex";

export interface ProcessStep {
  code: string;
  title: string;
  summary: string;
  deliverables: string[];
}

interface ProcessTimelineProps {
  indexNumber: string;
  indexLabel: string;
  title: string;
  description: string;
  steps: ProcessStep[];
  ctaLabel?: string;
  onCtaClick?: (activeStep: ProcessStep) => void;
}

/**
 * Interactive, reversible 4-step process timeline in flat Civic Stage tonal surfaces.
 */
export function ProcessTimeline({
  indexNumber,
  indexLabel,
  title,
  description,
  steps,
  ctaLabel,
  onCtaClick,
}: ProcessTimelineProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const reduced = useReducedMotion();
  const activeStep = steps[activeIdx] ?? steps[0];

  return (
    <section className="clip-reveal rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 lg:flex-row lg:items-end">
        <div>
          <SectionIndex number={indexNumber} label={indexLabel} />
          <h2 className="text-display-section mt-3 font-display text-ink">{title}</h2>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-secondary">
            {description}
          </p>
        </div>

        <span className="inline-flex shrink-0 items-center rounded-full border border-border-subtle bg-ivory px-3.5 py-1.5 text-xs font-semibold tabular-nums text-ink-muted">
          Step {activeIdx + 1} of {steps.length}
        </span>
      </div>

      {/* Scroll-Driven Progress Line */}
      <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-stone" aria-hidden="true">
        <div className="timeline-fill-bar h-full w-full rounded-full bg-terracotta" />
      </div>

      {/* Interactive Step Selector Strip */}
      <div
        role="tablist"
        aria-label={title}
        className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {steps.map((step, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={step.code}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveIdx(idx)}
              className={`relative flex flex-col items-start rounded-[20px] border p-4 text-left transition-colors ${
                isActive
                  ? "border-stage bg-stage text-ivory"
                  : "border-border-subtle bg-ivory text-ink hover:bg-stone"
              }`}
            >
              <span
                className={`text-xs font-semibold tracking-[0.04em] tabular-nums ${
                  isActive ? "text-accent-dark" : "text-terracotta"
                }`}
              >
                {step.code}
              </span>
              <span className="mt-1.5 font-display text-lg font-semibold leading-snug">
                {step.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Reversible Active Step Detail Panel */}
      <div className="mt-6 overflow-hidden rounded-[20px] border border-border-subtle bg-ivory p-6 sm:p-8">
        <m.div
          key={activeStep.code}
          initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduced ? { duration: 0 } : { duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          role="tabpanel"
          className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12"
        >
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.04em] tabular-nums text-forest">
                {activeStep.code}
              </p>
              <h3 className="text-display-card mt-2 font-display font-semibold text-ink">
                {activeStep.title}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-ink-secondary">
                {activeStep.summary}
              </p>

              {ctaLabel && onCtaClick && (
                <button
                  type="button"
                  onClick={() => onCtaClick(activeStep)}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-terracotta-hover"
                >
                  {ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="rounded-[20px] border border-border-subtle bg-surface p-5 lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.04em] text-ink-muted">
                Key Outcomes
              </p>
              <ul className="mt-3 space-y-2.5">
                {activeStep.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                    <span className="mt-0.5 rounded-full bg-forest/10 p-1 text-forest">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </m.div>
      </div>
    </section>
  );
}
