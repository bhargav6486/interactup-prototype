"use client";

import React, { useRef } from "react";
import {
  m,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  type MotionValue,
} from "motion/react";
import { SectionIndex } from "./SectionIndex";

const STATEMENT =
  "We believe leadership starts the moment a hesitant voice gets a safe stage. Across campuses, live projects, and peer circles, InteractUp turns practice into national confidence.";

const WORDS = STATEMENT.split(" ");

function ManifestoWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / (total + 3);
  const end = Math.min(1, (index + 3) / (total + 3));
  const opacity = useTransform(progress, [start, end], [0.25, 1]);

  return (
    <m.span style={{ opacity }} className="text-ink">
      {word}
      {index < total - 1 ? " " : ""}
    </m.span>
  );
}

/**
 * Scroll-scrubbed reversible word-by-word manifesto using useScroll + useSpring.
 * GPU-only opacity property.
 */
export function ScrollManifesto() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.88", "center 0.42"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 30,
    mass: 0.25,
  });

  return (
    <section
      ref={sectionRef}
      aria-label="InteractUp Mission Statement"
      className="border-b border-border-subtle/70 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[var(--max-width)] px-4 sm:px-6 lg:px-8">
        <SectionIndex number="02" label="Manifesto" className="mb-5" />
        <p className="max-w-4xl font-display text-2xl font-medium leading-[1.3] tracking-tight sm:text-4xl">
          {reduced
            ? STATEMENT
            : WORDS.map((word, idx) => (
                <ManifestoWord
                  key={`${word}-${idx}`}
                  word={word}
                  index={idx}
                  total={WORDS.length}
                  progress={smoothProgress}
                />
              ))}
        </p>
      </div>
    </section>
  );
}
