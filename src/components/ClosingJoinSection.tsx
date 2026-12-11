"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useCollaborate } from "./SiteShell";

export function ClosingJoinSection() {
  const { openCollaborate } = useCollaborate();

  return (
    <section
      aria-labelledby="closing-join-heading"
      className="section-clip border-t border-border-subtle/70 py-16 md:py-24"
    >
      <div className="mx-auto max-w-[var(--max-width)] px-4 sm:px-6 lg:px-8">
        <div className="glass text-rise flex flex-col items-start justify-between gap-6 rounded-[20px] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.04em] text-forest">
              100% Free · All Streams · Pan-India
            </p>
            <h2
              id="closing-join-heading"
              className="text-display-section mt-2 font-display text-ink"
            >
              Ready to take your first turn on stage?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              Apply in under a minute to join a speaking circle, launch a chapter at your college,
              or collaborate on live projects.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openCollaborate("member", { sourcePage: "closing-cta" })}
              className="btn-primary-glass press inline-flex min-h-[48px] items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-base font-semibold text-surface transition-colors hover:bg-terracotta-hover"
            >
              Join free
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              href="/practice"
              className="glass press inline-flex min-h-[48px] items-center rounded-full px-5 py-3 text-base font-semibold text-ink transition-colors hover:bg-surface/80"
            >
              Try practice
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
