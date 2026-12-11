"use client";

import React from "react";
import { ProcessTimeline, type ProcessStep } from "./ProcessTimeline";
import { useCollaborate } from "./SiteShell";

const PARTNER_STEPS: ProcessStep[] = [
  {
    code: "01 · Brief",
    title: "Scope & Hubs",
    summary:
      "Define your audit or research vertical—Mystery Audit, Fixed Asset Audit, Stock Audit, Market Research, or Campus Activation—and select target cities.",
    deliverables: [
      "Tailored execution brief across metro & Tier-2/3 hubs",
      "Clear sample size, timeline, and QA rubric",
      "Dedicated InteractUp project coordinator",
    ],
  },
  {
    code: "02 · Deploy",
    title: "Pan-India Activation",
    summary:
      "Mobilize vetted student fellows and city leads across 45+ campus chapters in Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata, and Tier-2/3 hubs.",
    deliverables: [
      "Stream-matched student teams briefed on SOPs",
      "Multi-city simultaneous rollout capability",
      "Campus & retail ground access",
    ],
  },
  {
    code: "03 · Fieldwork",
    title: "Audits & Data Collection",
    summary:
      "Trained teams execute structured on-ground visits, stock counts, mystery evaluations, and youth interviews with checkpoint verification.",
    deliverables: [
      "Standardized field checklists & photo/log verification",
      "Real-time progress tracking across hubs",
      "Spot-check quality assurance",
    ],
  },
  {
    code: "04 · Deliver",
    title: "Verified Report",
    summary:
      "Receive clean, structured findings, anomaly logs, and actionable youth insights delivered on schedule.",
    deliverables: [
      "Consolidated executive summary & raw audit logs",
      "City-by-city breakdown & trend highlights",
      "Optional follow-up campus activation sprint",
    ],
  },
];

export function PartnersTimelineSection() {
  const { openCollaborate } = useCollaborate();

  return (
    <ProcessTimeline
      indexNumber="02"
      indexLabel="Execution Workflow"
      title="How pan-India (live) projects run."
      description="Four clear stages from initial scope to verified ground intelligence across metro and Tier-2/3 hubs."
      steps={PARTNER_STEPS}
      ctaLabel="Scope a Live Project"
      onCtaClick={(step) =>
        openCollaborate("partner", {
          sourcePage: "partners-timeline",
          selectedVertical: step.title,
        })
      }
    />
  );
}
