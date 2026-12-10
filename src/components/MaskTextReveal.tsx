"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

interface MaskTextRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
}

/**
 * Editorial stage-curtain text reveal. Always visible (opacity 1) so headlines never disappear.
 */
export function MaskTextReveal({
  text,
  className = "",
  as = "h1",
}: MaskTextRevealProps) {
  const reduced = useReducedMotion();
  const Tag = as;

  if (reduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  const words = text.split(" ");

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "85%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.85,
              delay: Math.min(idx * 0.085, 0.55),
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
