import type { FaqItem } from "@/components/FaqAccordion";

export interface ChapterBenefit {
  id: string;
  category: string;
  title: string;
  description: string;
}

/**
 * 7 verified InteractUp College Chapter benefits sourced from https://www.interactup.in.
 * Non-engineers can edit titles, categories, or descriptions here.
 */
export const CHAPTER_BENEFITS: ChapterBenefit[] = [
  {
    id: "competitions",
    category: "Skill and Leadership",
    title: "Campus Competitions",
    description:
      "Structured competitions that build soft skills, leadership and future-leader readiness for students of every discipline.",
  },
  {
    id: "rnd",
    category: "Campus R&D",
    title: "R&D Integration",
    description:
      "InteractUp continuously researches new skill workflows; campus management can collaborate in R&D and deploy proven student-support techniques.",
  },
  {
    id: "live-projects",
    category: "Campus Impact",
    title: "Campus Live Projects",
    description:
      "Industry live projects brought to campus and tailored to its requirements for measurable student impact and visibility.",
  },
  {
    id: "internships",
    category: "Career Pathways",
    title: "Campus Internships",
    description:
      "Curated internship pathways aligned to campus schedules and specializations across Engineering, Medical, Law, Management, Commerce and Arts.",
  },
  {
    id: "delegations",
    category: "Global Delegates",
    title: "International Delegation Exposure",
    description:
      "Monthly meets with global delegates; selected campus students receive exclusive international delegation opportunities.",
  },
  {
    id: "immersion",
    category: "Flagship Immersions",
    title: "Campus Immersion Programs",
    description:
      "Structured immersion programs, including the New Delhi Edition, for partner campuses and student delegates.",
  },
  {
    id: "evolving",
    category: "Disclosed to partner colleges",
    title: "Many other evolving benefits",
    description:
      "Given and disclosed directly to official partner colleges as new initiatives, summits and opportunities roll out.",
  },
];

export const IMMERSION_TEASER_FACTS = [
  { label: "Duration", value: "2 to 7 days, flexible" },
  { label: "Cohort", value: "20+ students" },
  { label: "Location", value: "New Delhi" },
  { label: "Starting from", value: "₹3,000 / student / day" },
] as const;

export const CAMPUSES_FAQS: FaqItem[] = [
  {
    question: "How can universities or companies partner with InteractUp?",
    answer:
      "Universities can launch an official campus chapter for competitions, skill research, internships, and international delegations. Companies can partner on national events, youth engagement, market research, and pan-India live audits.",
  },
  {
    question: "How long is the University Immersion Program?",
    answer:
      "The New Delhi Edition runs for 2 to 7 days, flexible and customizable per academic department.",
  },
  {
    question: "What is the minimum cohort size?",
    answer: "20+ students per university or college cohort.",
  },
  {
    question: "What does the starting price cover?",
    answer:
      "It covers student accommodation arrangements, meals throughout the programme, structured immersion and market challenges, expert-led workshops and facilitators, behavioural tracking and InteractUp Credits, curated mind games and technical sprints, a guided Delhi sightseeing itinerary, and on-ground coordination and materials.",
  },
];

/** Short labels used by the home audience switcher. */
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

