import React from "react";
import { Skeleton, SkeletonPageHeader, SkeletonText } from "@/components/Skeleton";

/** Mirrors /initiatives: header, track filter pills, then the 13-card grid. */
export default function Loading() {
  return (
    <div aria-busy="true">
      <span className="sr-only">Loading…</span>

      <SkeletonPageHeader />

      <section className="mx-auto max-w-[var(--max-width)] space-y-12 px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        {/* Track filter pills */}
        <div className="flex flex-wrap gap-2.5">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className={`h-9 ${index === 0 ? "w-24" : "w-32"} rounded-full`} />
          ))}
        </div>

        {/* 13 initiative cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 13 }).map((_, index) => (
            <div
              key={index}
              className="rounded-[20px] border border-border-subtle bg-surface p-5"
            >
              <div className="flex items-center justify-between">
                <Skeleton className="h-6 w-24 rounded-full" />
                <Skeleton className="h-5 w-5 rounded-full" />
              </div>
              <Skeleton className="mt-4 h-6 w-4/5" />
              <SkeletonText lines={3} className="mt-3" />
              <Skeleton className="mt-5 h-9 w-32" />
            </div>
          ))}
        </div>

        {/* How to join strip */}
        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="mt-2 h-7 w-2/3" />
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="rounded-[16px] border border-border-subtle bg-stone/40 p-5"
              >
                <Skeleton className="h-7 w-7 rounded-full" />
                <Skeleton className="mt-3 h-5 w-3/4" />
                <Skeleton className="mt-4 h-4 w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
