import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Compass } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { InitiativeExplorer } from "@/components/InitiativeExplorer";

export const metadata: Metadata = {
  title: "Initiatives",
  description: "Explore InteractUp's 13 national initiatives across speaking, careers, ventures, and global exposure.",
};

export default function InitiativesPage() {
  return (
    <>
      <PageHeader
        indexNumber="01"
        eyebrow="13 Initiatives"
        title="Four structured tracks from first voice to national leadership."
        description="Every InteractUp initiative is 100% free and open to students across all academic streams as well as young professionals."
      />
      <section className="clip-reveal mx-auto max-w-[var(--max-width)] space-y-8 px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-border-subtle bg-stone/60 px-5 py-4">
          <p className="text-base text-ink-secondary">
            Not sure where to start? Answer 3 quick questions to match with a circle.
          </p>
          <Link
            href="/practice#circle-matcher"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-stage px-5 py-2 text-sm font-semibold text-ivory hover:bg-ink-secondary"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Find my circle
          </Link>
        </div>

        <InitiativeExplorer />
      </section>
    </>
  );
}
