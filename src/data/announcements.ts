/**
 * Community announcements shown on /launchpad.
 *
 * Non-engineers can add or edit entries here. `date` is an ISO month
 * ("2026-05") or an ISO day ("2026-05-14"). The page sorts by date, and items
 * older than 60 days (or past their optional `expires` date) move into the
 * collapsed "Earlier updates" list.
 *
 * Keep calls to action out of old posts: a stale "book a slot" button is worse
 * than no button.
 */

export type AnnouncementCategory =
  | "Active slots"
  | "Community update"
  | "Global achievement";

export interface Announcement {
  id: string;
  /** ISO month or day. Used for sorting and the 60-day cutoff. */
  date: string;
  title: string;
  body: string;
  category: AnnouncementCategory;
  /** Optional link. Omit it for historical posts. */
  cta?: { label: string; href: string };
  /** Pinned items stay at the top of the latest list. */
  pinned?: boolean;
  /** Optional ISO date after which the post is historical. */
  expires?: string;
}

/**
 * Seeded from the three May 2026 posts published on interactup.in.
 * Slot counts and "book slot" actions were removed because they are no
 * longer current; the remaining wording is the live site's own. The first
 * post is filed as a community update (not "Active slots") for the same
 * reason: it must not imply that seats are open today.
 */
export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "fluency-chapters-mon-wed-batches",
    date: "2026-05",
    title: "Mrs. Shukla's Fluency Chapters: Mon/Wed Batches",
    body: "Mrs. Shweta Shukla runs intensive impromptu speaking and operations coaching batches, strictly capped at four people per batch to maximise diagnostics.",
    category: "Community update",
  },
  {
    id: "connect-circle-bangalore-meetup",
    date: "2026-05",
    title: "Connect Circle: City Chapter Bangalore Meetup",
    body: "An offline Bangalore Chapter mixer for students and professionals across all streams. Exchange zero-ego referrals, share CV diagnostics, and build real human support chapters.",
    category: "Community update",
  },
  {
    id: "five-thousand-confident-builders",
    date: "2026-05",
    title: "InteractUp Crosses 5,000 Confident Builders",
    body: "We are thrilled to celebrate reaching 5,000 active members in our virtual community. Together, we have solved over 400 business casing outlines and helped 300+ students conquer stage anxiety.",
    category: "Global achievement",
  },
];
