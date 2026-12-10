"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const STATEMENT =
  "We believe leadership starts the moment a hesitant voice gets a safe stage. Across campuses, live projects, and peer circles, InteractUp turns practice into national confidence.";

const WORDS = STATEMENT.split(" ");

export function ScrollManifesto() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduced) return;

    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // 0 when top enters 85% viewport, 1 when center reaches 45% viewport
      const raw = (vh * 0.85 - rect.top) / (vh * 0.55);
      setProgress(Math.min(1, Math.max(0, raw)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [reduced]);

  const effectiveProgress = reduced ? 1 : progress;
  const activeWordFloat = effectiveProgress * (WORDS.length + 3);

  return (
    <section
      ref={sectionRef}
      aria-label="InteractUp Mission Statement"
      className="border-b border-border-subtle bg-ivory py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[var(--max-width)] px-4 sm:px-6 lg:px-8">
        <p className="max-w-4xl font-display text-2xl font-medium leading-[1.35] tracking-tight sm:text-4xl">
          {WORDS.map((word, idx) => {
            const blend = Math.min(1, Math.max(0, (activeWordFloat - idx) / 3));
            const opacity = 0.3 + blend * 0.7;
            return (
              <span
                key={`${word}-${idx}`}
                style={{ opacity }}
                className="text-ink transition-opacity duration-300"
              >
                {word}
                {idx < WORDS.length - 1 ? " " : ""}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
