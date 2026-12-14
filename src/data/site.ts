import { CONTACT } from "./contact";

export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Initiatives", href: "/initiatives" },
  { label: "Practice", href: "/practice" },
  { label: "Campuses", href: "/campuses" },
  { label: "Partners", href: "/partners" },
  { label: "Launchpad", href: "/launchpad" },
];

export const SITE_META = {
  name: "InteractUp",
  tagline: "Where Nervous Talkers Become National Leaders",
  status: "Registered National-Level Youth NGO",
  costModel: "100% Free & Inclusive Community",
  phone: CONTACT.whatsappNumberDisplay,
  whatsappUrl: CONTACT.whatsappDirectUrl,
  whatsappCommunityUrl: CONTACT.whatsappCommunityUrl,
  linkedinUrl: CONTACT.linkedinUrl,
  instagramUrl: CONTACT.instagramUrl,
};

export const VERIFIED_METRICS = [
  { value: "6,000+", label: "Active youth members across streams" },
  { value: "45+", label: "Official campus chapters pan-India" },
  { value: "13", label: "Core leadership & skill initiatives" },
  { value: "100%", label: "Free, inclusive & student-accessible" },
];

export const CITY_HUBS = [
  "Delhi NCR",
  "Mumbai",
  "Bengaluru",
  "Pune",
  "Kolkata",
  "Tier-2 & Tier-3 Hubs",
];

export const AUDIENCE_PROFILES = [
  {
    id: "student",
    label: "Students & Young Pros",
    eyebrow: "Speak, practice, and build proof of work",
    headline: "Move from hesitant speaker to confident communicator.",
    summary:
      "Open to Engineering, Medical, Law, Management, Commerce, and Arts students as well as working professionals—100% free.",
    metricValue: "6,000+",
    metricLabel: "peers practicing across 13 initiatives",
    highlights: [
      "30-second Impromptu Challenge & self-reflection practice",
      "Fluency & Weekend Sessions, Theatre Group, and InspireTalk",
      "LinkedIn Personal Branding & peer Circle Matcher",
    ],
    ctaLabel: "Enter Practice Studio",
    ctaHref: "/practice",
  },
  {
    id: "college",
    label: "Colleges & Institutions",
    eyebrow: "Bring a national leadership ecosystem to campus",
    headline: "Launch an official InteractUp chapter on your campus.",
    summary:
      "Equip students with structured competitions, live industry projects, R&D integration, and national immersion opportunities.",
    metricValue: "45+",
    metricLabel: "campus chapters active across India",
    highlights: [
      "Campus Competitions, Internships & Live Projects",
      "R&D Integration & International Delegation Exposure",
      "University Immersion Programs (incl. New Delhi Edition)",
    ],
    ctaLabel: "Explore Campus Chapters",
    ctaHref: "/campuses",
  },
  {
    id: "partner",
    label: "Companies & Brands",
    eyebrow: "Pan-India youth execution & ground intelligence",
    headline: "Commission real-world audits, research, and campus activations.",
    summary:
      "Deploy trained student teams across Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata, and Tier-2/3 hubs for measurable field execution.",
    metricValue: "6",
    metricLabel: "live project verticals across metro & Tier-2/3 hubs",
    highlights: [
      "Mystery Audit, Fixed Asset Audit & Stock Audit",
      "Pan-India Market & Youth Research",
      "Campus Activation, Youth Awareness & Competitions",
    ],
    ctaLabel: "View Partner Capabilities",
    ctaHref: "/partners",
  },
  {
    id: "founder",
    label: "Communities & Founders",
    eyebrow: "Build ventures, ideas, and local circles",
    headline: "Test ideas, find collaborators, and grow with peers.",
    summary:
      "Connect with aspiring entrepreneurs, storytellers, and city-chapter organizers through Startup Launchpad and Connect Circle.",
    metricValue: "13",
    metricLabel: "specialized circles including Startup & Blueprint",
    highlights: [
      "Startup Launchpad & Co-Founder Matching",
      "Blueprint Syndicate & Mind Nutrients circle",
      "Connect Circle city meetups & InteractUp Social",
    ],
    ctaLabel: "Explore Launchpad",
    ctaHref: "/launchpad",
  },
] as const;

export const INITIATIVE_PILLARS = [
  {
    track: "Voice & Stage",
    description: "Structured speaking practice, stagecraft, and confidence building.",
    items: ["Core Student Community", "Fluency & Weekend Sessions", "InspireTalk", "Theatre Group"],
  },
  {
    track: "Career & Live Audits",
    description: "Real-world corporate execution, personal branding, and professional circles.",
    items: ["InteractUp Professionals", "Live Projects", "LinkedIn Personal Branding"],
  },
  {
    track: "Ventures & Mind",
    description: "Strategic thinking, startup incubation, and invite-only peer reflection.",
    items: ["Blueprint Syndicate", "Start-Up Group", "Mind Nutrients"],
  },
  {
    track: "Global & Social",
    description: "City meetups, civic outreach, and international delegation exposure.",
    items: ["Connect Circle", "InteractUp Social", "InteractUp International"],
  },
];
