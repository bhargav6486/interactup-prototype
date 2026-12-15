import React from "react";
import type { Metadata } from "next";
import { HERO_CONTENT } from "@/data/home";
import { getFaqs } from "@/lib/content";
import { serializeJsonLd } from "@/lib/json-ld";
import { HeroShaderWrapper } from "@/components/HeroShaderWrapper";
import { HeroPointerGlow } from "@/components/HeroPointerGlow";
import { HeroTouchChroma } from "@/components/HeroTouchChroma";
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

      {/* A1. First screen */}
      <section className="relative overflow-x-clip border-b border-[var(--line)]">
        <HeroShaderWrapper />
        <HeroPointerGlow />
        <HeroTouchChroma />

        <div className="relative z-10 mx-auto max-w-[var(--max-width)] px-5 pb-8 pt-24 sm:px-8 md:pb-12 md:pt-32 lg:px-10 lg:pt-36">
          <div className="grid grid-cols-12 gap-x-5 gap-y-8 md:gap-x-6">
            <h1 className="text-hero col-span-12 font-display text-[var(--ink)] lg:col-span-10 lg:row-start-1">
              {HERO_CONTENT.headline}
            </h1>

            <div className="col-span-12 flex flex-col items-start gap-6 lg:col-span-6 lg:col-start-1 lg:row-start-2">
              <p className="max-w-[46ch] text-[17px] leading-[1.55] text-[var(--muted)]">
                {HERO_CONTENT.subline}
              </p>
              <HomeCollaborateTrigger label="Join free" sourcePage="hero" />
              <div className="w-full rounded-[4px] border border-[var(--line)] bg-[var(--field)] px-5 py-4 text-[var(--on-field)] md:px-7 md:py-5">
                <p className="text-[17px] leading-[1.55] tabular-nums">
                  {HERO_CONTENT.facts.join(" · ")}
                </p>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:row-start-2">
              <div
                role="img"
                aria-label="Placeholder for a real photo from an InteractUp session"
                className="flex aspect-[4/3] items-end rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-5"
              >
                <span className="text-[14px] leading-[1.45] text-[var(--muted)]">
                  Photo slot — real session photo to be supplied
                </span>
              </div>
            </div>
          </div>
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
