import { INITIATIVES_DIRECTORY } from "@/data/initiatives";
import { CAMPUS_CHAPTERS } from "@/data/chapters";
import { COMMUNITY_EVENTS } from "@/data/events";
import { ANNOUNCEMENTS } from "@/data/announcements";
import { HOME_FAQS } from "@/data/faq";
import type { CollectionName } from "./types";
import { validateRecord, type ValidationContext, type ValidationResult } from "./validation";

export interface CollectionDefinition {
  name: CollectionName;
  /** Default records used until an admin override file exists. */
  seed: readonly unknown[];
  validate(input: unknown, context: ValidationContext): ValidationResult<unknown>;
}

export const COLLECTIONS: Record<CollectionName, CollectionDefinition> = {
  initiatives: {
    name: "initiatives",
    seed: INITIATIVES_DIRECTORY,
    validate: (input, context) => validateRecord("initiatives", input, context),
  },
  chapters: {
    name: "chapters",
    seed: CAMPUS_CHAPTERS,
    validate: (input, context) => validateRecord("chapters", input, context),
  },
  events: {
    name: "events",
    seed: COMMUNITY_EVENTS,
    validate: (input, context) => validateRecord("events", input, context),
  },
  announcements: {
    name: "announcements",
    seed: ANNOUNCEMENTS,
    validate: (input, context) => validateRecord("announcements", input, context),
  },
  faq: {
    name: "faq",
    seed: HOME_FAQS,
    validate: (input, context) => validateRecord("faq", input, context),
  },
};
