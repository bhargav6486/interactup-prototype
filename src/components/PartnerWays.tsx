"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Award, Building, ClipboardCheck } from "lucide-react";
import { PARTNER_WAYS, type PartnerWayAction } from "@/data/partners";
import { useCollaborate } from "./SiteShell";

const WAY_ICONS: Record<PartnerWayAction, React.ComponentType<{ className?: string }>> = {
  audits: ClipboardCheck,
  competition: Award,
  campus: Building,
};

export function PartnerWays() {
  const { openCollaborate } = useCollaborate();

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {PARTNER_WAYS.map((way) => {
        const Icon = WAY_ICONS[way.action];
        return (
          <article key={way.id} className="glass flex flex-col rounded-[20px] p-6">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta/10 text-terracotta"
            >
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="text-display-card mt-4 font-display font-semibold text-ink">{way.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{way.description}</p>
            <div className="mt-auto pt-5">
              {way.action === "campus" ? (
                <Link
                  href="/campuses"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-terracotta hover:text-terracotta-hover"
                >
                  {way.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    openCollaborate("partner", {
                      sourcePage: `partners-ways-${way.id}`,
                      lookingFor:
                        way.action === "competition"
                          ? "Branded competition & youth awareness"
                          : undefined,
                    })
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-left text-sm font-semibold text-terracotta hover:text-terracotta-hover"
                >
                  {way.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
