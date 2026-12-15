import React from "react";
import Link from "next/link";
import { PARTNER_FAQ } from "@/data/partners";
import { FaqAccordion, type FaqItem } from "./FaqAccordion";
import { serializeJsonLd } from "@/lib/json-ld";

const ITEMS: FaqItem[] = PARTNER_FAQ.map((entry) => ({
  question: entry.question,
  answer: entry.link ? (
    <>
      {entry.answer}{" "}
      <Link href={entry.link.href} className="font-semibold text-terracotta underline">
        {entry.link.label}
      </Link>
      .
    </>
  ) : (
    entry.answer
  ),
}));

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PARTNER_FAQ.map((entry) => ({
    "@type": "Question",
    name: entry.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: entry.link ? `${entry.answer} ${entry.link.label}: ${entry.link.href}` : entry.answer,
    },
  })),
};

export function PartnersFaq() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(FAQ_SCHEMA) }}
      />
      <FaqAccordion title="Partner questions, answered." items={ITEMS} />
    </div>
  );
}
