import {
  ANNOUNCEMENT_CATEGORY_OPTIONS,
  CTA_TYPE_OPTIONS,
  EVENT_STATUS_OPTIONS,
  EVENT_THEME_OPTIONS,
  INITIATIVE_TRACK_OPTIONS,
  asAdminRecord,
  asBoolean,
  asString,
  asStringArray,
  type AdminRecord,
  type CollectionName,
} from "@/lib/admin/types";

export type AdminFieldType = "text" | "textarea" | "select" | "checkbox" | "tags";

export interface AdminFieldOption {
  value: string;
  label: string;
}

export interface AdminField {
  /** Dot path, e.g. `cta.label`. */
  path: string;
  label: string;
  type: AdminFieldType;
  required?: boolean;
  placeholder?: string;
  help?: string;
  options?: readonly AdminFieldOption[];
  defaultValue?: string;
}

export interface AdminTableColumn {
  path: string;
  label: string;
}

const trackOptions: AdminFieldOption[] = INITIATIVE_TRACK_OPTIONS.map((track) => ({
  value: track.label,
  label: track.label,
}));
const ctaTypeOptions: AdminFieldOption[] = CTA_TYPE_OPTIONS.map((option) => ({
  value: option.value,
  label: option.label,
}));
const eventStatusOptions: AdminFieldOption[] = EVENT_STATUS_OPTIONS.map((value) => ({
  value,
  label: value,
}));
const eventThemeOptions: AdminFieldOption[] = EVENT_THEME_OPTIONS.map((value) => ({
  value,
  label: value,
}));
const announcementCategoryOptions: AdminFieldOption[] = ANNOUNCEMENT_CATEGORY_OPTIONS.map(
  (value) => ({ value, label: value })
);

export const FIELD_CONFIGS: Record<CollectionName, readonly AdminField[]> = {
  initiatives: [
    {
      path: "name",
      label: "Name",
      type: "text",
      required: true,
      placeholder: "Core Student Community",
    },
    {
      path: "slug",
      label: "Slug",
      type: "text",
      required: true,
      placeholder: "core-student-community",
      help: "Lowercase letters, numbers, and hyphens. Used in /initiatives/<slug>.",
    },
    {
      path: "track",
      label: "Track",
      type: "select",
      required: true,
      options: trackOptions,
      defaultValue: "Voice & Stage",
    },
    { path: "tagline", label: "Tagline", type: "text", required: true },
    { path: "description", label: "Description", type: "textarea", required: true },
    { path: "whoItSuits", label: "Who it suits", type: "textarea", required: true },
    { path: "howToJoin", label: "How to join", type: "textarea", required: true },
    {
      path: "relatedSlugs",
      label: "Related slugs",
      type: "tags",
      help: "Comma-separated initiative slugs.",
    },
    {
      path: "cta.type",
      label: "CTA type",
      type: "select",
      required: true,
      options: ctaTypeOptions,
      defaultValue: "drawer",
    },
    { path: "cta.label", label: "CTA label", type: "text", required: true },
    {
      path: "cta.target",
      label: "CTA target",
      type: "text",
      required: true,
      help: "URL for external, /path for route, or circle prefill for drawer.",
    },
    { path: "featured", label: "Featured on home", type: "checkbox" },
  ],
  chapters: [
    {
      path: "id",
      label: "Chapter ID",
      type: "text",
      required: true,
      placeholder: "iit-delhi",
      help: "Lowercase slug. Cannot be changed after creation without creating a new record.",
    },
    { path: "college", label: "College", type: "text", required: true },
    { path: "city", label: "City", type: "text", required: true },
    { path: "hub", label: "Hub", type: "text", required: true },
  ],
  events: [
    {
      path: "id",
      label: "Event ID",
      type: "text",
      required: true,
      placeholder: "spring-fluency-batch",
    },
    { path: "title", label: "Title", type: "text", required: true },
    {
      path: "status",
      label: "Status",
      type: "select",
      required: true,
      options: eventStatusOptions,
      defaultValue: "Active competition",
    },
    {
      path: "theme",
      label: "Theme",
      type: "select",
      required: true,
      options: eventThemeOptions,
      defaultValue: "Public speaking & soft skills",
    },
    { path: "description", label: "Description", type: "textarea", required: true },
    {
      path: "registrationUrl",
      label: "Registration URL",
      type: "text",
      required: true,
      placeholder: "https://forms.gle/...",
    },
    {
      path: "date",
      label: "Date (optional)",
      type: "text",
      placeholder: "2026-12-20T17:00:00+05:30",
      help: "ISO date or date-time. Leave blank to hide the date.",
    },
  ],
  announcements: [
    {
      path: "id",
      label: "Announcement ID",
      type: "text",
      required: true,
      placeholder: "connect-circle-meetup",
    },
    {
      path: "date",
      label: "Date",
      type: "text",
      required: true,
      placeholder: "2026-05 or 2026-05-14",
      help: "ISO month or day. Older posts move to Earlier updates.",
    },
    { path: "title", label: "Title", type: "text", required: true },
    { path: "body", label: "Body", type: "textarea", required: true },
    {
      path: "category",
      label: "Category",
      type: "select",
      required: true,
      options: announcementCategoryOptions,
      defaultValue: "Community update",
    },
    { path: "cta.label", label: "CTA label (optional)", type: "text" },
    {
      path: "cta.href",
      label: "CTA link (optional)",
      type: "text",
      placeholder: "https://... or /path",
    },
    { path: "pinned", label: "Pinned", type: "checkbox" },
    {
      path: "expires",
      label: "Expires (optional)",
      type: "text",
      placeholder: "2026-08-31",
    },
  ],
  faq: [
    {
      path: "id",
      label: "FAQ ID",
      type: "text",
      required: true,
      placeholder: "practice-free",
    },
    { path: "question", label: "Question", type: "text", required: true },
    { path: "answer", label: "Answer", type: "textarea", required: true },
  ],
};

export const TABLE_COLUMNS: Record<CollectionName, readonly AdminTableColumn[]> = {
  initiatives: [
    { path: "name", label: "Name" },
    { path: "track", label: "Track" },
    { path: "slug", label: "Slug" },
    { path: "featured", label: "Featured" },
  ],
  chapters: [
    { path: "college", label: "College" },
    { path: "city", label: "City" },
    { path: "hub", label: "Hub" },
    { path: "id", label: "ID" },
  ],
  events: [
    { path: "title", label: "Title" },
    { path: "status", label: "Status" },
    { path: "date", label: "Date" },
    { path: "theme", label: "Theme" },
  ],
  announcements: [
    { path: "title", label: "Title" },
    { path: "date", label: "Date" },
    { path: "category", label: "Category" },
    { path: "pinned", label: "Pinned" },
  ],
  faq: [
    { path: "question", label: "Question" },
    { path: "id", label: "ID" },
  ],
};

export function getPathValue(record: AdminRecord, path: string): unknown {
  let current: unknown = record;
  for (const segment of path.split(".")) {
    const source = asAdminRecord(current);
    current = source[segment];
    if (current === undefined) return undefined;
  }
  return current;
}

export function setPathValue(target: AdminRecord, path: string, value: unknown): void {
  const segments = path.split(".");
  let current = target;
  for (let index = 0; index < segments.length - 1; index += 1) {
    const segment = segments[index];
    const next = current[segment];
    if (typeof next !== "object" || next === null || Array.isArray(next)) {
      current[segment] = {};
    }
    current = current[segment] as AdminRecord;
  }
  current[segments[segments.length - 1]] = value;
}

export type FormValues = Record<string, string | boolean>;

export function recordToFormValues(
  collection: CollectionName,
  record: AdminRecord | null
): FormValues {
  const values: FormValues = {};
  for (const field of FIELD_CONFIGS[collection]) {
    const raw = record ? getPathValue(record, field.path) : undefined;
    if (field.type === "checkbox") {
      values[field.path] = asBoolean(raw);
    } else if (field.type === "tags") {
      values[field.path] = asStringArray(raw).join(", ");
    } else if (field.type === "select") {
      const stringValue = asString(raw);
      values[field.path] =
        stringValue || field.defaultValue || field.options?.[0]?.value || "";
    } else {
      values[field.path] = asString(raw);
    }
  }
  return values;
}

export function formValuesToRecord(
  collection: CollectionName,
  values: FormValues
): AdminRecord {
  const record: AdminRecord = {};
  const fields = FIELD_CONFIGS[collection];

  for (const field of fields) {
    const raw = values[field.path];
    if (field.type === "checkbox") {
      setPathValue(record, field.path, raw === true);
      continue;
    }
    if (field.type === "tags") {
      const slugs =
        typeof raw === "string"
          ? raw
              .split(",")
              .map((entry) => entry.trim())
              .filter(Boolean)
          : [];
      setPathValue(record, field.path, slugs);
      continue;
    }
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value && !field.required) continue;
    setPathValue(record, field.path, value);
  }

  const cta = record.cta;
  if (collection === "announcements" && typeof cta === "object" && cta !== null) {
    const ctaRecord = cta as AdminRecord;
    if (!asString(ctaRecord.label) && !asString(ctaRecord.href)) {
      delete record.cta;
    }
  }

  return record;
}

export function formatCellValue(value: unknown): string {
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (value === undefined || value === null || value === "") return "—";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}
