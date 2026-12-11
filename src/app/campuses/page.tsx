import React from "react";
import type { Metadata } from "next";
import { Building2, Check, Compass } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { CampusCtaButton } from "@/components/CampusCtaButton";
import { CampusesTimelineSection } from "@/components/CampusesTimelineSection";

export const metadata: Metadata = {
  title: "Campuses",
  description: "Launch an official InteractUp chapter on your college campus. 45+ chapters across India.",
};

const CHAPTER_BENEFITS = [
  "Campus Competitions",
  "R&D Integration",
  "Campus Live Projects",
  "Campus Internships",
  "International Delegation Exposure",
  "Campus Immersion Programs (incl. New Delhi Edition)",
];

export default function CampusesPage() {
  return (
    <>
      <PageHeader
        indexNumber="01"
        eyebrow="45+ Campus Chapters"
        title="Launch an official InteractUp chapter on your campus."
        description="Bring pan-India competitions, live corporate projects, R&D integration, and New Delhi Immersion exposure to your student body."
      />
      <section className="mx-auto max-w-[var(--max-width)] space-y-16 px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.04em] text-forest">
              <Building2 className="h-4 w-4" aria-hidden="true" />
              Verified chapter benefits
            </div>
            <h2 className="text-display-section mt-2 font-display text-ink">
              What partner colleges unlock
            </h2>
            <ul className="mt-6 space-y-3">
              {CHAPTER_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-3 rounded-[20px] border border-border-subtle bg-surface px-4 py-3.5 text-sm font-medium text-ink"
                >
                  <Check className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-ink-muted">
              Additional evolving benefits are disclosed directly to partner colleges upon chapter onboarding.
            </p>
            <div className="mt-6">
              <CampusCtaButton />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <PhotoPlaceholder label="University Immersion Program — New Delhi Edition & Campus Chapter photos (to be supplied)" />
            <div className="rounded-[20px] border border-border-subtle bg-surface p-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.04em] text-terracotta">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Flagship Spotlight
              </div>
              <h3 className="text-display-card mt-2 font-display font-semibold text-ink">
                University Immersion Program — New Delhi Edition
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Partner chapters nominate students across Engineering, Medical, Law, Management,
                Commerce, and Arts for immersive leadership, communication, and real-world exposure
                sessions in New Delhi.
              </p>
            </div>
          </div>
        </div>

        <CampusesTimelineSection />
      </section>
    </>
  );
}
