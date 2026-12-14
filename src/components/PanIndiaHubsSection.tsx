"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { MapPin, Check } from "lucide-react";
import { HUB_PINS, OVERVIEW_HUB, getHubById, type HubId } from "@/data/hubs";
import { mapTheme } from "@/lib/mapTheme";
import { SectionIndex } from "./SectionIndex";
import { MaskTextReveal } from "./MaskTextReveal";

const HubMap = dynamic(() => import("./HubMap"), {
  ssr: false,
  loading: () => (
    <div
      className="flex h-full w-full items-center justify-center text-xs font-medium"
      style={{ backgroundColor: mapTheme.mapSurface, color: mapTheme.countryLabel }}
    >
      Loading India hub map...
    </div>
  ),
});

export function PanIndiaHubsSection() {
  const [activeHub, setActiveHub] = useState<HubId>("overview");
  const [nearViewport, setNearViewport] = useState(false);
  const mapCardRef = useRef<HTMLDivElement | null>(null);

  const currentHub = getHubById(activeHub);

  // Lazy-load the bundled dot-matrix map component as the section nears the viewport
  useEffect(() => {
    const el = mapCardRef.current;
    if (!el || nearViewport) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "450px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [nearViewport]);

  const liveMessage =
    activeHub === "overview"
      ? "Showing all of India"
      : `Showing ${currentHub.name} on the map`;

  return (
    <div id="presence" className="grid scroll-mt-28 grid-cols-1 items-center gap-10 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <SectionIndex number="05" label="Pan-India Footprint" />
        <MaskTextReveal
          as="h2"
          text="Active across metro & (Tier-2/3) hubs."
          className="text-display-section mt-3 font-display text-ink"
        />
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">
          Select any hub below—or click a pin on the map—to see verified chapters and live
          project capabilities.
        </p>

        {/* City + Tier-2/3 Chips */}
        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="City Hubs">
          {HUB_PINS.map((hub) => {
            const pressed = hub.id === activeHub;
            return (
              <button
                key={hub.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => setActiveHub(hub.id)}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  pressed
                    ? "btn-primary-glass bg-terracotta text-surface"
                    : "glass text-ink hover:bg-surface/80"
                }`}
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {hub.name}
              </button>
            );
          })}

          <button
            type="button"
            aria-pressed={activeHub === "overview"}
            onClick={() => setActiveHub("overview")}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              activeHub === "overview"
                ? "btn-primary-glass bg-terracotta text-surface"
                : "glass text-ink hover:bg-surface/80"
            }`}
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {OVERVIEW_HUB.name}
          </button>
        </div>

        {/* Active Hub Info Card */}
        <div className="glass mt-5 rounded-[20px] p-6">
          <p className="text-xs font-semibold tracking-[0.04em] text-terracotta">
            {currentHub.focus}
          </p>
          <h3 className="text-display-card mt-1.5 font-display font-semibold text-ink">
            {currentHub.name}
          </h3>
          <ul className="mt-3 space-y-2">
            {currentHub.activities.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-ink-secondary">
                <Check className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          {activeHub === "overview" && (
            <p className="mt-4 border-t border-border-subtle pt-3 text-xs text-ink-muted">
              Plus Tier-2 and Tier-3 hubs across India
            </p>
          )}
        </div>
      </div>

      {/* Right Column: Fixed-height Dot-Matrix Map Card (zero CLS) */}
      <div className="lg:col-span-6">
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {liveMessage}
        </p>
        <div className="glass rounded-[20px] p-2">
          <div
            ref={mapCardRef}
            className="relative h-[360px] w-full overflow-hidden rounded-[14px] lg:h-[440px]"
            style={{ backgroundColor: mapTheme.mapSurface }}
          >
            {nearViewport && (
              <HubMap active={activeHub} onActiveChange={setActiveHub} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
