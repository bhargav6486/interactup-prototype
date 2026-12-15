import React from "react";

/**
 * Thin top scroll progress indicator driven by CSS `animation-timeline: scroll(root)`.
 */
export function ScrollProgressBar() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5"
    >
      <div className="scroll-progress-bar h-full w-full bg-[var(--ink)]" />
    </div>
  );
}
