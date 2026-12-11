import React from "react";

interface SectionIndexProps {
  number: string;
  label: string;
  tone?: "light" | "dark";
  animateOnLoad?: boolean;
  className?: string;
}

/**
 * Editorial numbered chapter index: `(01) — Mission` with slide-in and short line draw.
 */
export function SectionIndex({
  number,
  label,
  tone = "light",
  animateOnLoad = false,
  className = "",
}: SectionIndexProps) {
  const textColor = tone === "dark" ? "text-muted-dark" : "text-ink-muted";
  const accentColor = tone === "dark" ? "text-accent-dark" : "text-terracotta";
  const lineBg = tone === "dark" ? "bg-muted-dark/50" : "bg-terracotta/60";

  return (
    <p
      className={`${
        animateOnLoad ? "load-rise" : "eyebrow-slide"
      } inline-flex items-center gap-2 text-xs font-semibold tracking-[0.04em] tabular-nums ${textColor} ${className}`}
    >
      <span className={accentColor}>({number})</span>
      <span
        aria-hidden="true"
        className={`${animateOnLoad ? "" : "line-draw"} inline-block h-[1.5px] w-5 ${lineBg}`}
      />
      <span>{label}</span>
    </p>
  );
}
