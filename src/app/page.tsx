import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { SITE_META, VERIFIED_METRICS } from "@/data/site";
import { HeroShaderWrapper } from "@/components/HeroShaderWrapper";
import { MaskTextReveal } from "@/components/MaskTextReveal";
import { TextRollButton } from "@/components/TextRollButton";
import { CountUpMetric } from "@/components/CountUpMetric";
import { ScrollManifesto } from "@/components/ScrollManifesto";
import { AudienceRouter } from "@/components/AudienceRouter";
import { InitiativeExplorer } from "@/components/InitiativeExplorer";
import { PanIndiaHubsSection } from "@/components/PanIndiaHubsSection";
import { GalleryArchiveMosaic } from "@/components/GalleryArchiveMosaic";
import { HomeCollaborateTrigger } from "@/components/HomeCollaborateTrigger";

export default function HomePage() {
  return (
    <>
      {/* Act I: Hero — Shaders Stack (Swirl + ChromaFlow + FlutedGlass + FilmGrain) */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-ivory">
        <HeroShaderWrapper />

        <div className="relative z-10 mx-auto max-w-[var(--max-width)] px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-4xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-border-subtle bg-surface/90 px-3.5 py-1.5 text-xs font-semibold text-forest backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              <span>{SITE_META.status}</span>
              <span className="rounded-full bg-stone px-2 py-0.5 text-ink">{SITE_META.costModel}</span>
            </div>

            <MaskTextReveal
              as="h1"
              text={`${SITE_META.tagline}.`}
              className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-7xl"
            />

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              A pan-India leadership, career, and public speaking ecosystem for students across
              every stream, working professionals, colleges, and partner brands.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <TextRollButton
                label="Try the 30-Sec Impromptu Challenge"
                href="/practice"
                variant="terracotta"
              />
              <HomeCollaborateTrigger />
            </div>
          </div>

          {/* Verified Metrics Strip */}
          <dl className="mt-14 grid grid-cols-2 gap-6 rounded-2xl border border-border-subtle bg-surface/85 p-6 backdrop-blur-xs sm:grid-cols-4 sm:p-7">
            {VERIFIED_METRICS.map((metric) => (
              <div key={metric.label}>
                <dt className="text-xs font-medium text-ink-muted">{metric.label}</dt>
                <dd className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
                  <CountUpMetric value={metric.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Scroll-Linked Mission Manifesto */}
      <ScrollManifesto />

      {/* Act II: Interactive 4-Audience Router */}
      <AudienceRouter />

      {/* Act III: Filterable 13-Initiative Explorer */}
      <section className="mx-auto max-w-[var(--max-width)] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-terracotta">
              The ecosystem
            </p>
            <MaskTextReveal
              as="h2"
              text="13 initiatives, organized by where you want to grow."
              className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            />
          </div>
          <Link
            href="/initiatives"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:text-terracotta-hover"
          >
            Full initiatives directory
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <InitiativeExplorer />
      </section>

      {/* Act IV: Interactive 3D Pan-India Hub Constellation + Gallery Archive Mosaic */}
      <section className="border-t border-border-subtle bg-stone/50 py-16 sm:py-20">
        <div className="mx-auto max-w-[var(--max-width)] space-y-20 px-4 sm:px-6 lg:px-8">
          <PanIndiaHubsSection />
          <GalleryArchiveMosaic />
        </div>
      </section>
    </>
  );
}
