import React from "react";
import { Skeleton, SkeletonPageHeader, SkeletonText } from "@/components/Skeleton";

/** Mirrors /launchpad: header, then the event cards. */
export default function Loading() {
  return (
    <div aria-busy="true">
      <span className="sr-only">Loading…</span>

      <SkeletonPageHeader />

      <section className="mx-auto max-w-[var(--max-width)] space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2.5">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-9 w-28 rounded-full" />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <article
              key={index}
              className="rounded-[20px] border border-border-subtle bg-surface p-5"
            >
              <div className="flex items-center justify-between">
                <Skeleton className="h-6 w-28 rounded-full" />
                <Skeleton className="h-4 w-16" />
              </div>
              <Skeleton className="mt-4 h-6 w-4/5" />
              <SkeletonText lines={3} className="mt-3" />
              <div className="mt-5 flex items-center gap-3">
                <Skeleton className="h-9 w-9 rounded-full" />
                <Skeleton className="h-4 w-24" />
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
