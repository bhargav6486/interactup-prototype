import React from "react";
import { Skeleton, SkeletonPageHeader, SkeletonText } from "@/components/Skeleton";

/** Mirrors /campuses: header, CTA row, then the chapter timeline rows. */
export default function Loading() {
  return (
    <div aria-busy="true">
      <span className="sr-only">Loading…</span>

      <SkeletonPageHeader />

      <section className="mx-auto max-w-[var(--max-width)] space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        {/* Primary campus CTAs */}
        <div className="flex flex-wrap gap-3.5">
          <Skeleton className="h-11 w-48" />
          <Skeleton className="h-11 w-56" />
          <Skeleton className="h-11 w-40" />
        </div>

        {/* Benefits heading */}
        <div className="space-y-3">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-7 w-2/3 max-w-xl" />
        </div>

        {/* Timeline rows: date rail, node, then copy */}
        <div className="space-y-10">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="grid grid-cols-1 gap-5 sm:grid-cols-[120px_1fr]">
              <div className="space-y-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-3.5 w-16" />
              </div>
              <div className="border-l border-border-subtle pl-5">
                <Skeleton className="h-6 w-1/2" />
                <SkeletonText lines={2} className="mt-3" />
              </div>
            </div>
          ))}
        </div>

        {/* Chapter grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="rounded-[16px] border border-border-subtle bg-surface p-4"
            >
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="mt-3 h-3.5 w-full" />
              <Skeleton className="mt-2 h-3.5 w-1/2" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
