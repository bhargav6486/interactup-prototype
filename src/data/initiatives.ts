/**
 * InteractUp 13 Initiatives Directory.
 * Non-engineers can edit taglines, descriptions, or CTA destinations here.
 */

export type InitiativeTrack =
  | "Voice & Stage"
  | "Career & Live Audits"
  | "Ventures & Mind"
  | "Global & Social";

export type InitiativeTrackSlug =
  | "voice-stage"
  | "career-audits"
  | "ventures-mind"
  | "global-social";

export interface InitiativeCta {
  label: string;
  type: "drawer" | "external" | "route";
  target: string;
}

export interface InitiativeDetail {
  id: number;
  slug: string;
  name: string;
  track: InitiativeTrack;
  trackSlug: InitiativeTrackSlug;
  tagline: string;
  description: string;
  cta: InitiativeCta;
  whoItSuits: string;
  howToJoin: string;
  featured: boolean;
  relatedSlugs: string[];
}

export const INITIATIVE_TRACKS: {
  slug: InitiativeTrackSlug;
  label: InitiativeTrack;
  count: number;
}[] = [
  { slug: "voice-stage", label: "Voice & Stage", count: 4 },
  { slug: "career-audits", label: "Career & Live Audits", count: 3 },
  { slug: "ventures-mind", label: "Ventures & Mind", count: 3 },
  { slug: "global-social", label: "Global & Social", count: 3 },
];

export const INITIATIVES_DIRECTORY: InitiativeDetail[] = [
  {
    id: 1,
    slug: "core-student-community",
    name: "Core Student Community",
    track: "Voice & Stage",
    trackSlug: "voice-stage",
    tagline: "Mock Interviews & Contests",
    description:
      "Mock interviews, national speaking competitions and peer learning across every academic stream to build real-world confidence.",
    cta: { label: "Join this circle", type: "drawer", target: "member" },
    whoItSuits:
      "Students across Engineering, Medical, Law, Management, Commerce, and Arts building foundational confidence.",
    howToJoin: "Apply via the Collaborate drawer (Member path) or join the official WhatsApp community.",
    featured: true,
    relatedSlugs: ["fluency-and-weekend-sessions", "inspiretalk", "connect-circle"],
  },
  {
    id: 2,
    slug: "fluency-and-weekend-sessions",
    name: "Fluency & Weekend Sessions",
    track: "Voice & Stage",
    trackSlug: "voice-stage",
    tagline: "Soft & Interpersonal Skills",
    description:
      "Weekly certified fluency batches, impromptu debates and interpersonal skill circles designed to eliminate stage fear, 100% free.",
    cta: { label: "Join this circle", type: "drawer", target: "member" },
    whoItSuits: "Hesitant speakers and students looking for supportive weekly speaking reps.",
    howToJoin: "Apply via the Collaborate drawer (Member path) to join the next weekly batch.",
    featured: true,
    relatedSlugs: ["core-student-community", "theatre-group", "inspiretalk"],
  },
  {
    id: 3,
    slug: "inspiretalk",
    name: "InspireTalk",
    track: "Voice & Stage",
    trackSlug: "voice-stage",
    tagline: "Leaders & Founders",
    description:
      "Exclusive speaker sessions where industry leaders, VPs and founders share candid execution playbooks and career lessons.",
    cta: { label: "Ask about this circle", type: "drawer", target: "member" },
    whoItSuits: "Members seeking candid playbooks from VPs, founders, and industry leaders.",
    howToJoin: "Request access via the Collaborate drawer (Member path).",
    featured: true,
    relatedSlugs: ["core-student-community", "interactup-professionals", "start-up-group"],
  },
  {
    id: 4,
    slug: "theatre-group",
    name: "Theatre Group",
    track: "Voice & Stage",
    trackSlug: "voice-stage",
    tagline: "Stage Acting & Expression",
    description:
      "Expressive stage acting, storytelling and scriptwriting collectives that build vocal projection and natural stage presence.",
    cta: { label: "Join this circle", type: "drawer", target: "member" },
    whoItSuits: "Students wanting vocal projection, storytelling craft, and stage presence.",
    howToJoin: "Join via the Collaborate drawer (Member path).",
    featured: false,
    relatedSlugs: ["fluency-and-weekend-sessions", "core-student-community", "connect-circle"],
  },
  {
    id: 5,
    slug: "interactup-professionals",
    name: "InteractUp Professionals",
    track: "Career & Live Audits",
    trackSlug: "career-audits",
    tagline: "Networking & Career Moves",
    description:
      "Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions and insights.",
    cta: { label: "Join this circle", type: "drawer", target: "member" },
    whoItSuits: "Working professionals and career switchers across Engineering, Finance, Law, and Tech.",
    howToJoin: "Apply via the Collaborate drawer (Member path).",
    featured: false,
    relatedSlugs: ["linkedin-personal-branding", "live-projects", "inspiretalk"],
  },
  {
    id: 6,
    slug: "live-projects",
    name: "Live Projects",
    track: "Career & Live Audits",
    trackSlug: "career-audits",
    tagline: "Audits, Research & Corporate",
    description:
      "Multi-city industry assignments including stock audits, mystery and fixed asset audits, market research and direct corporate collaborations.",
    cta: { label: "Explore live projects", type: "route", target: "/partners" },
    whoItSuits: "Students and partner brands seeking structured pan-India field audits and research.",
    howToJoin: "Explore partner tracks on the Partners page or scope a live project.",
    featured: true,
    relatedSlugs: ["interactup-professionals", "linkedin-personal-branding", "blueprint-syndicate"],
  },
  {
    id: 7,
    slug: "linkedin-personal-branding",
    name: "LinkedIn Personal Branding",
    track: "Career & Live Audits",
    trackSlug: "career-audits",
    tagline: "Profile & Audience Growth",
    description:
      "Structured profile optimization, organic LinkedIn reach growth, CV reviews and collaborative professional visibility.",
    cta: { label: "Join this circle", type: "drawer", target: "member" },
    whoItSuits: "Students and professionals turning projects and speaking wins into public proof of work.",
    howToJoin: "Apply via the Collaborate drawer (Member path).",
    featured: false,
    relatedSlugs: ["interactup-professionals", "live-projects", "core-student-community"],
  },
  {
    id: 8,
    slug: "blueprint-syndicate",
    name: "Blueprint Syndicate",
    track: "Ventures & Mind",
    trackSlug: "ventures-mind",
    tagline: "Build & Test New Ideas",
    description:
      "A collaborative innovation syndicate where builders design business models, prototype concepts and test new ideas live.",
    cta: { label: "Join this circle", type: "drawer", target: "member" },
    whoItSuits: "Builders designing business models and prototyping early-stage concepts.",
    howToJoin: "Apply via the Collaborate drawer (Member path).",
    featured: false,
    relatedSlugs: ["start-up-group", "mind-nutrients", "live-projects"],
  },
  {
    id: 9,
    slug: "start-up-group",
    name: "Start-Up Group",
    track: "Ventures & Mind",
    trackSlug: "ventures-mind",
    tagline: "Funding Expos & Summits",
    description:
      "A founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas and business exposure.",
    cta: {
      label: "Submit your pitch deck",
      type: "external",
      target: "https://forms.gle/HYiU5XBBmQqhFTzx6",
    },
    whoItSuits: "Early-stage founders seeking pitch arenas, funding expos, and startup summits.",
    howToJoin: "Submit your pitch deck using the official Start-Up Group form.",
    featured: true,
    relatedSlugs: ["blueprint-syndicate", "mind-nutrients", "inspiretalk"],
  },
  {
    id: 10,
    slug: "mind-nutrients",
    name: "Mind Nutrients",
    track: "Ventures & Mind",
    trackSlug: "ventures-mind",
    tagline: "Valuations, AI & Strategy",
    description:
      "Invite-only peer sessions teaching hard skills including financial valuations, the latest AI updates, AI tools and practical business strategy.",
    cta: {
      label: "Apply for an invite",
      type: "external",
      target: "https://forms.gle/HPDf9FKAobU9k91t7",
    },
    whoItSuits: "Members focused on financial valuations, AI tools, and practical business strategy.",
    howToJoin: "Apply for an invite via the official Mind Nutrients application form.",
    featured: false,
    relatedSlugs: ["blueprint-syndicate", "start-up-group", "interactup-professionals"],
  },
  {
    id: 11,
    slug: "connect-circle",
    name: "Connect Circle",
    track: "Global & Social",
    trackSlug: "global-social",
    tagline: "Friendships & Wellbeing",
    description:
      "Warm, supportive peer circles where strangers become real friends, helping members beat stress, isolation and loneliness.",
    cta: { label: "Join this circle", type: "drawer", target: "member" },
    whoItSuits: "Students and young adults seeking genuine friendships and supportive local circles.",
    howToJoin: "Apply via the Collaborate drawer (Member path).",
    featured: true,
    relatedSlugs: ["interactup-social", "interactup-international", "core-student-community"],
  },
  {
    id: 12,
    slug: "interactup-social",
    name: "InteractUp Social",
    track: "Global & Social",
    trackSlug: "global-social",
    tagline: "Schools & Community Care",
    description:
      "Grassroots social welfare drives across schools and local communities delivering education support and civic impact.",
    cta: { label: "Ask about this circle", type: "drawer", target: "member" },
    whoItSuits: "Volunteers and student chapters passionate about education support and civic welfare.",
    howToJoin: "Connect via the Collaborate drawer (Member path).",
    featured: false,
    relatedSlugs: ["connect-circle", "interactup-international", "core-student-community"],
  },
  {
    id: 13,
    slug: "interactup-international",
    name: "InteractUp International",
    track: "Global & Social",
    trackSlug: "global-social",
    tagline: "Global Delegates & Summits",
    description:
      "Monthly international youth conferences uniting delegates across countries for global dialogue, summits and cross-border exchanges.",
    cta: { label: "Ask about this circle", type: "drawer", target: "member" },
    whoItSuits: "Youth leaders and delegates seeking monthly global meets and cross-border dialogue.",
    howToJoin: "Inquire via the Collaborate drawer (Member path).",
    featured: false,
    relatedSlugs: ["connect-circle", "interactup-social", "inspiretalk"],
  },
];

/**
 * Name → short description, used by the practice matcher and the live strip.
 * Derived from the directory so descriptions are edited in one place.
 */
export const REAL_INITIATIVE_DESCRIPTIONS: Record<string, string> = Object.fromEntries(
  INITIATIVES_DIRECTORY.map((initiative) => [initiative.name, initiative.description]),
);

export function getInitiativeBySlug(slug: string): InitiativeDetail | undefined {
  return INITIATIVES_DIRECTORY.find((item) => item.slug === slug);
}
