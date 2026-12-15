import React from "react";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <PageHeader
        indexNumber="404"
        eyebrow="Page Not Found"
        title="This stage is currently empty."
        description="The page you requested could not be found. Return to the main InteractUp ecosystem or jump into Practice Studio."
      />
      <section className="mx-auto max-w-[var(--max-width)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-on-dark hover:bg-terracotta-hover"
          >
            Return Home
          </Link>
          <Link
            href="/practice"
            className="inline-flex min-h-[44px] items-center rounded-full border border-border-subtle bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:bg-stone"
          >
            Open Practice Studio
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
