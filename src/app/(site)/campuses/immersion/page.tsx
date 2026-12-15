import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PhotoSlot, IllustrativeBadge } from "@/components/PhotoSlot";
import { getImage } from "@/data/images";
import {
  BEHAVIOURAL_DIMENSIONS,
  CORE_COMPETENCIES,
  IMMERSION_FACTS,
  IMMERSION_INCLUSIONS,
  IMMERSION_OUTCOMES,
  MARKET_CHALLENGE_CAPABILITIES,
  PEDAGOGICAL_STAGES,
  WORKSHOPS_AND_ARENAS,
} from "@/data/immersion";
import {
  CohortBudgetEstimator,
  DelhiDestinationsSection,
  ImmersionProposalForm,
  MindGamesExplorer,
  ModularScheduleTimeline,
} from "@/components/ImmersionInteractive";

export const metadata: Metadata = {
  title: "University Immersion Program — New Delhi Edition",
  description:
    "Customizable multi-day immersion programmes in New Delhi combining live market challenges, strategic mind games, and structured behavioural observation.",
  alternates: {
    canonical: "/campuses/immersion",
  },
  openGraph: {
    title: "University Immersion Program — New Delhi Edition | InteractUp",
    description:
      "Where academic theory meets real-world execution. 2–7 days in New Delhi for 20+ student cohorts.",
    url: "/campuses/immersion",
    type: "website",
  },
};

const SUB_NAV = [
  { href: "#pedagogy", label: "01 Pedagogy" },
  { href: "#workshops", label: "02 Workshops" },
  { href: "#market-challenge", label: "03 Market & Games" },
  { href: "#exposure", label: "04 Delhi Exposure" },
  { href: "#schedule", label: "05 Schedule" },
  { href: "#estimator", label: "06 Estimator" },
  { href: "#proposal", label: "Proposal" },
];

export default function ImmersionPage() {
  const hero = getImage("immersion-hero");

  return (
    <>
      <link
        rel="preload"
        as="image"
        href={hero.src}
        imageSrcSet={hero.srcSet}
        imageSizes="100vw"
        fetchPriority="high"
      />
      <header className="relative isolate overflow-hidden border-b border-border-subtle bg-stage">
        {/* Pre-optimised WebP with our own srcSet from the image manifest. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hero.src}
          srcSet={hero.srcSet}
          sizes="100vw"
          width={hero.width}
          height={hero.height}
          alt={hero.alt}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          style={{ objectPosition: hero.objectPosition }}
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-stage/90 sm:hidden" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-stage via-stage/95 to-stage/15 sm:block"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-stage/90 via-stage/20 to-transparent"
        />

        <div className="hero-stagger mx-auto max-w-[var(--max-width)] px-4 pb-16 pt-32 sm:px-6 md:pb-20 md:pt-40 lg:px-8">
          <p className="hero-rise text-sm font-medium text-on-dark/80">
            University Immersion Program · New Delhi Edition
          </p>
          <h1 className="hero-rise mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-on-dark sm:text-5xl">
            Where academic theory meets real-world execution.
          </h1>
          <p className="hero-rise mt-5 max-w-2xl text-base leading-relaxed text-on-dark/90 sm:text-lg">
            InteractUp partners with universities and colleges to deliver customizable, multi-day
            immersion programmes in New Delhi—combining live market challenges, strategic mind
            games, and structured behavioural observation.
          </p>
          <div className="hero-rise mt-8 flex flex-wrap gap-3">
            <a
              href="#proposal"
              className="inline-flex items-center gap-2 rounded-md bg-terracotta px-5 py-3 text-sm font-semibold text-on-dark hover:bg-terracotta-hover"
            >
              Partner with us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#estimator"
              className="inline-flex items-center gap-2 rounded-md border border-on-dark/40 bg-on-dark/10 px-5 py-3 text-sm font-semibold text-on-dark backdrop-blur-sm hover:bg-on-dark/20"
            >
              Estimate cohort investment
            </a>
          </div>

          <dl className="hero-rise mt-12 grid max-w-3xl grid-cols-2 gap-3 lg:grid-cols-4">
            {IMMERSION_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-on-dark/20 bg-on-dark/10 p-4 backdrop-blur-sm"
              >
                <dt className="text-xs font-medium text-on-dark/75">{fact.label}</dt>
                <dd className="mt-1 font-display text-lg font-bold text-on-dark">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {hero.illustrative && (
          <IllustrativeBadge className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6" />
        )}
      </header>

      {/* Sticky Section Sub-Nav (desktop) / Simple Anchors (mobile) */}
      <nav
        aria-label="Immersion Sections"
        className="border-b border-border-subtle bg-ivory/95 md:sticky md:top-[4.75rem] md:z-30 md:backdrop-blur-sm"
      >
        <div className="mx-auto flex max-w-[var(--max-width)] gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {SUB_NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-terracotta hover:text-terracotta"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-[var(--max-width)] space-y-20 px-4 py-12 sm:px-6 lg:px-8">
        {/* 01 Pedagogical Architecture */}
        <section id="pedagogy" className="space-y-8">
          <div>
            <p className="text-sm font-medium text-terracotta">01 · Pedagogical architecture</p>
            <h2 className="mt-1 font-display text-3xl font-bold text-ink">
              Designed for Deans, IQAC and Placement Cells
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-ink-secondary sm:text-base">
              Every module follows a four-stage experiential learning cycle—ensuring students do
              not merely participate in activities, but internalize habits of leadership and
              rigour.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PEDAGOGICAL_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="rounded-xl border border-border-subtle bg-surface p-5"
              >
                <span className="text-xs font-bold text-terracotta">{stage.step}</span>
                <h3 className="mt-1 font-display text-lg font-bold text-ink">{stage.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-border-subtle bg-stone/50 p-6">
            <h3 className="font-display text-lg font-bold text-ink">
              Core Competencies (12)
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {CORE_COMPETENCIES.map((comp) => (
                <li
                  key={comp}
                  className="rounded-full border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-ink"
                >
                  {comp}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 02 Workshops & Performance Arenas */}
        <section id="workshops" className="space-y-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-terracotta">
                02 · Workshops and performance arenas
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-ink">
                High-accountability stages
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {WORKSHOPS_AND_ARENAS.map((ws) => (
                  <div
                    key={ws.title}
                    className="rounded-xl border border-border-subtle bg-surface p-5"
                  >
                    <h3 className="font-display text-lg font-bold text-ink">{ws.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      {ws.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <PhotoSlot imageId="immersion-workshops" sizes="(min-width: 1024px) 480px, 100vw" />
            </div>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-ink">
              Individual Tracking &amp; InteractUp Credits
            </h3>
            <p className="mt-2 max-w-3xl text-sm text-ink-secondary">
              Participants are observed across behavioural dimensions beyond classroom exams.
              Performance across every round earns InteractUp Credits—a fictional currency used
              for resource allocation, accountability, and final honours across 8 dimensions:
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {BEHAVIOURAL_DIMENSIONS.map((dim) => (
                <li
                  key={dim}
                  className="flex items-center gap-2 rounded-lg border border-border-subtle bg-ivory px-3.5 py-2.5 text-xs font-semibold text-ink"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-forest" aria-hidden="true" />
                  {dim}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 03 The Real Delhi Market Challenge + 10 Mind Games */}
        <section id="market-challenge" className="space-y-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-terracotta">
                03 · Flagship field simulation
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-ink">
                The Real Delhi Market Challenge
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                Teams receive a starting seed amount and are challenged to multiply its value
                through real-world tasks in a live market environment—applying unit economics,
                customer discovery, technical problem-solving, and live negotiation.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {MARKET_CHALLENGE_CAPABILITIES.map((cap) => (
                  <li
                    key={cap}
                    className="rounded-full border border-border-subtle bg-surface px-3 py-1.5 text-xs font-semibold text-ink"
                  >
                    {cap}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <PhotoSlot imageId="immersion-market" sizes="(min-width: 1024px) 480px, 100vw" />
            </div>
          </div>

          <MindGamesExplorer />
        </section>

        {/* 04 City & Cultural Exposure */}
        <section id="exposure" className="space-y-8">
          <div>
            <p className="text-sm font-medium text-terracotta">04 · City and cultural exposure</p>
            <h2 className="mt-1 font-display text-3xl font-bold text-ink">
              Delhi Sightseeing and Iconic Landmarks
            </h2>
          </div>

          <DelhiDestinationsSection />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="rounded-xl border border-border-subtle bg-surface p-6">
                <h3 className="font-display text-xl font-bold text-ink">
                  Evenings &amp; Celebration
                </h3>
                <p className="mt-2 text-sm text-ink-secondary">
                  Live singer performance and interactive jamming, open-stage student talent
                  showcase, and the Grand Finale closing ceremony with awards and prizes.
                </p>
              </div>
              <div className="rounded-xl border border-border-subtle bg-stone/60 p-6">
                <h3 className="font-display text-xl font-bold text-ink">
                  Post-Immersion Pathways
                </h3>
                <p className="mt-2 text-sm text-ink-secondary">
                  Outstanding cohorts unlock pathways to the{" "}
                  <strong className="text-ink">
                    International Youth Summit (December Edition)
                  </strong>{" "}
                  and the <strong className="text-ink">Special Winners&apos; Arena</strong>{" "}
                  (subject to eligibility and selection).
                </p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <PhotoSlot imageId="immersion-evening" sizes="(min-width: 1024px) 480px, 100vw" />
            </div>
          </div>
        </section>

        {/* 05 Modular Schedule */}
        <section id="schedule" className="space-y-6">
          <div>
            <p className="text-sm font-medium text-terracotta">05 · Modular schedule</p>
            <h2 className="mt-1 font-display text-3xl font-bold text-ink">
              Flexible &amp; Extendable Programme Structure
            </h2>
          </div>
          <ModularScheduleTimeline />
        </section>

        {/* 06 Cohort Budget Estimator + Inclusions & Outcomes */}
        <section id="estimator" className="space-y-8">
          <CohortBudgetEstimator />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border-subtle bg-surface p-6">
              <h3 className="font-display text-xl font-bold text-ink">
                All-Inclusive Programme Coverage (8)
              </h3>
              <ul className="mt-4 space-y-2.5">
                {IMMERSION_INCLUSIONS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-surface p-6">
              <h3 className="font-display text-xl font-bold text-ink">
                Institutional &amp; Student Outcomes (8)
              </h3>
              <ul className="mt-4 space-y-2.5">
                {IMMERSION_OUTCOMES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Request Proposal Form */}
        <section id="proposal" className="space-y-4">
          <ImmersionProposalForm />
          <p className="text-center text-xs text-ink-muted">
            Looking for an ongoing campus chapter instead?{" "}
            <Link href="/campuses" className="font-semibold text-terracotta underline">
              Return to Campus Chapters
            </Link>
          </p>
        </section>
      </div>
    </>
  );
}
