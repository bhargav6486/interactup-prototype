"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { CHAPTER_BENEFITS } from "@/data/campuses";

export function BenefitNavigator() {
  const [selectedId, setSelectedId] = useState(CHAPTER_BENEFITS[0].id);
  const selected =
    CHAPTER_BENEFITS.find((b) => b.id === selectedId) ?? CHAPTER_BENEFITS[0];

  return (
    <div>
      {/* Desktop Split Navigator */}
      <div className="hidden gap-6 md:grid md:grid-cols-12">
        <div
          className="space-y-2 md:col-span-5"
          role="tablist"
          aria-label="Campus Chapter Benefits"
          aria-orientation="vertical"
        >
          {CHAPTER_BENEFITS.map((benefit, idx) => {
            const active = benefit.id === selectedId;
            return (
              <button
                key={benefit.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(benefit.id)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                  active
                    ? "border-stage bg-stage text-on-dark"
                    : "border-border-subtle bg-surface text-ink hover:bg-stone/70"
                }`}
              >
                <span className="text-sm font-semibold">
                  {String(idx + 1).padStart(2, "0")}. {benefit.title}
                </span>
                <span
                  className={`shrink-0 text-xs ${
                    active ? "text-accent-dark" : "text-ink-muted"
                  }`}
                >
                  {benefit.category}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-8 md:col-span-7"
        >
          <div>
            <p className="text-xs font-semibold text-terracotta">{selected.category}</p>
            <h3 className="mt-2 font-display text-3xl font-bold text-ink">
              {selected.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              {selected.description}
            </p>
          </div>
          <p className="mt-8 border-t border-border-subtle pt-4 text-xs text-ink-muted">
            Open to Engineering, Medical, Law, Management, Commerce, and Arts institutions.
          </p>
        </div>
      </div>

      {/* Mobile Accordion */}
      <div className="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-surface md:hidden">
        {CHAPTER_BENEFITS.map((benefit, idx) => {
          const open = benefit.id === selectedId;
          return (
            <div key={benefit.id} className="px-4 py-3.5">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setSelectedId(open ? "" : benefit.id)}
                className="flex w-full items-center justify-between gap-3 text-left"
              >
                <div>
                  <span className="block text-xs font-medium text-terracotta">
                    {benefit.category}
                  </span>
                  <span className="mt-0.5 block text-sm font-bold text-ink">
                    {String(idx + 1).padStart(2, "0")}. {benefit.title}
                  </span>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                    open ? "rotate-180 text-terracotta" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {open && (
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {benefit.description}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
