import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { PROJECT_TRACKS, type ProjectStatus, type ProjectTrack } from "@/data/projects";

function StatusTag({ status }: { status: ProjectStatus }) {
  const past = status === "Past live project";
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-[0.02em] ${
        past
          ? "border-border-subtle bg-stone text-ink-muted"
          : "border-forest/25 bg-forest/10 text-forest"
      }`}
    >
      {status}
    </span>
  );
}

function HubChips({ hubs }: { hubs: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Hubs">
      {hubs.map((hub) => (
        <li
          key={hub}
          className="inline-flex items-center gap-1 rounded-full bg-stone/80 px-2.5 py-1 text-[11px] font-medium text-ink-secondary"
        >
          <MapPin className="h-3 w-3 text-ink-muted" aria-hidden="true" />
          {hub}
        </li>
      ))}
    </ul>
  );
}

function ScopeLink({ track }: { track: ProjectTrack }) {
  return (
    <Link
      href={`/partners?track=${track.slug}#brief`}
      className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-terracotta hover:text-terracotta-hover"
    >
      Scope this track
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

export function ProjectTracksGrid() {
  const featured = PROJECT_TRACKS.find((track) => track.slug === "mystery-audit") ?? PROJECT_TRACKS[0];
  const rest = PROJECT_TRACKS.filter((track) => track.id !== featured.id);

  return (
    <div>
      <h2 className="text-display-section font-display text-ink">Project tracks.</h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
        Six ways brands work with InteractUp cohorts on the ground. Hubs are the same for every
        track because the network is pan-India.
      </p>

      <article className="glass mt-8 rounded-[24px] border-l-4 border-l-terracotta p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-terracotta/10 text-terracotta"
            >
              <featured.icon className="h-5 w-5" />
            </span>
            <h3 className="font-display text-2xl font-semibold text-ink">{featured.name}</h3>
          </div>
          <StatusTag status={featured.status} />
        </div>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-secondary">
          {featured.longSummary ?? featured.summary}
        </p>
        <div className="mt-5">
          <HubChips hubs={featured.hubs} />
        </div>
        <ScopeLink track={featured} />
      </article>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((track) => {
          const Icon = track.icon;
          return (
            <article
              key={track.id}
              className="glass hover-lift flex flex-col rounded-[20px] p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-forest/10 text-forest"
                >
                  <Icon className="h-5 w-5" />
                </span>
                <StatusTag status={track.status} />
              </div>
              <h3 className="text-display-card mt-4 font-display font-semibold text-ink">
                {track.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{track.summary}</p>
              <div className="mt-4">
                <HubChips hubs={track.hubs} />
              </div>
              <div className="mt-auto">
                <ScopeLink track={track} />
              </div>
            </article>
          );
        })}
      </div>

      <p className="mt-6 rounded-[14px] border border-border-subtle bg-surface/70 px-4 py-3 text-xs leading-relaxed text-ink-muted">
        <span className="font-semibold text-ink">Past live project:</span> delivered before.{" "}
        <span className="font-semibold text-ink">Pan-India track:</span> an area we take on.
      </p>
    </div>
  );
}
