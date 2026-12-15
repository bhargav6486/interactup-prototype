import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Check,
  Clock,
  ExternalLink,
  Lightbulb,
  Rocket,
  Target,
  UsersRound,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CommunityPulse } from "@/components/CommunityPulse";
import { CommitteeSection } from "@/components/CommitteeSection";
import { HomeCollaborateTrigger } from "@/components/HomeCollaborateTrigger";

export const metadata: Metadata = {
  title: "Startup Launchpad, Mind Nutrients & Community Pulse",
  description:
    "Build with the Startup Launchpad, join invite-only Mind Nutrients peer batches, follow community announcements and events, and meet the National Core Committee.",
  alternates: { canonical: "/launchpad" },
  openGraph: {
    title: "Startup Launchpad, Mind Nutrients & Community Pulse | InteractUp",
    description:
      "Founder support, weekly peer teaching, community updates and the National Core Committee — all in one place.",
    url: "/launchpad",
    type: "website",
    locale: "en_IN",
  },
};

const ANCHORS = [
  { id: "startup", label: "Startup Launchpad" },
  { id: "mind-nutrients", label: "Mind Nutrients" },
  { id: "community-pulse", label: "Community Pulse" },
  { id: "committee", label: "National Core Committee" },
];

const CHECKIN_BULLETS = [
  {
    title: "MVP Testing",
    description: "Launch a functional, simple mockup of your business to the community.",
    icon: Rocket,
  },
  {
    title: "Co-Founder Matchmaking",
    description:
      "Interconnect with peers across engineering, medicine, law, design and business who complement your operating qualities.",
    icon: UsersRound,
  },
  {
    title: "Venture Pitching",
    description: "Share outlines and pitch files inside safe weekend showcases.",
    icon: Target,
  },
];

const BUILDER_GAINS = [
  "Early feedback on a working MVP before you spend on a launch.",
  "Co-founder introductions across engineering, medicine, law, design and business.",
  "A safe weekend showcase for pitch outlines and pitch files.",
  "A weekly peer check-in that resolves launch roadblocks.",
];

const NUTRIENT_BENEFITS = [
  {
    title: "Rapid thought structuring",
    description: "Refines rapid thought structuring under strict timers.",
    icon: Clock,
  },
  {
    title: "Learn by teaching",
    description: "Accelerates upskilling by teaching others what you learn.",
    icon: Lightbulb,
  },
  {
    title: "A real professional network",
    description: "Builds lasting, zero-jealousy professional networks.",
    icon: UsersRound,
  },
];

const RELATED_INITIATIVES = [
  { slug: "start-up-group", name: "Start-Up Group" },
  { slug: "blueprint-syndicate", name: "Blueprint Syndicate" },
];

export default function LaunchpadPage() {
  return (
    <>
      <PageHeader
        eyebrow="Founders & Community"
        title="Startup Launchpad, Mind Nutrients & Community Pulse."
        description="Founder support, weekly peer teaching, community updates and the National Core Committee — gathered in one place."
      />

      {/* In-page navigation */}
      <nav
        aria-label="Launchpad sections"
        className="sticky top-[5.5rem] z-30 border-b border-border-subtle bg-ivory/95 backdrop-blur"
      >
        <div className="mx-auto max-w-[var(--max-width)] px-4 sm:px-6 lg:px-8">
          <ul className="no-scrollbar flex gap-2 overflow-x-auto py-3">
            {ANCHORS.map((anchor) => (
              <li key={anchor.id} className="shrink-0">
                <a
                  href={`#${anchor.id}`}
                  className="inline-flex min-h-[40px] items-center rounded-full border border-border-subtle bg-surface px-4 py-1.5 text-xs font-semibold text-ink-secondary transition-colors hover:bg-stone hover:text-ink"
                >
                  {anchor.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="mx-auto max-w-[var(--max-width)] space-y-16 px-4 py-16 sm:px-6 md:space-y-24 md:py-24 lg:px-8">
        {/* Startup Launchpad */}
        <section id="startup" aria-labelledby="startup-heading" className="scroll-mt-32">
          <p className="text-xs font-semibold tracking-[0.04em] text-terracotta">
            Builders Launchpad
          </p>
          <h2 id="startup-heading" className="text-display-section mt-2 font-display text-ink">
            Startup Launchpad.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Turn theories into real execution. Co-create early-stage products and track operational
            checklists.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="glass rounded-[20px] p-6 sm:p-8 lg:col-span-7">
              <h3 className="font-display text-xl font-semibold text-ink">
                Startup Check-in Guidelines
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Our weekly peer checking session focuses on getting early feedback, resolving launch
                roadblocks, and building minimum viable products. Zero transactional card-swapping.
                Just peer ownership.
              </p>
              <ul className="mt-6 space-y-4">
                {CHECKIN_BULLETS.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-terracotta/10 text-terracotta"
                    >
                      <item.icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-ink">{item.title}</h4>
                      <p className="mt-0.5 text-sm leading-relaxed text-ink-secondary">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="glass rounded-[20px] p-6">
                <h3 className="font-display text-lg font-semibold text-ink">What builders get</h3>
                <ul className="mt-3 space-y-2.5">
                  {BUILDER_GAINS.map((gain) => (
                    <li key={gain} className="flex items-start gap-2 text-sm text-ink-secondary">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                      <span>{gain}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-ink-muted">
                  Submit a startup idea outline and list the operational skills you are seeking. The
                  team matches you with compatible builder profiles.
                </p>
              </div>

              <div className="rounded-[20px] bg-stage p-6 text-on-dark">
                <h3 className="font-display text-lg font-semibold">Co-Founder Matching Portal</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-dark">
                  Share your idea outline and the skills you need. Matches are made with compatible
                  builder profiles.
                </p>
                <a
                  href="https://forms.gle/HYiU5XBBmQqhFTzx6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
                >
                  Submit Pitch Deck
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xs font-semibold tracking-[0.04em] text-ink-muted">
              Related initiatives
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {RELATED_INITIATIVES.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/initiatives#${item.slug}`}
                    className="glass group flex min-h-[64px] items-center justify-between gap-3 rounded-[16px] px-4 py-3 transition-colors hover:bg-surface/80"
                  >
                    <span className="text-sm font-semibold text-ink">{item.name}</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-terracotta transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Mind Nutrients */}
        <section id="mind-nutrients" aria-labelledby="nutrients-heading" className="scroll-mt-32">
          <p className="text-xs font-semibold tracking-[0.04em] text-forest">
            Peer intellectual hub
          </p>
          <h2 id="nutrients-heading" className="text-display-section mt-2 font-display text-ink">
            Mind Nutrients.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Weekly peer-learning batches where members across every discipline take turns teaching
            practical modern frameworks.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="glass rounded-[20px] p-6 sm:p-8 lg:col-span-7">
              <h3 className="font-display text-xl font-semibold text-ink">
                How Mind Nutrients operates
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Every week, groups of 6–7 student builders pick complex modern topics (AI workflows,
                policy and law, healthcare and tech systems, strategy, valuation) to study
                independently, then teach the group in 10 minutes.
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {NUTRIENT_BENEFITS.map((benefit) => (
                  <li key={benefit.title} className="rounded-[16px] border border-border-subtle bg-ivory/70 p-4">
                    <benefit.icon className="h-4 w-4 text-forest" aria-hidden="true" />
                    <h4 className="mt-2 text-sm font-semibold text-ink">{benefit.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                      {benefit.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col rounded-[20px] bg-stage p-6 text-on-dark sm:p-8 lg:col-span-5">
              <Brain className="h-5 w-5 text-accent-dark" aria-hidden="true" />
              <h3 className="mt-3 font-display text-xl font-semibold">Apply to the invite-only circle</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-dark">
                To preserve high-quality sharing, batches are strictly invite-only. Apply to the
                weekend active showcase to secure your invitation badge.
              </p>
              <a
                href="https://forms.gle/HPDf9FKAobU9k91t7"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[48px] items-center gap-2 self-start rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
              >
                Apply for Invite Allocation
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </section>

        {/* Community Pulse */}
        <section
          id="community-pulse"
          aria-labelledby="pulse-heading"
          className="scroll-mt-32"
        >
          <p className="text-xs font-semibold tracking-[0.04em] text-terracotta">
            Announcements &amp; newsletters
          </p>
          <h2 id="pulse-heading" className="text-display-section mt-2 font-display text-ink">
            Community Pulse.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Stay updated with live community milestones, debate schedules, and open workshop slots.
          </p>
          <div className="mt-8">
            <Suspense
              fallback={
                <div className="min-h-[420px] rounded-[20px] border border-border-subtle bg-surface/40">
                  <p className="sr-only">Loading community updates</p>
                </div>
              }
            >
              <CommunityPulse />
            </Suspense>
          </div>
        </section>

        {/* National Core Committee */}
        <section id="committee" aria-labelledby="committee-heading" className="scroll-mt-32">
          <p className="text-xs font-semibold tracking-[0.04em] text-forest">
            Leadership &amp; governance
          </p>
          <h2
            id="committee-heading"
            className="text-display-section mt-2 font-display text-ink"
          >
            National Core Committee.
          </h2>
          <div className="mt-4">
            <CommitteeSection />
          </div>
        </section>
      </div>

      {/* Closing band */}
      <section
        aria-labelledby="launchpad-closing-heading"
        className="border-t border-border-subtle/70 bg-stone/50 py-16 md:py-24"
      >
        <div className="mx-auto max-w-[var(--max-width)] px-4 sm:px-6 lg:px-8">
          <div className="glass flex flex-col items-start justify-between gap-6 rounded-[20px] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2
                id="launchpad-closing-heading"
                className="text-display-section font-display text-ink"
              >
                Don&apos;t just watch. Jump in!
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                Join free as a student or builder, bring a chapter to your college, or scope a
                partner project with the team.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <HomeCollaborateTrigger label="Join free" sourcePage="launchpad-closing" />
              <Link
                href="/partners#brief"
                className="glass press inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 py-3 text-base font-semibold text-ink transition-colors hover:bg-surface/80"
              >
                Scope a project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
