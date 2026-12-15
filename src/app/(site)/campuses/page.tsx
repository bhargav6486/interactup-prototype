import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CampusCtaButton } from "@/components/CampusCtaButton";
import { BenefitNavigator } from "@/components/BenefitNavigator";
import { PhotoSlot } from "@/components/PhotoSlot";
import { CampusesTimelineSection } from "@/components/CampusesTimelineSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CAMPUSES_FAQS, IMMERSION_TEASER_FACTS } from "@/data/campuses";
import { CONTACT } from "@/data/contact";
import { serializeJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "Campuses",
  description:
    "Partner with InteractUp's National Committees across 45+ campus chapters for competitions, student-support R&D, live projects, internships, and New Delhi Immersion.",
  alternates: {
    canonical: "/campuses",
  },
  openGraph: {
    title: "Campuses | InteractUp",
    description:
      "Launch an official InteractUp chapter on your campus across Engineering, Medical, Law, Management, Commerce, and Arts.",
    url: "/campuses",
    type: "website",
  },
};

export default function CampusesPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: CAMPUSES_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />
      <PageHeader
        eyebrow="45+ Campus Chapters"
        title="Launch an official InteractUp chapter on your campus."
        description="Partner with InteractUp's National Committees to bring campus competitions, student-support R&D, live industry projects, curated internships, and international delegation pathways to students across every stream."
      />

      <section className="mx-auto max-w-[var(--max-width)] space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        {/* Primary Campus CTAs */}
        <div className="flex flex-wrap items-center gap-3.5">
          <CampusCtaButton />
          <Link
            href="/campuses/immersion#proposal"
            className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-stone"
          >
            Request an immersion proposal
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={CONTACT.whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold text-forest hover:underline"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            WhatsApp {CONTACT.whatsappNumberDisplay}
          </a>
        </div>

        {/* 7 Chapter Benefits Navigator */}
        <div>
          <p className="text-sm font-medium text-forest">Chapter benefits</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
            What official partner campuses unlock
          </h2>
          <div className="mt-6">
            <BenefitNavigator />
          </div>
        </div>

        {/* Flagship Immersion Teaser */}
        <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-border-subtle bg-stone/50 p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-terracotta">Flagship program</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
              University Immersion Program — New Delhi Edition
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Customizable multi-day immersion in New Delhi combining live market challenges,
              strategic mind games, and structured behavioural observation across every stream.
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {IMMERSION_TEASER_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-border-subtle bg-surface p-3"
                >
                  <dt className="text-[11px] font-medium text-ink-muted">{fact.label}</dt>
                  <dd className="mt-1 text-xs font-bold text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <Link
              href="/campuses/immersion"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-stage px-5 py-2.5 text-sm font-semibold text-on-dark transition-colors hover:bg-stage/90"
            >
              Explore the Immersion Program
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <PhotoSlot imageId="campuses-teaser" sizes="(min-width: 1024px) 560px, 100vw" />
          </div>
        </div>

        <CampusesTimelineSection />

        <FaqAccordion title="Campus & Partnership FAQs" items={CAMPUSES_FAQS} />
      </section>
    </>
  );
}
