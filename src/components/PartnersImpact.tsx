import React from "react";
import { IMPACT_ENTRIES } from "@/data/impact";
import { PhotoSlot } from "./PhotoSlot";

/**
 * Renders only when the impact data file has approved entries.
 * An empty file hides the whole section, so no empty shell ships publicly.
 */
export function PartnersImpact() {
  if (IMPACT_ENTRIES.length === 0) return null;

  return (
    <div>
      <h2 className="text-display-section font-display text-ink">
        InteractUp National Impact &amp; Brand Legacy
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
        Pan-India ecosystem across 6,000+ members and 45+ campus chapters.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {IMPACT_ENTRIES.map((entry) => (
          <article key={entry.id} className="glass flex flex-col overflow-hidden rounded-[20px]">
            {entry.photo && (
              <PhotoSlot src={entry.photo} alt={entry.title} aspectClass="aspect-[16/10]" />
            )}
            <div className="flex flex-1 flex-col p-6">
              {entry.tag && (
                <span className="text-xs font-semibold tracking-[0.04em] text-terracotta">
                  {entry.tag}
                </span>
              )}
              <h3 className="text-display-card mt-1.5 font-display font-semibold text-ink">
                {entry.title}
              </h3>
              <p className="mt-1 text-xs font-medium tabular-nums text-ink-muted">
                <time dateTime={entry.date}>
                  {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" }).format(
                    new Date(entry.date)
                  )}
                </time>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{entry.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
