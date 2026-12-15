import React from "react";
import { Skeleton } from "@/components/Skeleton";

/**
 * Console chrome placeholder: header, collection tabs, table header and rows.
 * Shared by admin/loading.tsx and the Suspense fallback in admin/page.tsx so the
 * first paint and the streamed-in shell look identical.
 */
export function AdminConsoleSkeleton() {
  return (
    <div aria-busy="true" className="min-h-screen bg-ivory text-ink">
      <span className="sr-only">Loading…</span>

      <header className="border-b border-border-subtle bg-surface">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Skeleton className="h-8 w-28" />
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
          <div className="flex items-center gap-3">
            <Skeleton className="hidden h-8 w-40 rounded-full sm:block" />
            <Skeleton className="h-9 w-9 rounded-full" />
            <Skeleton className="h-10 w-28 rounded-full" />
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[230px_minmax(0,1fr)]">
        <aside>
          <Skeleton className="h-3 w-16" />
          <div className="mt-3 space-y-2">
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} className="h-10 w-full" />
            ))}
          </div>
        </aside>

        <section>
          <Skeleton className="h-7 w-48" />
          <Skeleton className="mt-2 h-4 w-72" />
          <div className="mt-5 flex flex-wrap gap-2">
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-10 w-28" />
            <Skeleton className="h-10 w-32" />
          </div>

          {/* Wide cells collapse below sm: the real table scrolls sideways on a
              phone, but a skeleton that is cut off just looks broken. */}
          <div className="mt-5 overflow-hidden rounded-[16px] border border-border-subtle bg-surface">
            <div className="flex items-center gap-4 bg-stone/60 px-4 py-3">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="hidden h-3 w-40 sm:block" />
              <Skeleton className="ml-auto h-3 w-20" />
            </div>
            <div className="divide-y divide-border-subtle">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="flex items-center gap-4 px-4 py-4">
                  <Skeleton className="h-4 w-32 sm:w-36" />
                  <Skeleton className="hidden h-4 w-1/3 sm:block" />
                  <Skeleton className="ml-auto hidden h-4 w-24 sm:block" />
                  <Skeleton className="ml-auto h-8 w-8 shrink-0 rounded-full sm:ml-0" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
