import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SITE_META, VERIFIED_METRICS } from "@/data/site";
import { HeroShaderWrapper } from "@/components/HeroShaderWrapper";
import { MaskTextReveal } from "@/components/MaskTextReveal";
import { CountUpMetric } from "@/components/CountUpMetric";
import { ScrollManifesto } from "@/components/ScrollManifesto";
import { AudienceRouter } from "@/components/AudienceRouter";
import { FeaturedInitiativesSection } from "@/components/FeaturedInitiativesSection";
import { CollegeSearchSection } from "@/components/CollegeSearchSection";
import { UpcomingEventsSection } from "@/components/UpcomingEventsSection";
import { PanIndiaHubsSection } from "@/components/PanIndiaHubsSection";
import { GalleryArchiveMosaic } from "@/components/GalleryArchiveMosaic";
import { ClosingJoinSection } from "@/components/ClosingJoinSection";
import { HomeCollaborateTrigger } from "@/components/HomeCollaborateTrigger";
import { SectionIndex } from "@/components/SectionIndex";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero + 2. Key Numbers */}
      <section className="relative overflow-x-clip border-b border-border-subtle/70">
        <HeroShaderWrapper />

        <div className="relative z-10 mx-auto max-w-[var(--max-width)] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              <SectionIndex number="01" label="National Stage" animateOnLoad />
              <div className="glass load-pill inline-flex flex-wrap items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold tracking-[0.04em] text-forest">
                <Sparkles className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                <span>{SITE_META.status}</span>
                <span className="rounded-full bg-stone px-2.5 py-0.5 text-ink">
                  {SITE_META.costModel}
                </span>
              </div>
            </div>

            <MaskTextReveal
              as="h1"
              text="Where Nervous Talkers Become (National) Leaders."
              className="text-display-hero mt-6 font-display text-ink"
            />

            <p className="load-rise mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg" style={{ animationDelay: "120ms" }}>
              Free weekly speaking practice, 45+ campus chapters, and live corporate projects across
              India.
            </p>

            <div className="load-rise mt-8 flex flex-wrap items-center gap-3.5" style={{ animationDelay: "180ms" }}>
              <HomeCollaborateTrigger label="Join free" sourcePage="hero" />
              <Link
                href="/practice"
                className="glass press inline-flex min-h-[48px] items-center rounded-full px-6 py-3 text-base font-semibold text-ink transition-colors hover:bg-surface/80"
              >
                Try practice
              </Link>
            </div>
          </div>

          {/* 2. Key Numbers */}
          <dl className="glass stagger mt-14 grid grid-cols-2 gap-6 rounded-[20px] p-6 sm:grid-cols-4 sm:p-7">
            {VERIFIED_METRICS.map((metric) => (
              <div key={metric.label} className="load-rise">
                <dt className="text-sm font-medium text-ink-muted">
                  {metric.label}
                </dt>
                <dd className="mt-1.5 font-display text-3xl font-semibold tabular-nums text-ink sm:text-4xl">
                  <CountUpMetric value={metric.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Choose Your Path (3-Path Selector) */}
      <div className="section-clip">
        <AudienceRouter />
      </div>

      {/* 4. Featured Initiatives (6) + View All + Find My Circle */}
      <FeaturedInitiativesSection />

      {/* 5. Find Your College */}
      <CollegeSearchSection />

      {/* 6. Upcoming Events */}
      <UpcomingEventsSection />

      {/* 7. Manifesto, Chapters Map & Photo Archive */}
      <ScrollManifesto />

      <section className="section-clip content-visibility-auto border-t border-border-subtle/70 py-16 md:py-24">
        <div className="mx-auto max-w-[var(--max-width)] space-y-20 px-4 sm:px-6 lg:px-8">
          <PanIndiaHubsSection />
          <GalleryArchiveMosaic />
        </div>
      </section>

      {/* 8. Closing "Join free" Section */}
      <ClosingJoinSection />
    </>
  );
}
