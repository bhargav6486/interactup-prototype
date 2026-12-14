import {
  Building,
  ChartColumn,
  Handshake,
  Megaphone,
  Package,
  SearchCheck,
  type LucideIcon,
} from "lucide-react";

/**
 * Partner project tracks.
 * Non-engineers can edit names, summaries, statuses or hub lists here.
 * `slug` is what appears in the URL (`?track=<slug>`), so keep it short and
 * lowercase with dashes.
 */

export type ProjectStatus = "Past live project" | "Pan-India track";

export interface ProjectTrack {
  /** Stable React key. */
  id: string;
  /** Used in deep links (`?track=<slug>`) and the drawer prefill. */
  slug: string;
  name: string;
  status: ProjectStatus;
  /** One-line description shown on the card. */
  summary: string;
  /** Longer wording used on the featured card only. */
  longSummary?: string;
  hubs: string[];
  icon: LucideIcon;
}

/** Cities listed by the live site for every pan-India track. */
export const CITY_HUB_OPTIONS = ["Delhi NCR", "Mumbai", "Bengaluru", "Pune", "Kolkata"] as const;

/** Chips shown on the project cards (live site wording). */
export const PROJECT_HUB_CHIPS = [...CITY_HUB_OPTIONS, "Tier-2/3 hubs"] as const;

/** Hub options in the brief builder and the Collaborate drawer. */
export const BRIEF_HUBS = [...CITY_HUB_OPTIONS, "Tier-2 & Tier-3 hubs"] as const;

export const PROJECT_TRACKS: ProjectTrack[] = [
  {
    id: "mystery-audit",
    slug: "mystery-audit",
    name: "Mystery Audit",
    status: "Past live project",
    summary: "On-ground customer experience evaluations, branch service-quality checks and compliance reporting.",
    longSummary:
      "On-ground customer experience evaluations, branch service-quality checks and compliance reporting executed across multiple Indian cities by trained student and campus observers.",
    hubs: [...PROJECT_HUB_CHIPS],
    icon: SearchCheck,
  },
  {
    id: "fixed-asset-audit",
    slug: "fixed-asset-audit",
    name: "Fixed Asset Audit",
    status: "Past live project",
    summary: "Physical asset verification, tagging and location reconciliation.",
    hubs: [...PROJECT_HUB_CHIPS],
    icon: Building,
  },
  {
    id: "stock-audit",
    slug: "stock-audit",
    name: "Stock Audit",
    status: "Past live project",
    summary: "Warehouse and retail physical inventory verification.",
    hubs: [...PROJECT_HUB_CHIPS],
    icon: Package,
  },
  {
    id: "market-youth-research",
    slug: "market-youth-research",
    name: "Pan-India Market & Youth Research",
    status: "Pan-India track",
    summary: "Primary field surveys, retail checks and youth consumer insights.",
    hubs: [...PROJECT_HUB_CHIPS],
    icon: ChartColumn,
  },
  {
    id: "campus-activation",
    slug: "campus-activation",
    name: "Campus Activation & Youth Awareness",
    status: "Pan-India track",
    summary: "Campus outreach across 45+ campus chapters, product launches and brand awareness drives.",
    hubs: [...PROJECT_HUB_CHIPS],
    icon: Megaphone,
  },
  {
    id: "corporate-collaborations",
    slug: "corporate-collaborations",
    name: "Corporate Collaborations & Competitions",
    status: "Pan-India track",
    summary: "Custom corporate collaborations, case leagues and managed competitions.",
    hubs: [...PROJECT_HUB_CHIPS],
    icon: Handshake,
  },
];

export function getProjectBySlug(slug: string): ProjectTrack | undefined {
  return PROJECT_TRACKS.find((track) => track.slug === slug);
}

/**
 * Options for the drawer's required "What are you looking for" select.
 * Mirrors the six tracks plus the branded-competition path from the live site.
 */
export const PARTNER_LOOKING_FOR = [
  ...PROJECT_TRACKS.map((track) => track.name),
  "Branded competition & youth awareness",
] as const;
