import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, ArrowRight, ExternalLink } from "lucide-react";
import { CONTACT } from "@/data/contact";
import { HERO_CONTENT } from "@/data/home";
import { getFaqs } from "@/lib/content";
import { serializeJsonLd } from "@/lib/json-ld";
import { HeroShaderWrapper } from "@/components/HeroShaderWrapper";
import { HeroPointerGlow } from "@/components/HeroPointerGlow";
import { MaskTextReveal } from "@/components/MaskTextReveal";
import { CountUpMetric } from "@/components/CountUpMetric";
import { ScrollManifesto } from "@/components/ScrollManifesto";
import { AudienceRouter } from "@/components/AudienceRouter";
import { HomeTracksOverview } from "@/components/HomeTracksOverview";
import { HomeImpactRibbon } from "@/components/HomeImpactRibbon";
import { HomeLiveProjectsTeaser } from "@/components/HomeLiveProjectsTeaser";
import { PanIndiaHubsSection } from "@/components/PanIndiaHubsSection";
import { GalleryArchiveMosaic } from "@/components/GalleryArchiveMosaic";
import { FaqSection } from "@/components/FaqSection";
import { ClosingJoinSection } from "@/components/ClosingJoinSection";
import { HomeCollaborateTrigger } from "@/components/HomeCollaborateTrigger";
import { SectionIndex } from "@/components/SectionIndex";

export const metadata: Metadata = {
  title: "InteractUp: Where Nervous Talkers Become National Leaders",
  description:
    "Free youth leadership and public speaking community with 6,000+ members across streams and 45+ campus chapters pan-India.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "InteractUp: Where Nervous Talkers Become National Leaders",
    description:
      "Free youth leadership and public speaking community with 6,000+ members and 45+ campus chapters across India.",
    type: "website",
    locale: "en_IN",
    url: "/",
  },
};

const FAQ_SCHEMA = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
});

export default async function HomePage() {
  const faqs = await getFaqs();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(FAQ_SCHEMA(faqs)) }}
      />

      {/* A1. Hero + Key Numbers */}
      <section className="relative overflow-x-clip border-b border-border-subtle/70">
        <HeroShaderWrapper />
        <HeroPointerGlow />

        <div className="relative z-10 mx-auto max-w-[var(--max-width)] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="hero-stagger max-w-4xl">
            <div className="hero-rise flex flex-wrap items-center gap-2.5">
              <SectionIndex number="01" label="National Stage" animateOnLoad />
              {HERO_CONTENT.badges.map((badge, idx) => (
                <span
                  key={badge}
                  className={`glass load-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold tracking-[0.04em] ${
                    idx === 0 ? "text-forest" : "text-ink"
                  }`}
                >
                  {idx === 0 && (
                    <Sparkles className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  )}
                  {badge}
                </span>
              ))}
            </div>

            <MaskTextReveal
              as="h1"
              text={HERO_CONTENT.headline}
              className="hero-rise text-display-hero mt-6 font-display text-ink"
            />

            <p className="hero-rise mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {HERO_CONTENT.subline}
            </p>

            <div className="hero-rise mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/practice#challenge"
                className="btn-primary-glass press inline-flex min-h-[48px] items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-base font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
              >
                Try the 30-Sec Impromptu Challenge
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <HomeCollaborateTrigger label="Collaborate / Join" sourcePage="hero" />
            </div>

            {/* Official WhatsApp Community + LinkedIn */}
            <div className="hero-rise mt-5 flex flex-wrap items-center gap-4">
              <a
                href={CONTACT.whatsappCommunityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-forest hover:text-ink"
              >
                Join our WhatsApp community
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={CONTACT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="InteractUp on LinkedIn (opens in a new tab)"
                className="glass inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-ink hover:bg-surface/80"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Stats Strip */}
          <dl className="glass hero-stagger mt-12 grid grid-cols-2 gap-6 rounded-[20px] p-6 sm:grid-cols-4 sm:p-7">
            {HERO_CONTENT.stats.map((metric) => (
              <div key={metric.label} className="hero-rise">
                <dt className="text-sm font-medium text-ink-muted">{metric.label}</dt>
                <dd className="mt-1.5 font-display text-3xl font-semibold tabular-nums text-ink sm:text-4xl">
                  <CountUpMetric value={metric.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* A2. Manifesto */}
      <ScrollManifesto />

      {/* A3. Audience Switcher (4 tabs, deep-linkable ?path=...) */}
      <div className="section-clip">
        <AudienceRouter />
      </div>

      {/* A4. Everything Under One Roof (4 track cards) */}
      <HomeTracksOverview />

      {/* A5. Impact Ribbon */}
      <HomeImpactRibbon />

      {/* A6. Live Projects Teaser */}
      <HomeLiveProjectsTeaser />

      {/* A7 & A8. Pan-India Hubs + Gallery */}
      <section className="section-clip content-visibility-auto border-t border-border-subtle/70 py-16 md:py-24">
        <div className="mx-auto max-w-[var(--max-width)] space-y-20 px-4 sm:px-6 lg:px-8">
          <PanIndiaHubsSection />
          <GalleryArchiveMosaic />
        </div>
      </section>

      {/* A9. FAQ + FAQPage JSON-LD */}
      <FaqSection items={faqs} indexNumber="07" />

      {/* A10. Closing Band */}
      <ClosingJoinSection />
    </>
  );
}
