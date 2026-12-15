import type { InitiativeCta, InitiativeDetail } from "@/data/initiatives";
import type { CampusChapter } from "@/data/chapters";
import type { CommunityEvent } from "@/data/events";
import type { Announcement } from "@/data/announcements";
import type { FaqItem } from "@/data/faq";
import {
  ANNOUNCEMENT_CATEGORY_OPTIONS,
  EVENT_STATUS_OPTIONS,
  EVENT_THEME_OPTIONS,
  INITIATIVE_TRACK_OPTIONS,
  getRecordKey,
  isAnnouncementCategory,
  isCtaType,
  isEventStatus,
  isEventTheme,
  isInitiativeTrack,
  trackSlugFor,
  type AnnouncementCategory,
  type CollectionName,
  type CtaType,
  type EventStatus,
  type EventTheme,
  type InitiativeTrackLabel,
} from "./types";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export interface ValidationContext {
  items: readonly unknown[];
  /** Existing key when updating, so a record does not conflict with itself. */
  currentKey?: string;
  /** Server-assigned id for collections with numeric ids (initiatives). */
  suggestedId?: number;
}

export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: Record<string, string> };

class ErrorCollector {
  readonly errors: Record<string, string> = {};

  add(path: string, message: string) {
    if (!this.errors[path]) this.errors[path] = message;
  }

  get hasErrors() {
    return Object.keys(this.errors).length > 0;
  }
}

function asSource(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

interface StringOptions {
  min?: number;
  max?: number;
  pattern?: RegExp;
  patternMessage?: string;
}

function requiredString(
  errors: ErrorCollector,
  source: Record<string, unknown>,
  key: string,
  label: string,
  options: StringOptions = {}
): string {
  const raw = source[key];
  if (typeof raw !== "string" || raw.trim().length === 0) {
    errors.add(key, `${label} is required.`);
    return "";
  }
  const value = raw.trim();
  const min = options.min ?? 1;
  const max = options.max ?? 1000;
  if (value.length < min) {
    errors.add(key, `${label} must be at least ${min} characters.`);
  } else if (value.length > max) {
    errors.add(key, `${label} must be ${max} characters or fewer.`);
  } else if (options.pattern && !options.pattern.test(value)) {
    errors.add(key, options.patternMessage ?? `${label} has an invalid format.`);
  }
  return value;
}

function optionalString(
  errors: ErrorCollector,
  source: Record<string, unknown>,
  key: string,
  label: string,
  options: StringOptions = {}
): string | undefined {
  const raw = source[key];
  if (raw === undefined || raw === null || (typeof raw === "string" && raw.trim() === "")) {
    return undefined;
  }
  return requiredString(errors, source, key, label, options);
}

function validHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isIsoMonthOrDay(value: string): boolean {
  if (/^\d{4}-\d{2}$/.test(value)) {
    const month = Number(value.slice(5, 7));
    return month >= 1 && month <= 12;
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const parsed = Date.parse(`${value}T00:00:00Z`);
    return Number.isFinite(parsed) && new Date(parsed).toISOString().slice(0, 10) === value;
  }
  return false;
}

function isIsoDateTime(value: string): boolean {
  return (
    /^\d{4}-\d{2}-\d{2}(?:T[\d:.+\-Z]+)?$/.test(value) && Number.isFinite(Date.parse(value))
  );
}

function checkUnique(
  errors: ErrorCollector,
  collection: CollectionName,
  value: unknown,
  context: ValidationContext
) {
  const key = getRecordKey(collection, value);
  if (!key) return;
  const conflict = context.items.some((item) => {
    if (item === value) return false;
    const otherKey = getRecordKey(collection, item);
    return otherKey === key && key !== context.currentKey;
  });
  if (conflict) {
    const keyField = collection === "initiatives" ? "slug" : "id";
    errors.add(keyField, `"${key}" is already used by another record.`);
  }
}

function validateInitiativeCta(
  errors: ErrorCollector,
  source: Record<string, unknown>
): InitiativeCta {
  const raw = source.cta;
  const cta = asSource(raw);
  if (!cta) {
    errors.add("cta", "Call to action is required.");
    return { label: "", type: "drawer", target: "" };
  }

  const label = requiredString(errors, cta, "label", "CTA label", { max: 80 });
  const rawType = typeof cta.type === "string" ? cta.type : "";
  const type: CtaType = isCtaType(rawType) ? rawType : "drawer";
  if (!isCtaType(rawType)) {
    errors.add("cta.type", "CTA type must be drawer, external, or route.");
  }
  const target = requiredString(errors, cta, "target", "CTA target", { max: 300 });

  if (target && type === "external" && !validHttpUrl(target)) {
    errors.add("cta.target", "External CTA target must be an http(s) URL.");
  }
  if (target && type === "route" && !target.startsWith("/")) {
    errors.add("cta.target", "Route CTA target must start with /.");
  }

  return { label, type, target };
}

function validateRelatedSlugs(
  errors: ErrorCollector,
  source: Record<string, unknown>,
  ownSlug: string
): string[] {
  const raw = source.relatedSlugs;
  if (raw === undefined || raw === null) return [];
  if (!Array.isArray(raw)) {
    errors.add("relatedSlugs", "Related slugs must be a list.");
    return [];
  }
  const seen = new Set<string>();
  const slugs: string[] = [];
  for (const entry of raw) {
    if (typeof entry !== "string" || !SLUG_PATTERN.test(entry.trim())) {
      errors.add("relatedSlugs", "Related slugs must be lowercase hyphenated slugs.");
      return [];
    }
    const slug = entry.trim();
    if (slug === ownSlug) {
      errors.add("relatedSlugs", "An initiative cannot relate to itself.");
      return [];
    }
    if (!seen.has(slug)) {
      seen.add(slug);
      slugs.push(slug);
    }
  }
  return slugs;
}

function validateInitiative(
  errors: ErrorCollector,
  source: Record<string, unknown>,
  context: ValidationContext
): InitiativeDetail {
  const rawId = source.id;
  const id =
    context.suggestedId ??
    (typeof rawId === "number" && Number.isInteger(rawId) && rawId > 0 ? rawId : 0);
  if (!id) errors.add("id", "Initiative id could not be assigned.");

  const slug = requiredString(errors, source, "slug", "Slug", {
    min: 2,
    max: 80,
    pattern: SLUG_PATTERN,
    patternMessage: "Slug must be lowercase letters, numbers, and single hyphens.",
  });
  const name = requiredString(errors, source, "name", "Name", { min: 2, max: 120 });
  const rawTrack = typeof source.track === "string" ? source.track : "";
  let track: InitiativeTrackLabel = INITIATIVE_TRACK_OPTIONS[0].label;
  if (isInitiativeTrack(rawTrack)) {
    track = rawTrack;
  } else {
    errors.add("track", "Choose one of the four initiative tracks.");
  }
  const tagline = requiredString(errors, source, "tagline", "Tagline", { min: 3, max: 120 });
  const description = requiredString(errors, source, "description", "Description", {
    min: 10,
    max: 600,
  });
  const whoItSuits = requiredString(errors, source, "whoItSuits", "Who it suits", {
    min: 10,
    max: 400,
  });
  const howToJoin = requiredString(errors, source, "howToJoin", "How to join", {
    min: 10,
    max: 400,
  });
  const featured = source.featured === true;
  const cta = validateInitiativeCta(errors, source);
  const relatedSlugs = validateRelatedSlugs(errors, source, slug);

  const value: InitiativeDetail = {
    id,
    slug,
    name,
    track,
    trackSlug: trackSlugFor(track),
    tagline,
    description,
    cta,
    whoItSuits,
    howToJoin,
    featured,
    relatedSlugs,
  };

  checkUnique(errors, "initiatives", value, context);
  return value;
}

function validateChapter(
  errors: ErrorCollector,
  source: Record<string, unknown>,
  context: ValidationContext
): CampusChapter {
  const id = requiredString(errors, source, "id", "Chapter id", {
    min: 2,
    max: 80,
    pattern: SLUG_PATTERN,
    patternMessage: "Chapter id must be lowercase letters, numbers, and single hyphens.",
  });
  const college = requiredString(errors, source, "college", "College name", { min: 2, max: 160 });
  const city = requiredString(errors, source, "city", "City", { min: 2, max: 80 });
  const hub = requiredString(errors, source, "hub", "Hub", { min: 2, max: 80 });

  const value: CampusChapter = { id, college, city, hub };
  checkUnique(errors, "chapters", value, context);
  return value;
}

function validateEvent(
  errors: ErrorCollector,
  source: Record<string, unknown>,
  context: ValidationContext
): CommunityEvent {
  const id = requiredString(errors, source, "id", "Event id", {
    min: 2,
    max: 80,
    pattern: SLUG_PATTERN,
    patternMessage: "Event id must be lowercase letters, numbers, and single hyphens.",
  });
  const title = requiredString(errors, source, "title", "Title", { min: 3, max: 140 });
  const rawStatus = typeof source.status === "string" ? source.status : "";
  let status: EventStatus = EVENT_STATUS_OPTIONS[0];
  if (isEventStatus(rawStatus)) {
    status = rawStatus;
  } else {
    errors.add("status", "Choose a valid event status.");
  }
  const rawTheme = typeof source.theme === "string" ? source.theme : "";
  let theme: EventTheme = EVENT_THEME_OPTIONS[0];
  if (isEventTheme(rawTheme)) {
    theme = rawTheme;
  } else {
    errors.add("theme", "Choose a valid event theme.");
  }
  const description = requiredString(errors, source, "description", "Description", {
    min: 10,
    max: 600,
  });
  const registrationUrl = requiredString(errors, source, "registrationUrl", "Registration URL", {
    max: 300,
  });
  if (registrationUrl && !validHttpUrl(registrationUrl)) {
    errors.add("registrationUrl", "Registration URL must start with http:// or https://.");
  }
  const date = optionalString(errors, source, "date", "Date", { max: 64 });
  if (date && !isIsoDateTime(date)) {
    errors.add("date", "Date must be an ISO date or date-time, e.g. 2026-12-20 or 2026-12-20T17:00:00+05:30.");
  }

  const value: CommunityEvent = {
    id,
    title,
    status,
    description,
    theme,
    registrationUrl,
    ...(date ? { date } : {}),
  };
  checkUnique(errors, "events", value, context);
  return value;
}

function validateAnnouncementCta(
  errors: ErrorCollector,
  source: Record<string, unknown>
): Announcement["cta"] {
  const raw = source.cta;
  if (raw === undefined || raw === null) return undefined;
  const cta = asSource(raw);
  if (!cta) {
    errors.add("cta", "CTA must be an object with label and href.");
    return undefined;
  }
  const label = requiredString(errors, cta, "label", "CTA label", { max: 80 });
  const href = requiredString(errors, cta, "href", "CTA link", { max: 300 });
  if (href && !href.startsWith("/") && !validHttpUrl(href)) {
    errors.add("cta.href", "CTA link must be an internal path or an http(s) URL.");
  }
  if (!label && !href) return undefined;
  return { label, href };
}

function validateAnnouncement(
  errors: ErrorCollector,
  source: Record<string, unknown>,
  context: ValidationContext
): Announcement {
  const id = requiredString(errors, source, "id", "Announcement id", {
    min: 2,
    max: 80,
    pattern: SLUG_PATTERN,
    patternMessage: "Announcement id must be lowercase letters, numbers, and single hyphens.",
  });
  const date = requiredString(errors, source, "date", "Date", { max: 10 });
  if (date && !isIsoMonthOrDay(date)) {
    errors.add("date", "Date must be an ISO month (2026-05) or day (2026-05-14).");
  }
  const title = requiredString(errors, source, "title", "Title", { min: 3, max: 160 });
  const body = requiredString(errors, source, "body", "Body", { min: 10, max: 1200 });
  const rawCategory = typeof source.category === "string" ? source.category : "";
  let category: AnnouncementCategory = ANNOUNCEMENT_CATEGORY_OPTIONS[1];
  if (isAnnouncementCategory(rawCategory)) {
    category = rawCategory;
  } else {
    errors.add("category", "Choose a valid announcement category.");
  }
  const cta = validateAnnouncementCta(errors, source);
  const pinned = source.pinned === true;
  const expires = optionalString(errors, source, "expires", "Expiry date", { max: 10 });
  if (expires && !isIsoMonthOrDay(expires)) {
    errors.add("expires", "Expiry must be an ISO month (2026-05) or day (2026-05-14).");
  }

  const value: Announcement = {
    id,
    date,
    title,
    body,
    category,
    ...(cta ? { cta } : {}),
    ...(pinned ? { pinned } : {}),
    ...(expires ? { expires } : {}),
  };
  checkUnique(errors, "announcements", value, context);
  return value;
}

function validateFaq(
  errors: ErrorCollector,
  source: Record<string, unknown>,
  context: ValidationContext
): FaqItem {
  const id = requiredString(errors, source, "id", "FAQ id", {
    min: 2,
    max: 80,
    pattern: SLUG_PATTERN,
    patternMessage: "FAQ id must be lowercase letters, numbers, and single hyphens.",
  });
  const question = requiredString(errors, source, "question", "Question", { min: 8, max: 240 });
  const answer = requiredString(errors, source, "answer", "Answer", { min: 10, max: 1200 });
  const value: FaqItem = { id, question, answer };
  checkUnique(errors, "faq", value, context);
  return value;
}

export function validateRecord(
  collection: CollectionName,
  input: unknown,
  context: ValidationContext
): ValidationResult<InitiativeDetail | CampusChapter | CommunityEvent | Announcement | FaqItem> {
  const source = asSource(input);
  if (!source) {
    return { ok: false, errors: { _form: "Record must be a JSON object." } };
  }
  const errors = new ErrorCollector();
  let value: InitiativeDetail | CampusChapter | CommunityEvent | Announcement | FaqItem;

  switch (collection) {
    case "initiatives":
      value = validateInitiative(errors, source, context);
      break;
    case "chapters":
      value = validateChapter(errors, source, context);
      break;
    case "events":
      value = validateEvent(errors, source, context);
      break;
    case "announcements":
      value = validateAnnouncement(errors, source, context);
      break;
    case "faq":
      value = validateFaq(errors, source, context);
      break;
  }

  if (errors.hasErrors) return { ok: false, errors: errors.errors };
  return { ok: true, value };
}
