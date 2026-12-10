import React from "react";
import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "NCC Charter & Governance",
  description: "National Core Committee governance, tenure benefits, and accountability disclosure.",
};

export default function GovernancePage() {
  return (
    <>
      <PageHeader
        eyebrow="Governance & Accountability"
        title="National Core Committee Charter."
        description="Relocated from the public NGO landing page so partners and members have clear context on executive tenure, accountability, and alumni stewardship."
      />
      <section className="mx-auto max-w-[var(--max-width)] px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-border-subtle bg-surface p-6 sm:p-8">
          <div className="flex items-center gap-2 text-forest">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold text-ink">
              Executive Tenure &amp; Stewardship
            </h2>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-secondary">
            InteractUp operates as a registered national-level youth NGO that is 100% free for
            students. National Core Committee (NCC) members serve structured tenures supported by
            an Official Executive Offer Letter, Certificate of Tenure Completion, Letter of
            Recommendation (LOR), Executive Alumni Guild access, and Community Fund oversight.
          </p>
          <div className="mt-6 rounded-lg border border-border-subtle bg-stone/60 p-5">
            <h3 className="font-display text-lg font-bold text-ink">
              Board Share &amp; 20-Year Profit Endowment Disclosure
            </h3>
            <p className="mt-2 text-sm text-ink-secondary">
              Internal executive stewardship terms (referenced on the legacy site as Board Share
              &amp; 20-Year Profit Endowment) apply strictly to eligible National Core Committee
              charter agreements and are separated from public NGO program pages to maintain
              clarity for institutional and corporate partners.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
