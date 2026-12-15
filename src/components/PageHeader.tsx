import React from "react";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  indexNumber?: string;
}

export function PageHeader({
  title,
  description,
}: PageHeaderProps) {
  return (
    <section className="page-header-wipe border-b border-border-subtle bg-stone/50 pb-16 pt-28 md:pb-20 md:pt-32">
      <div className="hero-stagger mx-auto max-w-[var(--max-width)] px-4 sm:px-6 lg:px-8">
        <h1 className="hero-rise text-display-section max-w-3xl font-display text-ink">
          {title}
        </h1>
        <p className="hero-rise mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
