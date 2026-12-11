/**
 * Live experience gallery items.
 * Add verified photos (`src`, `alt`, `category`, `caption`, `width`, `height`) here.
 * Note: The public gallery grid only renders once at least 6 real images are present.
 */

export type GalleryCategory =
  | "All Archive"
  | "Leader Talks"
  | "Debates & Battles"
  | "Reels & Clips"
  | "Workshops & Meetups";

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All Archive",
  "Leader Talks",
  "Debates & Battles",
  "Reels & Clips",
  "Workshops & Meetups",
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, "All Archive">;
  caption: string;
  width: number;
  height: number;
}

export const GALLERY_ITEMS: GalleryItem[] = [];
