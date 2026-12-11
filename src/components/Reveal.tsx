import React from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Lightweight Server-compatible wrapper. Uses CSS hover/scroll utilities rather than JS listeners.
 */
export function Reveal({ children, className = "" }: RevealProps) {
  return <div className={className}>{children}</div>;
}
