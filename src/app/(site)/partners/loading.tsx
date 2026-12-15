import React from "react";
import { Skeleton, SkeletonPageHeader, SkeletonText } from "@/components/Skeleton";

/** Mirrors /partners: header, the three-step row, then the FAQ list. */
export default function Loading() {
  return (
    <div aria-busy="true">
      <span className="sr-only">Loading…</span>

      <SkeletonPageHeader />

      <section className="mx-auto max-w-[var(--max-width)] space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        {/* Three-step row */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="rounded-[16px] border border-border-subtle bg-surface p-5"
            >
              <Skeleton className="h-7 w-7 rounded-full" />
              <Skeleton className="mt-3 h-5 w-3/4" />
              <SkeletonText lines={2} className="mt-3" />
            </div>
          ))}
        </div>

        {/* Estimator / impact band */}
        <div className="rounded-[20px] border border-border-subtle bg-stone/40 p-6 sm:p-8">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="mt-2 h-7 w-1/2" />
          <Skeleton className="mt-6 h-40 w-full" />
        </div>

        {/* FAQ list */}
        <div className="space-y-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-7 w-2/3" />
          <div className="mt-6 divide-y divide-border-subtle rounded-[16px] border border-border-subtle bg-surface">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="flex items-center justify-between gap-4 px-5 py-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-5 w-5 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
