import { revalidatePath, revalidateTag } from "next/cache";
import type { CollectionName } from "./types";

/**
 * Targeted revalidation after an admin mutation.
 * `revalidateTag` invalidates cached content readers; `revalidatePath` refreshes
 * the public pages that render them.
 */
const AFFECTED_PATHS: Record<CollectionName, readonly string[]> = {
  initiatives: ["/initiatives", "/initiatives/[slug]", "/sitemap.xml"],
  chapters: ["/"],
  events: ["/launchpad"],
  announcements: ["/launchpad"],
  faq: ["/"],
};

export function revalidateCollection(collection: CollectionName): void {
  revalidateTag(`content:${collection}`, { expire: 0 });
  for (const path of AFFECTED_PATHS[collection]) {
    if (path.includes("[")) {
      revalidatePath(path, "page");
    } else {
      revalidatePath(path);
    }
  }
}
