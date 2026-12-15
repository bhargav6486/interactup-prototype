import React from "react";

interface BrandMarkProps {
  className?: string;
  showWordmark?: boolean;
  /** Hide the wordmark on narrow layouts where the navigation needs the room. */
  responsiveWordmark?: boolean;
}

/**
 * Vector brand mark derived from InteractUp's official lectern-and-speech-bubble logo.
 */
export function BrandMark({
  className = "h-8 w-auto",
  showWordmark = true,
  responsiveWordmark = false,
}: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Subtle acoustic ring */}
        <circle cx="18" cy="18" r="16.5" stroke="var(--border-subtle)" strokeWidth="1.2" />
        {/* Speech bubble */}
        <path
          d="M11 11.5C11 9.567 12.79 8 15 8H24C26.21 8 28 9.567 28 11.5V16.5C28 18.433 26.21 20 24 20H17.5L13.5 23V20H15C12.79 20 11 18.433 11 16.5V11.5Z"
          stroke="var(--ink-primary)"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <circle cx="16.5" cy="14" r="1.1" fill="var(--accent-terracotta)" />
        <circle cx="19.5" cy="14" r="1.1" fill="var(--ink-primary)" />
        <circle cx="22.5" cy="14" r="1.1" fill="var(--ink-primary)" />
        {/* Podium / Lectern forming the "I" */}
        <path
          d="M7 22H12.5L11.5 24.5H8L7 22Z"
          fill="var(--ink-primary)"
        />
        <rect x="9" y="24.5" width="1.5" height="5" fill="var(--ink-primary)" />
        <rect x="7" y="29.5" width="5.5" height="1.5" rx="0.5" fill="var(--ink-primary)" />
        <path
          d="M9.75 22L8 19.5"
          stroke="var(--accent-terracotta)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="7.7" cy="19.2" r="1" fill="var(--accent-terracotta)" />
      </svg>
      {showWordmark && (
        <span
          className={`font-display text-xl font-bold tracking-tight text-ink ${
            responsiveWordmark ? "inline max-[359px]:hidden md:hidden lg:inline" : ""
          }`}
        >
          Interact<span className="text-terracotta">Up</span>
        </span>
      )}
    </span>
  );
}
