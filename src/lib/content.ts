import { cacheLife, cacheTag } from "next/cache";
import type { InitiativeDetail } from "@/data/initiatives";
import type { CampusChapter } from "@/data/chapters";
import type { CommunityEvent } from "@/data/events";
import type { Announcement } from "@/data/announcements";
import type { FaqItem } from "@/data/faq";
import { getItems } from "./admin/store";

/**
 * Public content readers.
 *
 * These are cached with the "use cache" directive so the public site keeps its
 * static/PPR behaviour. Admin mutations call revalidateTag("content:<name>")
 * plus targeted revalidatePath calls, so edits appear on the next visit.
 */

export async function getInitiatives(): Promise<InitiativeDetail[]> {
  "use cache";
  cacheLife("max");
  cacheTag("content:initiatives");
  return getItems<InitiativeDetail>("initiatives");
}

export async function getInitiativeBySlug(slug: string): Promise<InitiativeDetail | undefined> {
  "use cache";
  cacheLife("max");
  cacheTag("content:initiatives");
  // Each slug gets its own cache entry, so a newly created slug is a cache miss
  // and resolves from the store on its first request (rather than reading a
  // stale cached list from build time).
  const initiatives = await getItems<InitiativeDetail>("initiatives");
  return initiatives.find((item) => item.slug === slug);
}

export async function getChapters(): Promise<CampusChapter[]> {
  "use cache";
  cacheLife("max");
  cacheTag("content:chapters");
  return getItems<CampusChapter>("chapters");
}

export async function getCommunityEvents(): Promise<CommunityEvent[]> {
  "use cache";
  cacheLife("max");
  cacheTag("content:events");
  return getItems<CommunityEvent>("events");
}

export async function getAnnouncements(): Promise<Announcement[]> {
  "use cache";
  cacheLife("max");
  cacheTag("content:announcements");
  return getItems<Announcement>("announcements");
}

export async function getFaqs(): Promise<FaqItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag("content:faq");
  return getItems<FaqItem>("faq");
}
