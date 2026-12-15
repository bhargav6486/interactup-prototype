import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { PROJECT_HUB_CHIPS, PROJECT_TRACKS, BRIEF_HUBS } from "@/data/projects";
import {
  PARTNER_HERO,
  PARTNER_INTRO,
  PARTNER_STEPS,
  PARTNER_TRUST,
} from "@/data/partners";
import { buildWhatsAppPrefillUrl } from "@/data/contact";
import { serializeJsonLd } from "@/lib/json-ld";
import { ProjectTracksGrid } from "@/components/ProjectTracksGrid";
import { PartnerBriefBuilder } from "@/components/PartnerBriefBuilder";
import { PartnerWays } from "@/components/PartnerWays";
import { PartnersImpact } from "@/components/PartnersImpact";
import { PartnersFaq } from "@/components/PartnersFaq";
import { IMPACT_ENTRIES } from "@/data/impact";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://interactup.in";

export const metadata: Metadata = {
  title: "Partner With InteractUp — Audits, Research & Campus Activations",
  description:
    "Partner with InteractUp's 6,000+ member community across 45+ campus chapters for pan-India mystery, fixed asset and stock audits, field research and campus activations.",
  alternates: { canonical: "/partners" },
  openGraph: {
    title: "Partner With InteractUp — Pan-India Youth Execution",
    description:
      "Audits, market research and campus activations executed by multidisciplinary student cohorts across 45+ campus chapters.",
    url: "/partners",
    type: "website",
    locale: "en_IN",
  },
};

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "InteractUp partner project tracks",
  itemListElement: PROJECT_TRACKS.map((track, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: track.name,
      description: track.summary,
      serviceType: track.status,
      areaServed: "IN",
      provider: { "@id": `${SITE_URL}/#organization` },
    },
  })),
};

export default function PartnersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(SERVICE_SCHEMA) }}
      />

      {/* Hero */}
      <section className="border-b border-border-subtle/70 bg-stone/45 pb-14 pt-28 md:pb-20 md:pt-32">
        <div className="hero-stagger mx-auto max-w-[var(--max-width)] px-4 sm:px-6 lg:px-8">
          <p className="hero-rise text-xs font-semibold tracking-[0.04em] text-forest">
            {PARTNER_HERO.eyebrow}
          </p>
          <h1 className="hero-rise text-display-section mt-4 max-w-4xl font-display text-ink">
            {PARTNER_HERO.headline}
          </h1>
          <p className="hero-rise mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {PARTNER_HERO.subline}
          </p>
          <div className="hero-rise mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#brief"
              className="btn-primary-glass press inline-flex min-h-[48px] items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-base font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
            >
              Scope a project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={buildWhatsAppPrefillUrl(PARTNER_HERO.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="glass press inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 py-3 text-base font-semibold text-ink transition-colors hover:bg-surface/80"
            >
              <MessageCircle className="h-4 w-4 text-forest" aria-hidden="true" />
              Message us on WhatsApp
            </a>
          </div>

          <ul className="hero-rise mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PARTNER_TRUST.map((fact) => (
              <li
                key={fact.id}
                className="glass flex items-start gap-2.5 rounded-[14px] px-4 py-3 text-sm text-ink-secondary"
              >
                <fact.icon className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <span>{fact.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto max-w-[var(--max-width)] space-y-16 px-4 py-16 sm:px-6 md:space-y-24 md:py-24 lg:px-8">
        {/* Intro */}
        <section aria-labelledby="partner-intro-heading" className="grid gap-6 lg:grid-cols-12">
          <h2
            id="partner-intro-heading"
            className="text-display-section font-display text-ink lg:col-span-5"
          >
            {PARTNER_INTRO.title}
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-ink-secondary lg:col-span-7 lg:text-lg">
            {PARTNER_INTRO.body}
          </p>
        </section>

        {/* Project tracks */}
        <section aria-label="Project tracks">
          <ProjectTracksGrid />
        </section>

        {/* Coverage strip */}
        <section aria-labelledby="coverage-heading" className="scroll-mt-28">
          <div className="glass flex flex-col gap-4 rounded-[20px] px-5 py-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2
                id="coverage-heading"
                className="text-xs font-semibold tracking-[0.04em] text-terracotta"
              >
                Coverage
              </h2>
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {PROJECT_HUB_CHIPS.map((hub) => (
                  <li
                    key={hub}
                    className="rounded-full border border-border-subtle bg-surface px-3 py-1 text-xs font-semibold text-ink-secondary"
                  >
                    {hub}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-ink-secondary">
              Same hubs shown on our{" "}
              <Link href="/#presence" className="font-semibold text-terracotta underline">
                home page map
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Brief builder */}
        <section id="brief" aria-labelledby="brief-heading" className="scroll-mt-28">
          <h2 id="brief-heading" className="text-display-section font-display text-ink">
            Build a partner brief.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Pick the tracks and hubs you have in mind. You will see exactly what will be sent before
            anything is submitted.
          </p>
          <PartnerBriefBuilder />
          <p className="mt-4 text-xs leading-relaxed text-ink-muted">
            {BRIEF_HUBS.length} hub groups, {PROJECT_TRACKS.length} tracks. Selections can also be
            shared as a plain-text brief.
          </p>
        </section>

        {/* Ways to partner */}
        <section aria-labelledby="ways-heading">
          <h2 id="ways-heading" className="text-display-section font-display text-ink">
            Ways to partner.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Three collaboration paths from the live InteractUp programme.
          </p>
          <div className="mt-8">
            <PartnerWays />
          </div>
        </section>

        {/* How to start */}
        <section aria-labelledby="start-heading">
          <h2 id="start-heading" className="text-display-section font-display text-ink">
            How to start.
          </h2>
          <ol className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PARTNER_STEPS.map((step, index) => (
              <li key={step.id} className="glass rounded-[20px] p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-stage text-sm font-bold tabular-nums text-on-dark">
                  {index + 1}
                </span>
                <h3 className="text-display-card mt-3 font-display font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{step.detail}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[20px] border border-border-subtle bg-stone/60 px-5 py-4 sm:flex-row sm:items-center">
            <p className="inline-flex items-start gap-2 text-sm text-ink-secondary">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
              Have specific partnership queries? Reach our team.
            </p>
            <a
              href={buildWhatsAppPrefillUrl(PARTNER_HERO.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-on-dark hover:bg-stage"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp the team
            </a>
          </div>
        </section>

        {/* Impact: rendered only when the data file has approved entries */}
        {IMPACT_ENTRIES.length > 0 && (
          <section aria-label="National impact and brand legacy">
            <PartnersImpact />
          </section>
        )}

        {/* FAQ */}
        <section aria-label="Partner FAQ">
          <PartnersFaq />
        </section>
      </div>
    </>
  );
}
