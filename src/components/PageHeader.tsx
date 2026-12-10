import React from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="border-b border-border-subtle bg-stone/50 py-14 sm:py-16">
      <div className="mx-auto max-w-[var(--max-width)] px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-terracotta">
          {eyebrow}
        </p>
        <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
