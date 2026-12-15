/**
 * Shared admin types and option lists.
 * Safe to import from client components: no secrets, no filesystem access.
 */

export const COLLECTION_NAMES = [
  "initiatives",
  "chapters",
  "events",
  "announcements",
  "faq",
] as const;

export type CollectionName = (typeof COLLECTION_NAMES)[number];

export const COLLECTION_META: Record<
  CollectionName,
  { label: string; singular: string; description: string }
> = {
  initiatives: {
    label: "Initiatives",
    singular: "Initiative",
    description: "The 13 circles shown on /initiatives and their detail pages.",
  },
  chapters: {
    label: "Campus Chapters",
    singular: "Chapter",
    description: "Verified colleges used by the campus chapter search.",
  },
  events: {
    label: "Community Events",
    singular: "Event",
    description: "Events shown in Community Pulse on /launchpad.",
  },
  announcements: {
    label: "Announcements",
    singular: "Announcement",
    description: "Community announcements shown on /launchpad.",
  },
  faq: {
    label: "FAQs",
    singular: "FAQ",
    description: "Questions shown on the home page and in FAQPage JSON-LD.",
  },
};

export function isCollectionName(value: string): value is CollectionName {
  return (COLLECTION_NAMES as readonly string[]).includes(value);
}

export const INITIATIVE_TRACK_OPTIONS = [
  { label: "Voice & Stage", slug: "voice-stage" },
  { label: "Career & Live Audits", slug: "career-audits" },
  { label: "Ventures & Mind", slug: "ventures-mind" },
  { label: "Global & Social", slug: "global-social" },
] as const;

export type InitiativeTrackLabel = (typeof INITIATIVE_TRACK_OPTIONS)[number]["label"];
export type InitiativeTrackSlug = (typeof INITIATIVE_TRACK_OPTIONS)[number]["slug"];

export function isInitiativeTrack(value: string): value is InitiativeTrackLabel {
  return INITIATIVE_TRACK_OPTIONS.some((track) => track.label === value);
}

export function trackSlugFor(label: InitiativeTrackLabel): InitiativeTrackSlug {
  return INITIATIVE_TRACK_OPTIONS.find((track) => track.label === label)!.slug;
}

export const CTA_TYPE_OPTIONS = [
  { value: "drawer", label: "Opens intake drawer" },
  { value: "external", label: "External URL" },
  { value: "route", label: "Internal route" },
] as const;

export type CtaType = (typeof CTA_TYPE_OPTIONS)[number]["value"];

export function isCtaType(value: string): value is CtaType {
  return CTA_TYPE_OPTIONS.some((option) => option.value === value);
}

export const EVENT_STATUS_OPTIONS = [
  "Active competition",
  "Live workshop",
  "Ongoing challenge",
  "Upcoming session",
] as const;

export type EventStatus = (typeof EVENT_STATUS_OPTIONS)[number];

export function isEventStatus(value: string): value is EventStatus {
  return (EVENT_STATUS_OPTIONS as readonly string[]).includes(value);
}

export const EVENT_THEME_OPTIONS = [
  "Public speaking & soft skills",
  "Wellness & making friends",
  "Peer casing & networking",
  "Creative arts & theatre",
] as const;

export type EventTheme = (typeof EVENT_THEME_OPTIONS)[number];

export function isEventTheme(value: string): value is EventTheme {
  return (EVENT_THEME_OPTIONS as readonly string[]).includes(value);
}

export const ANNOUNCEMENT_CATEGORY_OPTIONS = [
  "Active slots",
  "Community update",
  "Global achievement",
] as const;

export type AnnouncementCategory = (typeof ANNOUNCEMENT_CATEGORY_OPTIONS)[number];

export function isAnnouncementCategory(value: string): value is AnnouncementCategory {
  return (ANNOUNCEMENT_CATEGORY_OPTIONS as readonly string[]).includes(value);
}

export type AuditAction = "create" | "update" | "delete" | "import" | "reset";

export interface AuditEntry {
  action: AuditAction;
  at: string;
  by: string;
}

export interface CollectionMeta {
  source: "seed" | "store";
  itemCount: number;
  updatedAt: string | null;
  updatedBy: string | null;
}

/** A stored record after JSON round-tripping. */
export type AdminRecord = Record<string, unknown>;

export interface CollectionSnapshotPayload {
  ok: true;
  collection: CollectionName;
  items: AdminRecord[];
  meta: CollectionMeta;
  audit: Record<string, AuditEntry>;
}

/**
 * The identifier used in admin URLs for a record.
 * Initiatives are keyed by slug (their public URL); everything else by `id`.
 */
export function getRecordKey(collection: CollectionName, item: unknown): string {
  if (typeof item !== "object" || item === null || Array.isArray(item)) return "";
  const record = item as Record<string, unknown>;
  if (collection === "initiatives") {
    return typeof record.slug === "string" ? record.slug : "";
  }
  return typeof record.id === "string" ? record.id : "";
}

export function asAdminRecord(value: unknown): AdminRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as AdminRecord)
    : {};
}

export function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export function asBoolean(value: unknown): boolean {
  return value === true;
}

export function asStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((entry): entry is string => typeof entry === "string")
    : [];
}
