"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

interface CountUpMetricProps {
  value: string;
}

/**
 * Counts up numeric metrics (e.g. "6,000+", "45+", "13", "100%") smoothly on mount.
 * Respects prefers-reduced-motion by rendering the final value immediately.
 */
export function CountUpMetric({ value }: CountUpMetricProps) {
  const reduced = useReducedMotion();
  const match = value.match(/^([\d,]+)(.*)$/);
  const targetNum = match ? parseInt(match[1].replace(/,/g, ""), 10) : 0;
  const suffix = match ? match[2] : "";
  const hasComma = match ? match[1].includes(",") : false;

  const [display, setDisplay] = useState(value);
  const startedRef = useRef(false);

  useEffect(() => {
    if (reduced || !match || startedRef.current) return;
    startedRef.current = true;

    const duration = 1100;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(targetNum * eased);
      const formatted = hasComma ? current.toLocaleString("en-IN") : String(current);
      setDisplay(`${formatted}${suffix}`);
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, match, targetNum, suffix, hasComma]);

  return <span className="tabular-nums">{reduced ? value : display}</span>;
}
