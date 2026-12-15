import React from "react";
import { io } from "next/cache";
import { CalendarDays, ChevronDown, ExternalLink } from "lucide-react";
import type { Announcement } from "@/data/announcements";
import type { CommunityEvent } from "@/data/events";
import { CONTACT, buildWhatsAppPrefillUrl } from "@/data/contact";
import { getAnnouncements, getCommunityEvents } from "@/lib/content";

const DAY_MS = 24 * 60 * 60 * 1000;
const EARLIER_AFTER_DAYS = 60;

function parseDate(value: string): number {
  // "2026-05" is an ISO month; anchor it to the first day in IST.
  const iso = value.length === 7 ? `${value}-01T00:00:00+05:30` : value;
  return new Date(iso).getTime();
}

function formatDate(value: string): string {
  const ms = parseDate(value);
  if (Number.isNaN(ms)) return value;
  const dayKnown = value.length > 7;
  return new Intl.DateTimeFormat("en-IN", {
    day: dayKnown ? "numeric" : undefined,
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(ms));
}

function isEarlier(announcement: Announcement, nowMs: number): boolean {
  const published = parseDate(announcement.date);
  const expired = announcement.expires ? parseDate(announcement.expires) : Number.NaN;
  return (
    (Number.isFinite(expired) && expired < nowMs) ||
    (Number.isFinite(published) && published < nowMs - EARLIER_AFTER_DAYS * DAY_MS)
  );
}

const EVENT_STATUS_STYLES: Record<CommunityEvent["status"], string> = {
  "Active competition": "border-terracotta/30 bg-terracotta/10 text-terracotta",
  "Live workshop": "border-forest/25 bg-forest/10 text-forest",
  "Ongoing challenge": "border-ink/20 bg-stone text-ink",
  "Upcoming session": "border-border-subtle bg-surface text-ink-secondary",
};

function AnnouncementCard({ item }: { item: Announcement }) {
  return (
    <article className="glass flex flex-col rounded-[20px] p-6">
      <p className="text-xs font-semibold tracking-[0.04em] text-terracotta">{item.category}</p>
      <h4 className="text-display-card mt-2 font-display font-semibold text-ink">{item.title}</h4>
      <p className="mt-1 text-xs font-medium tabular-nums text-ink-muted">
        <time dateTime={item.date}>{formatDate(item.date)}</time>
      </p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">{item.body}</p>
      {item.cta && (
        <a
          href={item.cta.href}
          target={item.cta.href.startsWith("http") ? "_blank" : undefined}
          rel={item.cta.href.startsWith("http") ? "noopener noreferrer" : undefined}
          className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 self-start text-sm font-semibold text-terracotta hover:text-terracotta-hover"
        >
          {item.cta.label}
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </article>
  );
}

function EventsList({ events }: { events: CommunityEvent[] }) {
  if (events.length === 0) {
    return (
      <div className="rounded-[20px] border border-dashed border-border-subtle bg-surface/60 p-6">
        <p className="text-sm leading-relaxed text-ink-secondary">
          No events are published right now. New sessions are announced in the community.
        </p>
        <a
          href={CONTACT.whatsappCommunityUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-on-dark transition-colors hover:bg-stage"
        >
          Join the WhatsApp community
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {events.map((event) => (
        <li key={event.id}>
          <article className="glass flex h-full flex-col rounded-[20px] p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                  EVENT_STATUS_STYLES[event.status]
                }`}
              >
                {event.status}
              </span>
              <span className="text-xs font-medium text-ink-muted">{event.theme}</span>
            </div>
            <h4 className="text-display-card mt-3 font-display font-semibold text-ink">
              {event.title}
            </h4>
            {event.date && (
              <p className="mt-1 flex items-center gap-1.5 text-xs font-medium tabular-nums text-ink-muted">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                <time dateTime={event.date}>{formatDate(event.date)}</time>
              </p>
            )}
            <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
              {event.description}
            </p>
            <a
              href={event.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 self-start text-sm font-semibold text-terracotta hover:text-terracotta-hover"
            >
              Register
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </article>
        </li>
      ))}
    </ul>
  );
}

export async function CommunityPulse() {
  // "Now" must be request time, not build time, so the 60-day cutoff stays true.
  // `io()` keeps this read out of the static shell (see next/cache io docs).
  await io();
  const [announcements, events] = await Promise.all([getAnnouncements(), getCommunityEvents()]);
  // eslint-disable-next-line react-hooks/purity -- request-time read, documented pattern for io()
  const nowMs = Date.now();
  const sorted = [...announcements].sort((a, b) => parseDate(b.date) - parseDate(a.date));
  const latest = sorted.filter((item) => !isEarlier(item, nowMs));
  const earlier = sorted.filter((item) => isEarlier(item, nowMs));
  const latestOrdered = [
    ...latest.filter((item) => item.pinned),
    ...latest.filter((item) => !item.pinned),
  ];

  const whatsappLink = buildWhatsAppPrefillUrl(
    "Hello InteractUp, I would like to get community updates."
  );

  return (
    <div className="space-y-12">
      <div>
        <h3 className="text-display-card font-display font-semibold text-ink">Events</h3>
        <div className="mt-4">
          <EventsList events={events} />
        </div>
      </div>

      <div>
        <h3 className="text-display-card font-display font-semibold text-ink">Announcements</h3>

        {announcements.length === 0 ? (
          <div className="mt-4 rounded-[20px] border border-dashed border-border-subtle bg-surface/60 p-6">
            <p className="text-sm leading-relaxed text-ink-secondary">
              No announcements yet. Community updates are shared in the WhatsApp group.
            </p>
            <a
              href={CONTACT.whatsappCommunityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-on-dark transition-colors hover:bg-stage"
            >
              Join the WhatsApp community
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        ) : latestOrdered.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {latestOrdered.map((item) => (
              <AnnouncementCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-[20px] border border-dashed border-border-subtle bg-surface/60 p-6">
            <p className="text-sm leading-relaxed text-ink-secondary">
              No new updates right now. Older posts stay under earlier updates, and new ones are
              shared on{" "}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-terracotta underline underline-offset-4"
              >
                WhatsApp
              </a>
              .
            </p>
          </div>
        )}

        {earlier.length > 0 && (
          <details className="group mt-5 rounded-[20px] border border-border-subtle bg-stone/40 px-5 py-4">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
              <span>Earlier updates ({earlier.length})</span>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <ul className="mt-4 space-y-4">
              {earlier.map((item) => (
                <li
                  key={item.id}
                  className="border-t border-border-subtle pt-4 first:border-t-0 first:pt-0"
                >
                  <p className="text-xs font-semibold tracking-[0.04em] text-ink-muted">
                    {item.category} · <time dateTime={item.date}>{formatDate(item.date)}</time>
                  </p>
                  <h4 className="mt-1 font-display text-lg font-semibold text-ink">{item.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{item.body}</p>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </div>
  );
}
