export interface InteractUpEvent {
  id: string;
  title: string;
  /** ISO 8601 date string, e.g. "2026-12-20T17:00:00+05:30" */
  dateIso: string;
  cityOrOnline: string;
  rsvpHref: string;
}

/**
 * Typed upcoming events list.
 * Past events are filtered out automatically in UpcomingEventsSection.
 * While empty, UpcomingEventsSection renders an honest empty state.
 */
export const UPCOMING_EVENTS: InteractUpEvent[] = [];
