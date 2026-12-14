/**
 * Pan-India Hub Directory for InteractUp.
 *
 * Non-engineers can edit hub titles, focus lines, or bullet points here.
 * Coordinates (`lat`, `lng`) are real geographic coordinates used by `HubMap`.
 * Per-city bullets use neutral wording grounded in the 6 verified live project tracks
 * (see docs/PLACEHOLDERS.md for city-specific confirmation notes).
 */

export type HubId =
  | "overview"
  | "delhi-ncr"
  | "mumbai"
  | "bengaluru"
  | "pune"
  | "kolkata";

export interface HubPin {
  id: Exclude<HubId, "overview">;
  name: string;
  focus: string;
  activities: string[];
  /** Geographic latitude in degrees. */
  lat: number;
  /** Geographic longitude in degrees. */
  lng: number;
  /** Side of the pin where the city label appears so nearby hubs (Mumbai & Pune) never collide. */
  labelSide: "left" | "right";
}

export interface HubOverviewInfo {
  id: "overview";
  name: string;
  focus: string;
  activities: string[];
}

export const HUB_PINS: HubPin[] = [
  {
    id: "delhi-ncr",
    name: "Delhi NCR",
    focus: "Campus Chapters & Immersion",
    activities: [
      "University Immersion (New Delhi Edition)",
      "Campus Activation & Youth Awareness",
      "Mystery, Fixed Asset & Stock Audits",
    ],
    lat: 28.61,
    lng: 77.21,
    labelSide: "right",
  },
  {
    id: "mumbai",
    name: "Mumbai",
    focus: "Live Projects & Corporate Tracks",
    activities: [
      "Mystery, Fixed Asset & Stock Audits",
      "Pan-India Market & Youth Research",
      "Corporate Collaborations & Competitions",
    ],
    lat: 19.08,
    lng: 72.88,
    labelSide: "left",
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    focus: "Research, Founders & Connect Circles",
    activities: [
      "Pan-India Market & Youth Research",
      "Campus Activation & Youth Awareness",
      "Connect Circle & Startup Group",
    ],
    lat: 12.97,
    lng: 77.59,
    labelSide: "right",
  },
  {
    id: "pune",
    name: "Pune",
    focus: "Campus Activation & Skill Circles",
    activities: [
      "Campus Activation & Youth Awareness",
      "Mystery, Fixed Asset & Stock Audits",
      "Fluency & Weekend Sessions",
    ],
    lat: 18.52,
    lng: 73.86,
    labelSide: "right",
  },
  {
    id: "kolkata",
    name: "Kolkata",
    focus: "Youth Outreach & Field Execution",
    activities: [
      "Campus Activation & Youth Awareness",
      "Pan-India Market & Youth Research",
      "Corporate Collaborations & Competitions",
    ],
    lat: 22.57,
    lng: 88.36,
    labelSide: "right",
  },
];

export const OVERVIEW_HUB: HubOverviewInfo = {
  id: "overview",
  name: "Tier-2 & Tier-3 Hubs",
  focus: "Pan-India Reach (45+ Chapters)",
  activities: [
    "Pan-India Market & Youth Research",
    "Mystery, Fixed Asset & Stock Audits",
    "Campus Activation & Youth Awareness",
  ],
};

export function getHubById(id: HubId): HubPin | HubOverviewInfo {
  if (id === "overview") return OVERVIEW_HUB;
  return HUB_PINS.find((hub) => hub.id === id) ?? OVERVIEW_HUB;
}
