import { INITIATIVE_PILLARS } from "./site";

export interface InitiativeDetail {
  slug: string;
  name: string;
  track: string;
  summary: string;
  whoItSuits: string;
  howToJoin: string;
  featured: boolean;
  relatedSlugs: string[];
}

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const FEATURED_NAMES = new Set([
  "Core Student Community",
  "Fluency & Weekend Sessions",
  "InspireTalk",
  "Live Projects",
  "Start-Up Group",
  "Connect Circle",
]);

const SUMMARY_BY_NAME: Record<string, string> = {
  "Core Student Community":
    "Open pan-India community across Engineering, Medical, Law, Management, Commerce, and Arts.",
  "Fluency & Weekend Sessions":
    "Low-pressure weekend speaking reps and fluency practice across streams.",
  InspireTalk:
    "Student and leader stage sessions focused on speaking with clarity and conviction.",
  "Theatre Group":
    "Stagecraft and roleplay that remove the fear of speaking in front of a room.",
  "InteractUp Professionals":
    "Cross-industry peer circle for working professionals building executive voice.",
  "Live Projects":
    "Hands-on Mystery Audits, Fixed Asset Audits, Stock Audits, and Pan-India Youth Research.",
  "LinkedIn Personal Branding":
    "Turn weekly projects and speaking milestones into a credible public portfolio.",
  "Blueprint Syndicate":
    "Strategic thinking and structured venture-building peer circle.",
  "Start-Up Group":
    "Startup Launchpad check-ins and Co-Founder Matching for student and early-stage builders.",
  "Mind Nutrients":
    "Invite-only reflective circle focused on clarity, mental models, and leadership habits.",
  "Connect Circle":
    "Local city-chapter meetups and peer networking across metro and Tier-2/3 hubs.",
  "InteractUp Social":
    "Youth-led civic outreach and campus awareness initiatives across India.",
  "InteractUp International":
    "International delegation exposure and global youth leadership exchange.",
};

const SUITS_BY_TRACK: Record<string, string> = {
  "Voice & Stage":
    "Students across Engineering, Medical, Law, Management, Commerce, and Arts who want structured speaking practice and stage confidence.",
  "Career & Live Audits":
    "College students and young professionals seeking real-world corporate execution, audits, and LinkedIn proof of work.",
  "Ventures & Mind":
    "Aspiring student founders, builders, and thinkers looking for co-founder matching, strategy circles, and peer reflection.",
  "Global & Social":
    "Community organizers, city-chapter members, and youth leaders seeking local meetups, civic outreach, and international delegation exposure.",
};

const ALL_RAW = INITIATIVE_PILLARS.flatMap((pillar) =>
  pillar.items.map((name) => ({
    slug: toSlug(name),
    name,
    track: pillar.track,
    summary: SUMMARY_BY_NAME[name] ?? pillar.description,
  }))
);

export const INITIATIVES_DIRECTORY: InitiativeDetail[] = ALL_RAW.map((item) => {
  const sameTrack = ALL_RAW.filter((other) => other.track === item.track && other.slug !== item.slug)
    .slice(0, 2)
    .map((other) => other.slug);
  const crossTrack = ALL_RAW.filter((other) => other.track !== item.track)
    .slice(0, 1)
    .map((other) => other.slug);

  return {
    slug: item.slug,
    name: item.name,
    track: item.track,
    summary: item.summary,
    whoItSuits: SUITS_BY_TRACK[item.track] ?? "Students and young professionals across India.",
    howToJoin:
      item.name === "Live Projects"
        ? "Join free as a student contributor or scope a project as a brand/organization partner via the Join / Partner drawer."
        : "100% free and open across streams—apply in under a minute using the Join free drawer.",
    featured: FEATURED_NAMES.has(item.name),
    relatedSlugs: [...sameTrack, ...crossTrack],
  };
});

export function getInitiativeBySlug(slug: string): InitiativeDetail | undefined {
  return INITIATIVES_DIRECTORY.find((item) => item.slug === slug);
}
