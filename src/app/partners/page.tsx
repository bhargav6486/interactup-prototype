import React from "react";
import type { Metadata } from "next";
import { Briefcase } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PartnerScopeEstimator } from "@/components/PartnerScopeEstimator";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "Commission Mystery Audits, Fixed Asset Audits, Stock Audits, Market Research, and Campus Activations.",
};

const LIVE_PROJECTS = [
  "Mystery Audit",
  "Fixed Asset Audit",
  "Stock Audit",
  "Pan-India Market & Youth Research",
  "Campus Activation & Youth Awareness",
  "Corporate Collaborations & Competitions",
];

export default function PartnersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Companies & Brands"
        title="Pan-India youth execution, audits, and ground intelligence."
        description="Partner with InteractUp's 6,000+ member network across 45+ campus chapters to execute real-world audits, research, and campus activations."
      />
      <section className="mx-auto max-w-[var(--max-width)] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LIVE_PROJECTS.map((project) => (
            <div key={project} className="rounded-xl border border-border-subtle bg-surface p-6">
              <Briefcase className="h-5 w-5 text-terracotta" aria-hidden="true" />
              <h2 className="mt-3 font-display text-xl font-bold text-ink">{project}</h2>
              <p className="mt-2 text-xs text-ink-muted">
                Executed via vetted campus &amp; city teams across India.
              </p>
            </div>
          ))}
        </div>

        <PartnerScopeEstimator />
      </section>
    </>
  );
}
