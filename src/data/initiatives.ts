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

/**
 * Real initiative descriptions sourced directly from https://www.interactup.in.
 * Non-engineers can edit any description here in one place.
 */
export const REAL_INITIATIVE_DESCRIPTIONS: Record<string, string> = {
  "Core Student Community":
    "Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.",
  "InteractUp Professionals":
    "Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.",
  "Fluency & Weekend Sessions":
    "Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear—100% free.",
  "Mind Nutrients":
    "Invite-only weekly peer-learning batches where groups of 6–7 members study a modern topic and teach it to each other in 10 minutes.",
  "Live Projects":
    "Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.",
  InspireTalk:
    "Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.",
  "Theatre Group":
    "Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.",
  "LinkedIn Personal Branding":
    "Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.",
  "Blueprint Syndicate":
    "Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live.",
  "Start-Up Group":
    "Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.",
  "Connect Circle":
    "Warm, supportive peer circles where strangers become real friends—helping members beat stress, isolation, and loneliness.",
  "InteractUp Social":
    "Grassroots social welfare drives across schools and local communities delivering education support and civic impact.",
  "InteractUp International":
    "Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and cross-border exchanges.",
};

const FEATURED_NAMES = new Set([
  "Core Student Community",
  "Fluency & Weekend Sessions",
  "InspireTalk",
  "Live Projects",
  "Start-Up Group",
  "Connect Circle",
]);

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
    summary: REAL_INITIATIVE_DESCRIPTIONS[name] ?? pillar.description,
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
