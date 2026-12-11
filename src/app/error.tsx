"use client";

import React from "react";
import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto max-w-[var(--max-width)] px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-[20px] border border-border-subtle bg-surface p-8">
        <p className="text-xs font-semibold tracking-[0.04em] text-terracotta">
          Unexpected Error
        </p>
        <h1 className="text-display-section mt-2 font-display text-ink">
          Something went off-script.
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary">
          We hit an unexpected issue rendering this view. Try reloading the section or return to
          the home page.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-[44px] items-center rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-surface hover:bg-terracotta-hover"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-full border border-border-subtle bg-ivory px-5 py-2.5 text-sm font-semibold text-ink hover:bg-stone"
          >
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
