import React from "react";
import type { Metadata } from "next";
import { Rocket, Brain, Megaphone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Launchpad",
  description: "Startup Launchpad, Mind Nutrients invite-only circle, and community announcements.",
};

export default function LaunchpadPage() {
  return (
    <>
      <PageHeader
        indexNumber="01"
        eyebrow="Founders & Community"
        title="Startup Launchpad, Mind Nutrients & Community Pulse."
        description="A space for aspiring entrepreneurs, deep-thinking peer circles, and national announcements."
      />
      <section className="clip-reveal mx-auto max-w-[var(--max-width)] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-3">
          <div className="hover-lift rounded-[20px] border border-border-subtle bg-surface p-6 md:mt-0">
            <Rocket className="h-5 w-5 text-terracotta" aria-hidden="true" />
            <h2 className="text-display-card mt-3 font-display font-semibold text-ink">
              Startup Launchpad
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              Check-in guidelines and Co-Founder Matching for student and early-stage builders.
            </p>
          </div>
          <div className="hover-lift rounded-[20px] border border-border-subtle bg-surface p-6 md:mt-5">
            <Brain className="h-5 w-5 text-forest" aria-hidden="true" />
            <h2 className="text-display-card mt-3 font-display font-semibold text-ink">
              Mind Nutrients
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              Invite-only reflective circle focused on clarity, mental models, and leadership habits.
            </p>
          </div>
          <div className="hover-lift rounded-[20px] border border-border-subtle bg-surface p-6 md:mt-10">
            <Megaphone className="h-5 w-5 text-terracotta" aria-hidden="true" />
            <h2 className="text-display-card mt-3 font-display font-semibold text-ink">
              Announcements
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              City chapter meetups, Fluency Chapters slots, and national milestone updates.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
