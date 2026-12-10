"use client";

import React, { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { CITY_HUBS } from "@/data/site";
import { useCollaborate } from "./SiteShell";

const PROJECT_TRACKS = [
  "Mystery Audit",
  "Fixed Asset Audit",
  "Stock Audit",
  "Pan-India Market & Youth Research",
  "Campus Activation & Youth Awareness",
  "Corporate Collaborations & Competitions",
];

export function PartnerScopeEstimator() {
  const [selectedProject, setSelectedProject] = useState(PROJECT_TRACKS[0]);
  const [selectedHubs, setSelectedHubs] = useState<string[]>(["Delhi NCR", "Mumbai"]);
  const { openCollaborate } = useCollaborate();

  function toggleHub(hub: string) {
    setSelectedHubs((prev) =>
      prev.includes(hub) ? prev.filter((h) => h !== hub) : [...prev, hub]
    );
  }

  return (
    <div className="mt-10 rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm sm:p-8">
      <p className="text-sm font-medium text-terracotta">Interactive brief builder</p>
      <h2 className="mt-1 font-display text-2xl font-bold text-ink">
        Scope a pan-India live project
      </h2>
      <p className="mt-2 text-sm text-ink-secondary">
        Pick a project vertical and target hubs to start a partnership conversation.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold text-ink-secondary">1. Select Live Project Vertical</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {PROJECT_TRACKS.map((track) => {
              const active = selectedProject === track;
              return (
                <button
                  key={track}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedProject(track)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-stage bg-stage text-ivory"
                      : "border-border-subtle bg-ivory text-ink hover:bg-stone"
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="text-xs font-semibold text-ink-secondary">2. Select Execution Hubs</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {CITY_HUBS.map((hub) => {
              const active = selectedHubs.includes(hub);
              return (
                <button
                  key={hub}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleHub(hub)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-forest bg-forest text-surface"
                      : "border-border-subtle bg-ivory text-ink hover:bg-stone"
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {hub}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-border-subtle bg-ivory p-4 sm:flex-row sm:items-center">
        <p className="text-sm text-ink-secondary">
          Selected: <strong className="text-ink">{selectedProject}</strong> across{" "}
          <strong className="text-ink">
            {selectedHubs.length > 0 ? selectedHubs.join(", ") : "Pan-India"}
          </strong>
        </p>
        <button
          type="button"
          onClick={() => openCollaborate("partner")}
          className="inline-flex shrink-0 items-center gap-2 rounded-md bg-terracotta px-4 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-terracotta-hover"
        >
          Request Partner Brief
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
