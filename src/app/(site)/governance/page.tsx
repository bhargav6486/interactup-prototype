import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import {
  GOVERNANCE_ACCOUNTABILITY,
  VISIBLE_GOVERNANCE_BENEFITS,
} from "@/data/governance";

export const metadata: Metadata = {
  title: "National Core Committee Charter & Governance",
  description:
    "National Core Committee privileges, tenure benefits, and the accountability framework that applies to InteractUp executive members.",
  alternates: { canonical: "/governance" },
  openGraph: {
    title: "National Core Committee Charter & Governance | InteractUp",
    description:
      "Executive tenure benefits and the accountability framework for the InteractUp National Core Committee.",
    url: "/governance",
    type: "article",
    locale: "en_IN",
  },
};

const SECTIONS = [
  { id: "benefits", label: "01 · Member benefits" },
  { id: "accountability", label: "02 · Accountability" },
];

export default function GovernancePage() {
  return (
    <>
      <PageHeader
        eyebrow="Governance & Accountability"
        title="National Core Committee Charter."
        description="Tenure benefits and the accountability framework that applies to every National Core Committee member volunteering for the NGO."
      />

      <section className="mx-auto max-w-[var(--max-width)] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <nav
              aria-label="Governance contents"
              className="sticky top-24 rounded-[20px] border border-border-subtle bg-surface p-5"
            >
              <p className="text-xs font-semibold tracking-[0.04em] text-ink-muted">
                On this page
              </p>
              <ul className="mt-3 space-y-2">
                {SECTIONS.map((item, index) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`flex min-h-[40px] items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                        index === 0
                          ? "bg-stone text-ink"
                          : "text-ink-secondary hover:bg-ivory hover:text-ink"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          index === 0 ? "bg-terracotta" : "bg-forest"
                        }`}
                        aria-hidden="true"
                      />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <Link
                href="/launchpad#committee"
                className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 px-1 text-xs font-semibold text-terracotta hover:text-terracotta-hover"
              >
                Committee rosters
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </nav>
          </aside>

          <div className="space-y-8 lg:col-span-8">
            <div id="benefits" className="scroll-mt-28">
              <div className="flex items-center gap-2 text-forest">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold text-ink">
                  Benefits of National Core Committee Member
                </h2>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-secondary">
                If you are a member of the National Core Committee and are volunteering for the NGO,
                you receive the following benefits.
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {VISIBLE_GOVERNANCE_BENEFITS.map((benefit) => (
                  <li
                    key={benefit.id}
                    className="glass flex flex-col rounded-[20px] p-5"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-forest/10 text-forest"
                    >
                      <benefit.icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-display-card mt-3 font-display font-semibold text-ink">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-terracotta">{benefit.meta}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {benefit.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div
              id="accountability"
              className="scroll-mt-28 rounded-[20px] border border-border-subtle bg-stone/60 p-6 sm:p-8"
            >
              <h2 className="font-display text-2xl font-semibold text-ink">
                {GOVERNANCE_ACCOUNTABILITY.title}
              </h2>
              <ul className="mt-4 space-y-3">
                {GOVERNANCE_ACCOUNTABILITY.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-ink-muted">
                Questions about a specific tenure or a demerit? Reach the grievance officer listed in
                the footer.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/launchpad#committee"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-on-dark transition-colors hover:bg-stage"
              >
                Back to the National Core Committee
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/partners#brief"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-border-subtle bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-stone"
              >
                Partner with InteractUp
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
