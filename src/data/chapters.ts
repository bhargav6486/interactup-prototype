export interface CampusChapter {
  id: string;
  college: string;
  city: string;
  hub: string;
}

/**
 * Typed campus chapter directory.
 * Populate this array with verified college names and cities; while empty,
 * CollegeSearchSection displays an empty state and lets students request a new chapter.
 */
export const CAMPUS_CHAPTERS: CampusChapter[] = [];
