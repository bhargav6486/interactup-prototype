import { REAL_INITIATIVE_DESCRIPTIONS } from "./initiatives";

export type ProfileId =
  | "ug-student"
  | "pg-student"
  | "founder"
  | "working-pro"
  | "creative";

export type PriorityId =
  | "fluency"
  | "branding"
  | "wellness"
  | "problem-solving"
  | "startup-pitching";

export type CommitmentId = "weekly" | "biweekly" | "casual";

export const MATCHER_PROFILES: { id: ProfileId; label: string }[] = [
  { id: "ug-student", label: "Undergraduate student (all streams and disciplines)" },
  { id: "pg-student", label: "Postgraduate or specialized degree (any field)" },
  { id: "founder", label: "Early-stage founder or entrepreneur" },
  { id: "working-pro", label: "General corporate working professional" },
  { id: "creative", label: "Creative writer, actor or artist" },
];

export const MATCHER_PRIORITIES: { id: PriorityId; label: string }[] = [
  { id: "fluency", label: "Impromptu speaking, stage fear and fluency" },
  { id: "branding", label: "Personal branding and LinkedIn networks" },
  { id: "wellness", label: "Mental wellness, support and true friends" },
  { id: "problem-solving", label: "Structured problem-solving, casework and analytical skills" },
  { id: "startup-pitching", label: "Pitching startups and raising venture funding" },
];

export const MATCHER_COMMITMENTS: { id: CommitmentId; label: string }[] = [
  { id: "weekly", label: "Highly consistent, active weekly meetings" },
  { id: "biweekly", label: "Flexible, bi-weekly workshops and panels" },
  { id: "casual", label: "Casual, weekend debates and open DMs" },
];

const PRIMARY_BY_PRIORITY: Record<PriorityId, string> = {
  fluency: "Fluency & Weekend Sessions",
  branding: "LinkedIn Personal Branding",
  wellness: "Connect Circle",
  "problem-solving": "Mind Nutrients",
  "startup-pitching": "Start-Up Group",
};

const SECONDARY_BY_PRIORITY: Record<PriorityId, string[]> = {
  fluency: ["Theatre Group", "InspireTalk"],
  branding: ["InspireTalk", "Live Projects"],
  wellness: ["InteractUp Social", "Fluency & Weekend Sessions"],
  "problem-solving": ["Live Projects", "Blueprint Syndicate"],
  "startup-pitching": ["Blueprint Syndicate", "InspireTalk"],
};

const SECONDARY_BY_PROFILE: Record<ProfileId, string[]> = {
  "ug-student": ["Core Student Community", "InteractUp International"],
  "pg-student": ["Core Student Community", "Live Projects"],
  founder: ["Blueprint Syndicate", "LinkedIn Personal Branding"],
  "working-pro": ["InteractUp Professionals", "InspireTalk"],
  creative: ["Theatre Group", "Connect Circle"],
};

const COMMITMENT_NOTE: Record<CommitmentId, string> = {
  weekly:
    "How you would take part: join weekly live batches, active peer reviews, and regular showcase rounds.",
  biweekly:
    "How you would take part: drop into bi-weekly workshops, speaker panels, and structured case sprints.",
  casual:
    "How you would take part: start with weekend debates, open peer DMs, and low-pressure community check-ins.",
};

export interface CircleMatchOutput {
  primary: { name: string; description: string };
  alsoFits: { name: string; description: string }[];
  commitmentNote: string;
}

export function resolveCircleMatch(
  profile: ProfileId,
  priority: PriorityId,
  commitment: CommitmentId
): CircleMatchOutput {
  const primaryName = PRIMARY_BY_PRIORITY[priority];

  const candidateNames = [
    ...SECONDARY_BY_PROFILE[profile],
    ...SECONDARY_BY_PRIORITY[priority],
  ];

  const uniqueSecondary: string[] = [];
  for (const name of candidateNames) {
    if (name !== primaryName && !uniqueSecondary.includes(name)) {
      uniqueSecondary.push(name);
    }
    if (uniqueSecondary.length >= 3) break;
  }

  return {
    primary: {
      name: primaryName,
      description: REAL_INITIATIVE_DESCRIPTIONS[primaryName] ?? "",
    },
    alsoFits: uniqueSecondary.map((name) => ({
      name,
      description: REAL_INITIATIVE_DESCRIPTIONS[name] ?? "",
    })),
    commitmentNote: COMMITMENT_NOTE[commitment],
  };
}
