import React from "react";
import { SectionIndex } from "./SectionIndex";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  indexNumber?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  indexNumber = "01",
}: PageHeaderProps) {
  return (
    <section className="page-header-wipe border-b border-border-subtle bg-stone/50 py-16 md:py-20">
      <div className="mx-auto max-w-[var(--max-width)] px-4 sm:px-6 lg:px-8">
        <SectionIndex number={indexNumber} label={eyebrow} />
        <h1 className="text-display-section mt-3 max-w-3xl font-display text-ink">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
