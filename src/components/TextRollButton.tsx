import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface TextRollButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "terracotta" | "stage";
  className?: string;
}

/**
 * Editorial CTA with vertical text-roll and rotating arrow circle on hover.
 */
export function TextRollButton({
  label,
  href,
  onClick,
  variant = "terracotta",
  className = "",
}: TextRollButtonProps) {
  const bg =
    variant === "terracotta"
      ? "bg-terracotta hover:bg-terracotta-hover text-surface"
      : "bg-stage hover:bg-ink-secondary text-ivory";

  const arrowColor = variant === "terracotta" ? "text-terracotta" : "text-ink";

  const inner = (
    <>
      <span className="relative block h-5 overflow-hidden leading-5">
        <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-1/2">
          <span className="block h-5 leading-5">{label}</span>
          <span className="block h-5 leading-5" aria-hidden="true">
            {label}
          </span>
        </span>
      </span>
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45 ${arrowColor}`}
        aria-hidden="true"
      >
        <ArrowRight className="h-3.5 w-3.5" />
      </span>
    </>
  );

  const baseClass = `group inline-flex items-center gap-3 rounded-full pl-5 pr-2 py-2 text-sm font-semibold transition-colors duration-300 ${bg} ${className}`;

  if (href) {
    return (
      <Link href={href} className={baseClass}>
        {inner}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {inner}
    </button>
  );
}
