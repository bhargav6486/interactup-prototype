import React from "react";
import type { Metadata } from "next";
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
        eyebrow="Practice Studio"
        title="Build speaking clarity through structured, zero-judgment practice."
        description="Privacy-first practice tools designed for students—no microphone access, no fake AI scores, just deliberate reps."
      />
      <section className="mx-auto max-w-[var(--max-width)] space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        <ImpromptuChallenge />
        <CircleMatcher />
        <StreakSimulator />
        <LinkedInPostStudio />
      </section>
    </>
  );
}
