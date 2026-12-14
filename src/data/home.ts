import { CHAPTER_BENEFITS, CHAPTER_BENEFITS_NOTE, NEW_DELHI_IMMERSION } from "./campuses";

/**
 * Editable copy and structured content for the Home page (`/`).
 * Non-engineers can update headlines, stats, audience panels, and tracks here.
 */

export const HERO_CONTENT = {
  badges: [
    "Registered National-Level Youth NGO",
    "100% Free & Inclusive Community",
  ],
  headline: "Where Nervous Talkers Become National Leaders.",
  subline:
    "A 100% free public speaking and leadership community built for students across every stream, working professionals, colleges, and partner brands.",
  stats: [
    { value: "6,000+", label: "Community members across streams" },
    { value: "45+", label: "Official campus chapters pan-India" },
    { value: "13", label: "Core leadership & skill initiatives" },
    { value: "100%", label: "Free & inclusive" },
  ],
} as const;

export const MANIFESTO_TEXT =
  "We believe leadership starts the moment a hesitant voice gets a safe stage. Through peer circles, debates, and real-world execution, InteractUp turns everyday practice into national confidence.";

export type AudienceTabId = "students" | "colleges" | "companies" | "founders";

export interface LiveProjectTrack {
  title: string;
  status: "Past live project" | "Pan-India track";
  summary: string;
}

export const LIVE_PROJECT_TRACKS: LiveProjectTrack[] = [
  {
    title: "Mystery Audit",
    status: "Past live project",
    summary: "Store, branch, and customer experience evaluations across Indian cities.",
  },
  {
    title: "Fixed Asset Audit",
    status: "Past live project",
    summary: "Physical asset verification, tagging, and location reconciliation.",
  },
  {
    title: "Stock Audit",
    status: "Past live project",
    summary: "Warehouse and retail physical inventory verification.",
  },
  {
    title: "Pan-India Market & Youth Research",
    status: "Pan-India track",
    summary: "Primary field surveys, retail checks, and youth consumer insights.",
  },
  {
    title: "Campus Activation & Youth Awareness",
    status: "Pan-India track",
    summary: "45+ campus outreach, product launches, and brand awareness drives.",
  },
  {
    title: "Corporate Collaborations & Competitions",
    status: "Pan-India track",
    summary: "Custom corporate collaborations, case leagues, and managed competitions.",
  },
];

export const AUDIENCE_TABS = [
  {
    id: "students" as const,
    label: "Students & Young Pros",
    eyebrow: "For Students & Working Professionals",
    headline: "Leadership, careers, and real execution—100% free.",
    studentsColumnTitle: "For Students",
    studentsPoints: [
      "Leadership skills & future-ready skills",
      "CV building & interview prep",
      "Live projects, internships & freelancing opportunities",
      "Volunteering opportunities & resource materials with the latest AI updates",
    ],
    prosColumnTitle: "For Working Professionals",
    prosPoints: [
      "Online and offline networking meetups",
      "Domain-specific communities across Engineering, Medical, Law, Management, Finance & Tech",
      "Saving and Investment Community",
      "Project and freelancing opportunities",
    ],
    primaryCta: { label: "Enter Practice Studio", href: "/practice" },
    secondaryCta: { label: "Join the WhatsApp community", kind: "whatsapp" as const },
    rightCard: {
      eyebrow: "Open across every stream",
      metric: "6,000+",
      metricLabel: "community members across Engineering, Medical, Law, Management, Commerce & Arts",
      footnote: "Free clubs, debates, Fluency batches, and peer circles—no membership fees.",
    },
  },
  {
    id: "colleges" as const,
    label: "Colleges & Institutions",
    eyebrow: "45+ Campus Chapters Pan-India",
    headline: "Bring national competitions, R&D, and immersion to your campus.",
    benefits: CHAPTER_BENEFITS.map((benefit) => benefit.title),
    benefitsNote: CHAPTER_BENEFITS_NOTE,
    immersion: NEW_DELHI_IMMERSION,
    primaryCta: { label: "Launch a Campus Chapter", kind: "drawer-campus" as const },
    secondaryCta: { label: "Explore the Immersion Program", href: "/campuses/immersion" },
    rightCard: {
      eyebrow: "National campus network",
      metric: "45+",
      metricLabel: "official campus chapters running speaking circles, competitions, and live projects",
      footnote: `${NEW_DELHI_IMMERSION.title}: ${NEW_DELHI_IMMERSION.duration}, ${NEW_DELHI_IMMERSION.cohortSize}, ${NEW_DELHI_IMMERSION.startingPrice}.`,
    },
  },
  {
    id: "companies" as const,
    label: "Companies & Brands",
    eyebrow: "Pan-India Youth Execution",
    headline: "Trained multidisciplinary student teams across metro & Tier-2/3 hubs.",
    tracks: LIVE_PROJECT_TRACKS,
    hubs: ["Delhi NCR", "Mumbai", "Bengaluru", "Pune", "Kolkata", "Tier-2 & Tier-3 Hubs"],
    primaryCta: { label: "Scope a live project", href: "/partners#brief" },
    secondaryCta: { label: "Partner with us", kind: "drawer-partner" as const },
    rightCard: {
      eyebrow: "Multi-city coverage",
      metric: "6",
      metricLabel: "live project tracks across Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata & Tier-2/3 hubs",
      footnote: "Executed by vetted student cohorts with structured on-ground reporting.",
    },
  },
  {
    id: "founders" as const,
    label: "Communities & Founders",
    eyebrow: "Startups, Builders & Circles",
    headline: "Test ideas, pitch to founders, and grow with supportive circles.",
    startupTitle: "Startups & Builders",
    startupPoints: [
      "Funding opportunities & latest ecosystem exposure",
      "Startup summits, business exposure & meetups",
      "Pitching competitions",
      "A testing ground for new ideas internationally",
    ],
    communityTitle: "Community Circles",
    communityPoints: [
      "Connect Circle — supportive city & peer circles",
      "InteractUp Social — schools & community welfare drives",
      "InteractUp International — monthly global youth meets",
    ],
    primaryCta: { label: "Open the Launchpad", href: "/launchpad" },
    secondaryCta: { label: "Find your circle", href: "/practice#matcher" },
    rightCard: {
      eyebrow: "Specialized ecosystems",
      metric: "13",
      metricLabel: "initiatives spanning Startup Group, Blueprint Syndicate, Mind Nutrients & Connect Circle",
      footnote: "Built for founders, builders, and community organizers across India and globally.",
    },
  },
] as const;

export const HOME_TRACK_CARDS = [
  {
    slug: "voice-stage",
    title: "Voice & Stage",
    summary: "Eliminate stage fear through speaking batches, debates, and theatre.",
    initiatives: [
      "Core Student Community",
      "Fluency & Weekend Sessions",
      "InspireTalk",
      "Theatre Group",
    ],
  },
  {
    slug: "career-audits",
    title: "Career & Live Audits",
    summary: "Real-world industry assignments, professional networking, and LinkedIn growth.",
    initiatives: [
      "InteractUp Professionals",
      "Live Projects",
      "LinkedIn Personal Branding",
    ],
  },
  {
    slug: "ventures-mind",
    title: "Ventures & Mind",
    summary: "Startup summits, idea prototyping, valuations, AI tools, and business strategy.",
    initiatives: ["Blueprint Syndicate", "Start-Up Group", "Mind Nutrients"],
  },
  {
    slug: "global-social",
    title: "Global & Social",
    summary: "Supportive peer friendships, grassroots social drives, and global youth summits.",
    initiatives: ["Connect Circle", "InteractUp Social", "InteractUp International"],
  },
] as const;

export const IMPACT_RIBBON = {
  headlineStats: [
    { value: "6,000+", label: "Community members" },
    { value: "45+", label: "Campus chapters" },
  ],
  capabilities: [
    {
      title: "Live Projects",
      description: "Field audits, research and campus drives",
    },
    {
      title: "National competitions & case leagues",
      description: "Speaking battles, debates, and national contests",
    },
    {
      title: "Internships & freelancing pathways",
      description: "Practical work opportunities across disciplines",
    },
    {
      title: "Global meets",
      description: "International monthly meets across time zones",
    },
    {
      title: "Startup Lab",
      description: "Pitching and idea testing ground for founders",
    },
    {
      title: "AI & Career",
      description: "AI updates and career readiness resources",
    },
  ],
} as const;
