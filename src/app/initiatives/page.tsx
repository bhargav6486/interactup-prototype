import React from "react";
import type { Metadata } from "next";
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
        eyebrow="13 Initiatives"
        title="Four structured tracks from first voice to national leadership."
        description="Every InteractUp initiative is 100% free and open to students across all academic streams as well as young professionals."
      />
      <section className="mx-auto max-w-[var(--max-width)] px-4 py-14 sm:px-6 lg:px-8">
        <InitiativeExplorer />
      </section>
    </>
  );
}
