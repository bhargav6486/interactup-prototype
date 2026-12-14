/**
 * Community events shown on /launchpad.
 *
 * Add an entry to publish a card. `status` and `theme` must be one of the
 * values below so labels and colours stay consistent. `registrationUrl` is
 * any external form or community link. Leave `date` out when the schedule is
 * not fixed yet; the card then omits the date instead of guessing one.
 */

export type CommunityEventStatus =
  | "Active competition"
  | "Live workshop"
  | "Ongoing challenge"
  | "Upcoming session";

export type CommunityEventTheme =
  | "Public speaking & soft skills"
  | "Wellness & making friends"
  | "Peer casing & networking"
  | "Creative arts & theatre";

export interface CommunityEvent {
  id: string;
  title: string;
  status: CommunityEventStatus;
  description: string;
  theme: CommunityEventTheme;
  /** Registration form or community link. */
  registrationUrl: string;
  /** Optional ISO date; shown only when set. */
  date?: string;
}

/** Empty on purpose: the page shows an honest empty state until events are published. */
export const COMMUNITY_EVENTS: CommunityEvent[] = [];

/** Home-page events strip. Kept separate from the /launchpad event model above. */
export interface InteractUpEvent {
  id: string;
  title: string;
  /** ISO 8601 date string, e.g. "2026-12-20T17:00:00+05:30" */
  dateIso: string;
  cityOrOnline: string;
  rsvpHref: string;
}

/**
 * Typed upcoming events list for the home page.
 * Past events are filtered out automatically in UpcomingEventsSection.
 * While empty, UpcomingEventsSection renders an honest empty state.
 */
export const UPCOMING_EVENTS: InteractUpEvent[] = [];
