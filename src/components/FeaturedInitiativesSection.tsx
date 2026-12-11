import React from "react";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { INITIATIVES_DIRECTORY } from "@/data/initiatives";
import { SectionIndex } from "./SectionIndex";

export function FeaturedInitiativesSection() {
  const featured = INITIATIVES_DIRECTORY.filter((item) => item.featured).slice(0, 6);

  return (
    <section
      aria-labelledby="featured-initiatives-heading"
      className="section-clip mx-auto max-w-[var(--max-width)] px-4 py-16 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <SectionIndex number="04" label="Featured Initiatives" />
          <div className="heading-mask-wrap mt-3">
            <h2
              id="featured-initiatives-heading"
              className="heading-mask text-display-section font-display text-ink"
            >
              6 ways to start, 13 initiatives total.
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/practice#circle-matcher"
            className="glass press inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-forest transition-colors hover:bg-surface/80"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Find my circle
          </Link>
          <Link
            href="/initiatives"
            className="glass press inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-surface/80"
          >
            View all 13
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((item) => (
          <div key={item.slug} className="card-rise">
            <Link
              href={`/initiatives/${item.slug}`}
              className="glass hover-lift group flex h-full flex-col justify-between rounded-[20px] p-6 transition-colors hover:border-ink/40"
            >
              <div>
                <span className="text-xs font-semibold tracking-[0.04em] text-terracotta">
                  {item.track}
                </span>
                <h3 className="text-display-card mt-2 font-display font-semibold text-ink">
                  {item.name}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-forest group-hover:text-ink">
                Explore initiative
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
