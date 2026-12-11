"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faq";
import { SectionIndex } from "./SectionIndex";

interface FaqSectionProps {
  items: FaqItem[];
  indexNumber?: string;
}

export function FaqSection({ items, indexNumber = "07" }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section
      aria-labelledby="faq-section-heading"
      className="section-clip mx-auto max-w-[var(--max-width)] px-4 py-16 sm:px-6 md:py-24 lg:px-8"
    >
      <SectionIndex number={indexNumber} label="Frequently Asked Questions" />
      <h2 id="faq-section-heading" className="text-display-section mt-3 font-display text-ink">
        Quick answers before you jump in.
      </h2>

      <div className="mt-8 space-y-3">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="glass rounded-[20px]">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left font-display text-lg font-semibold text-ink"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-terracotta transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              {isOpen && (
                <div
                  id={`faq-panel-${item.id}`}
                  className="border-t border-border-subtle/70 px-6 pb-5 pt-3 text-base leading-relaxed text-ink-secondary"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
