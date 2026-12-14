import { GraduationCap, Layers, ShieldCheck, Users, type LucideIcon } from "lucide-react";

/**
 * Copy and lists for /partners.
 * Non-engineers can edit any wording here. Nothing below is a performance
 * claim: every line is either the live site's own wording or the brand facts
 * it publishes (6,000+ members, 45+ campus chapters, registered NGO).
 */

export const PARTNER_HERO = {
  eyebrow: "For companies, brands and organisations",
  headline: "Pan-India youth execution, audits, and ground intelligence.",
  subline:
    "Partner with InteractUp's 6,000+ member community across 45+ campus chapters to run real-world audits, research and campus activations.",
  /** Prefilled WhatsApp message for the hero's secondary button. */
  whatsappMessage: "Hello InteractUp, I would like to discuss a partnership.",
} as const;

export interface TrustFact {
  id: string;
  label: string;
  icon: LucideIcon;
}

export const PARTNER_TRUST: TrustFact[] = [
  { id: "members", label: "6,000+ community members", icon: Users },
  { id: "chapters", label: "45+ campus chapters", icon: GraduationCap },
  {
    id: "cohorts",
    label: "Multidisciplinary cohorts across Engineering, Medical, Law, Management, Commerce and Arts",
    icon: Layers,
  },
  { id: "ngo", label: "Registered national-level NGO", icon: ShieldCheck },
];

export const PARTNER_INTRO = {
  title: "Hands-on live projects beyond textbooks",
  body: "Bridging academics and the real corporate world: vetted pan-India cohorts of multidisciplinary student leaders execute structured on-ground assignments across Indian cities.",
} as const;

export type PartnerWayAction = "audits" | "competition" | "campus";

export interface PartnerWay {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  action: PartnerWayAction;
}

export const PARTNER_WAYS: PartnerWay[] = [
  {
    id: "live-project-audits",
    title: "Live Project & Field Audits",
    description:
      "Mystery, fixed asset and stock audits, plus pan-India field research executed by campus cohorts.",
    ctaLabel: "Scope this partnership",
    action: "audits",
  },
  {
    id: "branded-competition",
    title: "Branded Competition & Youth Awareness",
    description:
      "End-to-end flagship competitions and authentic campus branding across India.",
    ctaLabel: "Scope a branded competition",
    action: "competition",
  },
  {
    id: "campus-chapter",
    title: "College Collaboration / Campus Chapter",
    description:
      "Host immersion programmes, speaking and casing cohorts, and launch InteractUp on campus.",
    ctaLabel: "Explore campus chapters",
    action: "campus",
  },
];

export const PARTNER_STEPS = [
  { id: "choose", title: "Choose your tracks and hubs", detail: "Pick what you want executed and where." },
  { id: "brief", title: "Send your brief", detail: "Share scope and context through the request form." },
  {
    id: "talk",
    title: "Talk to the InteractUp team",
    detail: "Continue the conversation on WhatsApp or through the form.",
  },
] as const;

export interface PartnerFaqEntry {
  question: string;
  answer: string;
  /** Optional inline link appended after the answer. */
  link?: { label: string; href: string };
}

/** Answers are limited to what the live site states. No promises on price or time. */
export const PARTNER_FAQ: PartnerFaqEntry[] = [
  {
    question: "How can companies partner with InteractUp?",
    answer:
      "Companies collaborate on national events, youth engagement, market research and pan-India live audits.",
  },
  {
    question: "What kinds of live projects does InteractUp run?",
    answer:
      "Mystery audits, fixed asset audits, stock audits, pan-India market and youth research, campus activation, and corporate collaborations and competitions. Mystery, fixed asset and stock audits are past live projects; the other three are pan-India tracks.",
  },
  {
    question: "Which cities can projects run in?",
    answer: "Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata and Tier-2/3 hubs.",
  },
  {
    question: "Can universities partner too?",
    answer: "Yes — through an official College Chapter.",
    link: { label: "See campus chapters", href: "/campuses" },
  },
];
