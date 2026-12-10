/**
 * Pan-India Hub Directory for InteractUp.
 *
 * Non-engineers can edit hub titles, focus lines, or bullet points here.
 * Coordinates (`lat`, `lng`) are real geographic coordinates used by `HubGlobe`.
 * `tier-2-3` has no pin coordinates because it represents the pan-India overview mode.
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
    focus: "Immersion & National Chapters",
    activities: [
      "University Immersion (New Delhi Edition)",
      "Campus Chapters",
      "Mystery & Stock Audits",
    ],
    lat: 28.61,
    lng: 77.21,
    labelSide: "right",
  },
  {
    id: "mumbai",
    name: "Mumbai",
    focus: "Brand Collaborations & Audits",
    activities: [
      "Corporate Collaborations",
      "Mystery Audit",
      "Fixed Asset Audit",
    ],
    lat: 19.08,
    lng: 72.88,
    labelSide: "left",
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    focus: "Connect Circle & Founders",
    activities: [
      "Connect Circle City Chapter",
      "Startup Launchpad",
      "Pan-India Youth Research",
    ],
    lat: 12.97,
    lng: 77.59,
    labelSide: "right",
  },
  {
    id: "pune",
    name: "Pune",
    focus: "Campus & Fluency Circles",
    activities: [
      "Campus Live Projects",
      "Fluency & Weekend Sessions",
      "Campus Internships",
    ],
    lat: 18.52,
    lng: 73.86,
    labelSide: "right",
  },
  {
    id: "kolkata",
    name: "Kolkata",
    focus: "Stagecraft & Youth Outreach",
    activities: [
      "Theatre Group & InspireTalk",
      "Campus Activation",
      "Youth Awareness",
    ],
    lat: 22.57,
    lng: 88.36,
    labelSide: "right",
  },
];

export const OVERVIEW_HUB: HubOverviewInfo = {
  id: "overview",
  name: "Tier-2 & Tier-3 Hubs",
  focus: "100% Free Pan-India Access",
  activities: [
    "Pan-India Market Research",
    "Stock & Asset Audits",
    "Remote Fluency Circles",
  ],
};

export function getHubById(id: HubId): HubPin | HubOverviewInfo {
  if (id === "overview") return OVERVIEW_HUB;
  return HUB_PINS.find((hub) => hub.id === id) ?? OVERVIEW_HUB;
}
