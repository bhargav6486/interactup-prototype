import React from "react";
import { Skeleton, SkeletonPageHeader, SkeletonText } from "@/components/Skeleton";

const TOOL_CARDS = ["Impromptu", "Circle matcher", "Streak", "LinkedIn studio"];

/** Mirrors /practice: header, then the four tool cards. */
export default function Loading() {
  return (
    <div aria-busy="true">
      <span className="sr-only">Loading…</span>

      <SkeletonPageHeader />

      <section className="mx-auto max-w-[var(--max-width)] space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {TOOL_CARDS.map((label) => (
            <div
              key={label}
              className="rounded-[20px] border border-border-subtle bg-surface p-6"
            >
              <div className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-full" />
                <Skeleton className="h-5 w-40" />
              </div>
              <SkeletonText lines={2} className="mt-4" />
              <Skeleton className="mt-6 h-24 w-full" />
              <Skeleton className="mt-5 h-11 w-44" />
            </div>
          ))}
        </div>

        {/* Live strip */}
        <div className="rounded-[20px] border border-border-subtle bg-stone/40 p-6">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="mt-2 h-6 w-1/2" />
          <SkeletonText lines={2} className="mt-3 max-w-2xl" />
        </div>
      </section>
    </div>
  );
}
