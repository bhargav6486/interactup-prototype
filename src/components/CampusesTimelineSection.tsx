"use client";

import React from "react";
import { ProcessTimeline, type ProcessStep } from "./ProcessTimeline";
import { useCollaborate } from "./SiteShell";

const CAMPUS_STEPS: ProcessStep[] = [
  {
    code: "01 · Week 1",
    title: "Apply & Align",
    summary:
      "Submit your college or student council brief through the 3-path intake drawer. Our national onboarding team aligns with your campus calendar and academic streams.",
    deliverables: [
      "Direct chapter onboarding call within 48 hours",
      "Cross-stream eligibility across Engineering, Medical, Law, Management, Commerce & Arts",
      "Zero membership or chapter fees (100% free)",
    ],
  },
  {
    code: "02 · Week 2",
    title: "Core Team Setup",
    summary:
      "Onboard student chapter leads and faculty or council points of contact with ready-to-use Playbooks, moderation guides, and branding assets.",
    deliverables: [
      "Official InteractUp Chapter designation",
      "Chapter lead & moderator orientation",
      "Access to 32+ curated impromptu & fluency modules",
    ],
  },
  {
    code: "03 · Week 3",
    title: "First Stage Session",
    summary:
      "Launch weekly Fluency & Weekend Sessions and 30-second Impromptu circles right on your campus so nervous talkers get their first safe stage.",
    deliverables: [
      "Zero-judgment peer speaking circle",
      "Theatre Group & InspireTalk format templates",
      "Practice Studio tools shared with every student",
    ],
  },
  {
    code: "04 · Ongoing",
    title: "National Immersion",
    summary:
      "Unlock pan-India competitions, live corporate projects, R&D integration, and nominations for the University Immersion Program — New Delhi Edition.",
    deliverables: [
      "Campus Live Projects & Internship pipelines",
      "International Delegation Exposure",
      "University Immersion Program (New Delhi Edition)",
    ],
  },
];

export function CampusesTimelineSection() {
  const { openCollaborate } = useCollaborate();

  return (
    <ProcessTimeline
      indexNumber="02"
      indexLabel="Chapter Launch Timeline"
      title="From first inquiry to (national) campus chapter."
      description="A structured 4-stage onboarding cadence designed for college administrations, clubs, and student councils."
      steps={CAMPUS_STEPS}
      ctaLabel="Launch a Campus Chapter"
      onCtaClick={(step) =>
        openCollaborate("campus", {
          sourcePage: "campuses-timeline",
          selectedCircle: step.title,
        })
      }
    />
  );
}
