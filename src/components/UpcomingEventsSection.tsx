"use client";

import React, { useSyncExternalStore } from "react";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { UPCOMING_EVENTS } from "@/data/events";
import { SectionIndex } from "./SectionIndex";
import { useCollaborate } from "./SiteShell";

const emptySubscribe = () => () => {};

function getClientTodayStart(): number {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function UpcomingEventsSection() {
  const { openCollaborate } = useCollaborate();
  const todayMs = useSyncExternalStore(emptySubscribe, getClientTodayStart, () => 0);

  const upcoming = UPCOMING_EVENTS.filter((event) => {
    const parsed = new Date(event.dateIso);
    if (Number.isNaN(parsed.getTime())) return false;
    return todayMs === 0 ? true : parsed.getTime() >= todayMs;
  }).sort((a, b) => new Date(a.dateIso).getTime() - new Date(b.dateIso).getTime());

  return (
    <section
      aria-labelledby="upcoming-events-heading"
      className="clip-reveal border-y border-border-subtle/70 py-16 md:py-24"
    >
      <div className="mx-auto max-w-[var(--max-width)] px-4 sm:px-6 lg:px-8">
        <SectionIndex number="06" label="Upcoming Events" />
        <h2
          id="upcoming-events-heading"
          className="text-display-section mt-3 font-display text-ink"
        >
          Sessions, meetups &amp; immersion dates.
        </h2>

        {upcoming.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {upcoming.map((event) => {
              const formattedDate = new Intl.DateTimeFormat("en-IN", {
                dateStyle: "medium",
                timeZone: "Asia/Kolkata",
              }).format(new Date(event.dateIso));

              return (
                <article
                  key={event.id}
                  className="glass hover-lift flex flex-col justify-between rounded-[20px] p-6"
                >
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.04em] text-terracotta">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {formattedDate}
                    </p>
                    <h3 className="text-display-card mt-2 font-display font-semibold text-ink">
                      {event.title}
                    </h3>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-ink-secondary">
                      <MapPin className="h-4 w-4 text-forest" aria-hidden="true" />
                      {event.cityOrOnline}
                    </p>
                  </div>

                  <a
                    href={event.rsvpHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-glass press mt-6 inline-flex min-h-[44px] w-fit items-center gap-1.5 rounded-full bg-terracotta px-5 py-2 text-sm font-semibold text-surface hover:bg-terracotta-hover"
                  >
                    RSVP
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="glass mt-8 flex flex-col items-start justify-between gap-4 rounded-[20px] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
              <div>
                <h3 className="font-display text-xl font-semibold text-ink">
                  Next event schedule will appear here
                </h3>
                <p className="mt-1 text-base text-ink-secondary">
                  Weekend Fluency Sessions and Connect Circle meetups are announced to members
                  first. Join free to receive upcoming session dates.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => openCollaborate("member", { sourcePage: "upcoming-events" })}
              className="glass-strong press inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface"
            >
              Get event updates
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
