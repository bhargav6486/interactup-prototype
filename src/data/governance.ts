import {
  Award,
  Briefcase,
  FileText,
  GraduationCap,
  Globe,
  Handshake,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/**
 * Governance content for /governance, linked from /launchpad#committee.
 * Wording is the live site's own National Core Committee privilege charter.
 *
 * `showEndowmentCard` is off: the Board Share & 20-Year Profit Endowment is an
 * internal charter term, not a public promise. Flip it to true only when the
 * organisation decides to publish it here.
 */

export interface GovernanceBenefit {
  id: string;
  title: string;
  description: string;
  /** Short note under the title, e.g. when it is issued. */
  meta: string;
  icon: LucideIcon;
}

export const SHOW_ENDOWMENT_CARD = false;

export const GOVERNANCE_BENEFITS: GovernanceBenefit[] = [
  {
    id: "offer-letter",
    title: "Official Executive Offer Letter",
    meta: "Issued on formal corporate stationery",
    description:
      "Authenticated appointment letter on formal InteractUp corporate stationery certifying tenure, executive role and community credentials.",
    icon: FileText,
  },
  {
    id: "tenure-certificate",
    title: "Certificate of Tenure Completion",
    meta: "Includes a verifiable credential code",
    description:
      "Formal institutional accreditation awarded on successful completion of the executive tenure, with a verifiable verification code.",
    icon: GraduationCap,
  },
  {
    id: "lor",
    title: "Letter of Recommendation (LOR)",
    meta: "Signed by Founders and Board",
    description:
      "Executive reference letter signed by Founders and Board of Directors for university admissions, venture grants and leadership roles, based on performance during the tenure.",
    icon: Award,
  },
  {
    id: "alumni-guild",
    title: "InteractUp Executive Alum Guild",
    meta: "Post-tenure executive network",
    description:
      "Lifetime access to the closed executive alumni directory, senior corporate mentors, venture capital syndicates and private alumni mixers.",
    icon: Globe,
  },
  {
    id: "endowment",
    title: "Board Share & 20-Year Profit Endowment",
    meta: "Long-term board profit distribution",
    description:
      "Annual financial distributions for 20 years post-tenure from the Sovereign Board Fund, allocated on net appreciation points, tenure and standing.",
    icon: Briefcase,
  },
  {
    id: "community-fund",
    title: "Community Fund",
    meta: "Distributed at the end of tenure in contribution ratio",
    description:
      "A dedicated Community Fund is built across the tenure. The full amount collected through the year is distributed at the end of the tenure in the exact ratio of each member's contribution.",
    icon: Handshake,
  },
  {
    id: "more-privileges",
    title: "Many More Sovereign Privileges",
    meta: "Unlocked continuously with impact milestones",
    description:
      "Institutional benefits, founder grants, speaker fellowships and private roundtables are unsealed as milestones are reached.",
    icon: Sparkles,
  },
];

/** Shown on /governance as a plain-language summary of the live accountability policy. */
export const GOVERNANCE_ACCOUNTABILITY = {
  title: "Accountability, in plain terms",
  points: [
    "Appreciation points record contributions. Demerit points record task compliance and are tracked separately, not subtracted one-to-one.",
    "Demerits escalate through tiers: 2x up to 10 points, 3x from 11 to 15, and 4x or more from 16 to 31.",
    "A total of 32 or more demerits triggers an administrative conduct review, which can lead to termination.",
    "Active members update their team lead daily, even on zero-output days, and give advance notice for 2–3 days away.",
    "Any member can appeal a demerit directly to the Admin, President or Secretary; verified errors are revoked and points restored.",
  ],
} as const;

/** The volunteer message the live site shows in its confirmation dialog. */
export const VOLUNTEER_WHATSAPP_MESSAGE =
  "I want to volunteer for the NGO, please let me know if there is any space and also let me know Round 1 of selection process.";

/** Filter out benefit cards that are switched off above. */
export const VISIBLE_GOVERNANCE_BENEFITS = GOVERNANCE_BENEFITS.filter(
  (benefit) => SHOW_ENDOWMENT_CARD || benefit.id !== "endowment"
);
