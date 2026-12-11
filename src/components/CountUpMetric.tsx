"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

interface CountUpMetricProps {
  value: string;
}

/**
 * Reversible count-up metric: animates when entering viewport and resets cleanly
 * when scrolled away, while preserving `tabular-nums` so layout width never shifts.
 */
export function CountUpMetric({ value }: CountUpMetricProps) {
  const reduced = useReducedMotion();
  const spanRef = useRef<HTMLSpanElement | null>(null);

  const parsed = useMemo(() => {
    const match = value.match(/^([\d,]+)(.*)$/);
    if (!match) return null;
    return {
      targetNum: parseInt(match[1].replace(/,/g, ""), 10),
      suffix: match[2],
      hasComma: match[1].includes(","),
    };
  }, [value]);

  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = spanRef.current;
    if (reduced || !parsed || !el) return;

    const { targetNum, suffix, hasComma } = parsed;
    let raf = 0;
    let isInView = false;

    const runCountUp = () => {
      cancelAnimationFrame(raf);
      const duration = 450;
      const start = performance.now();

      const tick = (now: number) => {
        if (!isInView) return;
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(targetNum * eased);
        const formatted = hasComma ? current.toLocaleString("en-IN") : String(current);
        setDisplay(`${formatted}${suffix}`);
        if (t < 1) {
          raf = requestAnimationFrame(tick);
        }
      };

      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        if (entry.isIntersecting && !isInView) {
          isInView = true;
          runCountUp();
        } else if (!entry.isIntersecting && isInView) {
          isInView = false;
          cancelAnimationFrame(raf);
          setDisplay(`0${suffix}`);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduced, parsed]);

  return (
    <span ref={spanRef} className="tabular-nums">
      {reduced ? value : display}
    </span>
  );
}
