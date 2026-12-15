import React from "react";

/**
 * Loading placeholders.
 *
 * These paint a grey approximation of the real layout at the real heights so a
 * slow route does not shift when content lands. The shimmer is CSS only (see
 * `.skeleton` in globals.css) — no timers, no client components.
 *
 * Every piece is `aria-hidden` on purpose: a screen reader hears the single
 * "Loading…" line that each `loading.tsx` renders, not twenty decorative boxes.
 */

export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`skeleton ${className}`} />;
}

export function SkeletonText({
  lines = 3,
  className = "",
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`space-y-2.5 ${className}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton key={index} className={`h-3.5 ${index === lines - 1 ? "w-2/3" : "w-full"}`} />
      ))}
    </div>
  );
}

/** Mirrors <PageHeader /> so the band and its padding do not jump. */
export function SkeletonPageHeader() {
  return (
    <section className="border-b border-border-subtle bg-stone/50 pb-16 pt-28 md:pb-20 md:pt-32">
      <div className="mx-auto max-w-[var(--max-width)] px-4 sm:px-6 lg:px-8">
        <Skeleton className="h-10 w-full max-w-3xl sm:h-12" />
        <Skeleton className="mt-4 h-4 w-full max-w-2xl" />
        <Skeleton className="mt-2.5 h-4 w-3/5 max-w-xl" />
      </div>
    </section>
  );
}

/** Card-shaped placeholder for the grids on /, /initiatives and /launchpad. */
export function SkeletonCard({
  className = "",
  media = true,
}: {
  className?: string;
  media?: boolean;
}) {
  return (
    <div className={`rounded-[20px] border border-border-subtle bg-surface p-5 ${className}`}>
      {media && <Skeleton className="h-40 w-full" />}
      <Skeleton className={`h-5 w-3/4 ${media ? "mt-4" : ""}`} />
      <SkeletonText lines={2} className="mt-3" />
    </div>
  );
}
