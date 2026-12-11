import React from "react";
import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ImpromptuChallenge } from "@/components/ImpromptuChallenge";
import { CircleMatcher } from "@/components/CircleMatcher";
import { StreakSimulator } from "@/components/StreakSimulator";
import { LinkedInPostStudio } from "@/components/LinkedInPostStudio";

export const metadata: Metadata = {
  title: "Practice Studio",
  description:
    "30-Second Impromptu Challenge, Circle Matcher, Streak Simulator, and LinkedIn Post Studio.",
};

export default function PracticePage() {
  return (
    <>
      <PageHeader
        indexNumber="01"
        eyebrow="Practice Studio"
        title="Build speaking clarity through structured, zero-judgment practice."
        description="Privacy-first practice tools designed for students—no microphone access, no fake AI scores, just deliberate reps."
      />
      <section className="clip-reveal mx-auto max-w-[var(--max-width)] space-y-10 px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-border-subtle bg-stone/60 px-5 py-3.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.04em] text-forest">
            <Sparkles className="h-4 w-4 text-terracotta" aria-hidden="true" />
            <span>No signup. No mic. Try it right now.</span>
          </div>
          <span className="text-xs font-semibold tracking-[0.04em] tabular-nums text-ink-muted">
            4 interactive tools · 100% client-side
          </span>
        </div>

        <ImpromptuChallenge />
        <CircleMatcher />
        <StreakSimulator />
        <LinkedInPostStudio />
      </section>
    </>
  );
}
