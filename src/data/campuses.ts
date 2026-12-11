/**
 * Shared campus chapter and immersion program data.
 * Referenced by both the Home audience switcher and Campuses sections.
 */

export const CHAPTER_BENEFITS = [
  "Campus Competitions",
  "R&D Integration",
  "Campus Live Projects",
  "Campus Internships",
  "International Delegation Exposure",
  "Campus Immersion Programs",
] as const;

export const CHAPTER_BENEFITS_NOTE =
  "Plus many other evolving benefits disclosed to partner colleges upon chapter onboarding.";

export const NEW_DELHI_IMMERSION = {
  title: "University Immersion Program — New Delhi Edition",
  duration: "2 to 7 days",
  cohortSize: "20+ students",
  startingPrice: "Starting Rs 3,000 per student per day",
  summary:
    "Partner chapters nominate multidisciplinary student cohorts for immersive leadership, public speaking, and real-world exposure in New Delhi.",
} as const;
