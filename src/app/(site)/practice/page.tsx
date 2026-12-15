import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ImpromptuChallenge } from "@/components/ImpromptuChallenge";
import { CircleMatcher } from "@/components/CircleMatcher";
import { StreakSimulator } from "@/components/StreakSimulator";
import { LinkedInPostStudio } from "@/components/LinkedInPostStudio";
import { PracticeLiveStrip } from "@/components/PracticeLiveStrip";
import { FaqAccordion, type FaqItem } from "@/components/FaqAccordion";
import { serializeJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "Practice Studio",
  description:
    "Private, no-microphone practice tools for students: 30-second impromptu challenge, circle matcher, streak simulator, and LinkedIn post studio.",
  alternates: {
    canonical: "/practice",
  },
  openGraph: {
    title: "Practice Studio | InteractUp",
    description:
      "Private, no-microphone practice tools for students: deliberate reps, honest reflection.",
    url: "/practice",
    type: "website",
  },
};

const PRACTICE_FAQS: FaqItem[] = [
  {
    question: "How can I practice public speaking online for free on InteractUp?",
    answer:
      "Start with the 30-second impromptu challenge on this page, then join weekly Fluency batches, Turncoat debates, extempore battles, and InteractUp International meets, all at no cost.",
  },
  {
    question: "Can students and working professionals anywhere in the world join?",
    answer:
      "Yes. Alongside 45+ campus chapters across India, InteractUp International hosts online monthly global meets and open speaking cohorts across time zones.",
  },
  {
    question: "How does InteractUp help overcome stage fear?",
    answer:
      "Supportive peer-led Connect Circles and progressive live speaking rounds (JAM, Debate, Mock Press, Storytelling, Theatre) help hesitant speakers build stage presence step by step.",
  },
];

export default function PracticePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PRACTICE_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />
      <PageHeader
        eyebrow="Practice Studio"
        title="Build speaking clarity through structured, zero-judgment practice."
        description="Private, no-microphone practice tools for students: deliberate reps, honest reflection."
      />
      <section className="mx-auto max-w-[var(--max-width)] space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        <ImpromptuChallenge />
        <CircleMatcher />
        <StreakSimulator />
        <LinkedInPostStudio />
        <PracticeLiveStrip />
        <FaqAccordion title="Frequently Asked Questions" items={PRACTICE_FAQS} />
      </section>
    </>
  );
}
