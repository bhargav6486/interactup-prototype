import React from "react";
import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import {
  EyebrowReveal,
  TitleReveal,
  TextReveal,
  Reveal,
  SpotlightCard,
} from "@/components/PracticeMotion";
import { ImpromptuChallenge } from "@/components/ImpromptuChallenge";
import { CircleMatcher } from "@/components/CircleMatcher";
import { StreakSimulator } from "@/components/StreakSimulator";
import { LinkedInPostStudio } from "@/components/LinkedInPostStudio";

export const metadata: Metadata = {
  title: "Practice Studio",
  description:
    "30-Second Impromptu Challenge, Circle Matcher, Streak Simulator, and LinkedIn Post Studio.",
};

const TOOL_LINKS = [
  { href: "#daily-impromptu", label: "Daily 30s" },
  { href: "#circle-matcher", label: "Circle Matcher" },
  { href: "#streak-simulator", label: "Streak" },
  { href: "#linkedin-studio", label: "LinkedIn Post" },
];

export default function PracticePage() {
  return (
    <>
      <section className="page-header-wipe border-b border-border-subtle/70 py-16 md:py-20">
        <div className="mx-auto max-w-[var(--max-width)] px-4 sm:px-6 lg:px-8">
          <EyebrowReveal label="(01) Practice Studio" immediate className="text-ink-muted" />
          <TitleReveal
            as="h1"
            text="Build speaking clarity through structured, zero-judgment practice."
            className="text-display-section mt-3 max-w-3xl font-display text-ink"
            immediate
          />
          <TextReveal
            text="Privacy-first practice tools designed for students—no microphone access, no fake AI scores, just deliberate reps."
            className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg"
            immediate
            delay={0.28}
          />
          <div
            aria-hidden="true"
            className="line-draw mt-8 h-px w-full origin-left bg-border-subtle"
          />
        </div>
      </section>

      <section className="mx-auto max-w-[var(--max-width)] space-y-10 px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <Reveal immediate delay={0.35}>
          <SpotlightCard className="glass rounded-[20px] px-5 py-3.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.04em] text-forest">
                <Sparkles className="h-4 w-4 text-terracotta" aria-hidden="true" />
                <span>No signup. No mic. Try it right now.</span>
              </div>
              <nav aria-label="Practice Tools" className="stagger flex flex-wrap items-center gap-2">
                {TOOL_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="load-rise glass-strong press inline-flex min-h-[36px] items-center rounded-full px-3 py-1 text-xs font-semibold text-ink hover:bg-surface"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </SpotlightCard>
        </Reveal>

        <ImpromptuChallenge />
        <CircleMatcher />
        <StreakSimulator />
        <LinkedInPostStudio />
      </section>
    </>
  );
}
