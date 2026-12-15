"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Copy, Layers, MapPin } from "lucide-react";
import { BRIEF_HUBS, PROJECT_TRACKS } from "@/data/projects";
import { useCollaborate } from "./SiteShell";

function joinWithAnd(items: string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** Deep links use track slugs: `?track=stock-audit,mystery-audit`. */
function parseTrackParam(value: string): string[] {
  return value
    .split(",")
    .filter((slug) => PROJECT_TRACKS.some((track) => track.slug === slug));
}

/** Deep links use hub names: `?hubs=Mumbai,Pune`. */
function parseHubParam(value: string): string[] {
  return value
    .split(",")
    .map((hub) => hub.trim())
    .filter((hub) => (BRIEF_HUBS as readonly string[]).includes(hub));
}

function BriefBuilder({
  initialTracks,
  initialHubs,
}: {
  initialTracks: string[];
  initialHubs: string[];
}) {
  const { openCollaborate } = useCollaborate();

  const [tracks, setTracks] = useState<string[]>(initialTracks);
  const [hubs, setHubs] = useState<string[]>(initialHubs);
  const [copied, setCopied] = useState(false);

  function toggle(list: string[], value: string): string[] {
    return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
  }

  // Keep the summary in catalogue order so the copied text is stable.
  const selectedTracks = useMemo(
    () => PROJECT_TRACKS.filter((track) => tracks.includes(track.slug)),
    [tracks]
  );
  const selectedHubs = useMemo(
    () => BRIEF_HUBS.filter((hub) => hubs.includes(hub)),
    [hubs]
  );

  const ready = selectedTracks.length > 0 && selectedHubs.length > 0;
  const trackNames = selectedTracks.map((track) => track.name);

  const summary = ready
    ? `Selected: ${joinWithAnd(trackNames)} across ${joinWithAnd([...selectedHubs])}.`
    : selectedTracks.length === 0 && selectedHubs.length === 0
      ? "Select at least one track and one hub to request a partner brief."
      : selectedTracks.length === 0
        ? `Selected hubs: ${joinWithAnd([...selectedHubs])}. Now choose at least one track.`
        : `Selected: ${joinWithAnd(trackNames)}. Now choose at least one hub.`;

  function handleRequest() {
    openCollaborate("partner", {
      sourcePage: "partners-brief",
      selectedTracks: trackNames,
      targetHubs: [...selectedHubs],
      lookingFor: trackNames[0],
    });
  }

  async function handleCopy() {
    const text = [
      "InteractUp partner brief",
      `Tracks: ${trackNames.join(", ")}`,
      `Hubs: ${selectedHubs.join(", ")}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="glass mt-8 rounded-[24px] p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <fieldset>
          <legend className="flex items-center gap-2 text-sm font-semibold text-ink">
            <Layers className="h-4 w-4 text-terracotta" aria-hidden="true" />
            Step 1 · Choose project tracks
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {PROJECT_TRACKS.map((track) => {
              const active = tracks.includes(track.slug);
              return (
                <button
                  key={track.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setCopied(false);
                    setTracks((current) => toggle(current, track.slug));
                  }}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-ink bg-stage text-on-dark"
                      : "border-border-subtle bg-surface text-ink hover:bg-stone"
                  }`}
                >
                  <track.icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {track.name}
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setCopied(false);
                setTracks(PROJECT_TRACKS.map((track) => track.slug));
              }}
              className="min-h-[36px] text-xs font-semibold text-forest underline underline-offset-4 hover:text-ink"
            >
              Select all
            </button>
            <button
              type="button"
              onClick={() => {
                setCopied(false);
                setTracks([]);
              }}
              className="min-h-[36px] text-xs font-semibold text-ink-muted underline underline-offset-4 hover:text-ink"
            >
              Clear
            </button>
          </div>
        </fieldset>

        <fieldset>
          <legend className="flex items-center gap-2 text-sm font-semibold text-ink">
            <MapPin className="h-4 w-4 text-forest" aria-hidden="true" />
            Step 2 · Choose hubs
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {BRIEF_HUBS.map((hub) => {
              const active = hubs.includes(hub);
              return (
                <button
                  key={hub}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setCopied(false);
                    setHubs((current) => toggle(current, hub));
                  }}
                  className={`inline-flex min-h-[44px] items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-forest bg-forest text-on-dark"
                      : "border-border-subtle bg-surface text-ink hover:bg-stone"
                  }`}
                >
                  {hub}
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setCopied(false);
                setHubs([...BRIEF_HUBS]);
              }}
              className="min-h-[36px] text-xs font-semibold text-forest underline underline-offset-4 hover:text-ink"
            >
              Select all
            </button>
            <button
              type="button"
              onClick={() => {
                setCopied(false);
                setHubs([]);
              }}
              className="min-h-[36px] text-xs font-semibold text-ink-muted underline underline-offset-4 hover:text-ink"
            >
              Clear
            </button>
          </div>
        </fieldset>
      </div>

      <p
        aria-live="polite"
        aria-atomic="true"
        className={`mt-6 rounded-[14px] border px-4 py-3 text-sm leading-relaxed ${
          ready
            ? "border-forest/25 bg-forest/5 text-ink"
            : "border-border-subtle bg-surface/70 text-ink-secondary"
        }`}
      >
        {summary}
      </p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={handleRequest}
          disabled={!ready}
          className="btn-primary-glass inline-flex min-h-[48px] items-center justify-center rounded-full bg-terracotta px-6 py-3 text-base font-semibold text-on-dark transition-colors hover:bg-terracotta-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          Request Partner Brief
        </button>
        <button
          type="button"
          onClick={handleCopy}
          disabled={!ready}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-border-subtle bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-stone disabled:cursor-not-allowed disabled:opacity-50"
        >
          {copied ? <Check className="h-4 w-4 text-forest" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          {copied ? "Brief copied" : "Copy brief"}
        </button>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-ink-muted">
        This is an enquiry, not a booking. The team will reply with the next step.
      </p>
    </div>
  );
}

function BriefBuilderFromParams() {
  const searchParams = useSearchParams();
  const trackParam = searchParams.get("track") ?? "";
  const hubParam = searchParams.get("hubs") ?? "";
  // Remount when a deep link changes so the preselection follows the URL.
  const key = `${trackParam}::${hubParam}`;
  return (
    <BriefBuilder
      key={key}
      initialTracks={parseTrackParam(trackParam)}
      initialHubs={parseHubParam(hubParam)}
    />
  );
}

/** Wrapped in Suspense because it reads the deep-link query string. */
export function PartnerBriefBuilder() {
  return (
    <Suspense fallback={<div className="glass mt-8 min-h-[440px] rounded-[24px]" />}>
      <BriefBuilderFromParams />
    </Suspense>
  );
}
