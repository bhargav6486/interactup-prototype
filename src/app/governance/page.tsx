import React from "react";
import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "NCC Charter & Governance",
  description: "National Core Committee governance, tenure benefits, and accountability disclosure.",
};

const GOVERNANCE_SECTIONS = [
  { id: "tenure", label: "01 · Executive Tenure & Stewardship" },
  { id: "endowment", label: "02 · Board Share & Endowment Disclosure" },
];

export default function GovernancePage() {
  return (
    <>
      <PageHeader
        indexNumber="01"
        eyebrow="Governance & Accountability"
        title="National Core Committee Charter."
        description="Relocated from the public NGO landing page so partners and members have clear context on executive tenure, accountability, and alumni stewardship."
      />
      <section className="mx-auto max-w-[var(--max-width)] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Sticky Contents List */}
          <aside className="lg:col-span-4">
            <nav
              aria-label="Governance Contents"
              className="sticky top-24 rounded-[20px] border border-border-subtle bg-surface p-5"
            >
              <p className="text-xs font-semibold tracking-[0.04em] text-ink-muted">
                On this page
              </p>
              <ul className="mt-3 space-y-2">
                {GOVERNANCE_SECTIONS.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                        idx === 0
                          ? "bg-stone text-ink"
                          : "text-ink-secondary hover:bg-ivory hover:text-ink"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          idx === 0 ? "bg-terracotta" : "bg-forest"
                        }`}
                        aria-hidden="true"
                      />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="space-y-8 lg:col-span-8">
            <div
              id="tenure"
              className="clip-reveal scroll-mt-28 rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8"
            >
              <div className="flex items-center gap-2 text-forest">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold text-ink">
                  Executive Tenure &amp; Stewardship
                </h2>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-secondary">
                InteractUp operates as a registered national-level youth NGO that is 100% free for
                students. National Core Committee (NCC) members serve structured tenures supported by
                an Official Executive Offer Letter, Certificate of Tenure Completion, Letter of
                Recommendation (LOR), Executive Alumni Guild access, and Community Fund oversight.
              </p>
            </div>

            <div
              id="endowment"
              className="clip-reveal scroll-mt-28 rounded-[20px] border border-border-subtle bg-stone/60 p-6 sm:p-8"
            >
              <h3 className="font-display text-lg font-semibold text-ink">
                Board Share &amp; 20-Year Profit Endowment Disclosure
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Internal executive stewardship terms (referenced on the legacy site as Board Share
                &amp; 20-Year Profit Endowment) apply strictly to eligible National Core Committee
                charter agreements and are separated from public NGO program pages to maintain
                clarity for institutional and corporate partners.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
