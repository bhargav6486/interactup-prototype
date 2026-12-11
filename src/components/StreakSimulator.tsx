"use client";

import React, { useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "motion/react";
import { Flame } from "lucide-react";
import {
  EASE,
  SPRING,
  EyebrowReveal,
  TitleReveal,
  Scroll3DCard,
  SpotlightCard,
  RollingNumber,
  useIsDesktop,
} from "./PracticeMotion";

const MILESTONES = [
  {
    week: 1,
    tier: "First Step on Stage",
    unlock: "Core Student Community access & Weekend Fluency Sessions",
  },
  {
    week: 4,
    tier: "Consistent Speaker",
    unlock: "InspireTalk spotlight eligibility & peer feedback circles",
  },
  {
    week: 8,
    tier: "Field Contributor",
    unlock: "Live Projects eligibility (Mystery, Stock & Youth Research)",
  },
  {
    week: 12,
    tier: "Chapter & Immersion Ready",
    unlock: "Campus Chapter leadership & New Delhi Immersion track",
  },
];

const STACK_OFFSETS = [
  { x: 180, rotate: -6 },
  { x: 60, rotate: 3 },
  { x: -60, rotate: -3 },
  { x: -180, rotate: 6 },
];

export function StreakSimulator() {
  const reduced = useReducedMotion();
  const desktop = useIsDesktop();
  const [weeks, setWeeks] = useState(4);
  const [dragging, setDragging] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { once: false, amount: 0.15 });
  const gridInView = useInView(gridRef, { once: false, amount: 0.15 });

  const activeMilestone =
    [...MILESTONES].reverse().find((mItem) => weeks >= mItem.week) ?? MILESTONES[0];
  const fillPercent = ((weeks - 1) / 11) * 100;

  function handleMilestoneTilt(e: React.PointerEvent<HTMLDivElement>) {
    if (!desktop || reduced || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const rx = (((e.clientY - rect.top) / rect.height) - 0.5) * -12;
    const ry = (((e.clientX - rect.left) / rect.width) - 0.5) * 12;
    el.style.transform = `perspective(700px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
  }

  function resetMilestoneTilt(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.style.transform = "";
  }

  return (
    <Scroll3DCard id="streak-simulator" className="scroll-mt-28">
      <SpotlightCard className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
        <div ref={wrapRef}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <EyebrowReveal label="Streak reward simulator" className="text-forest" />
              <TitleReveal
                as="h2"
                text="See how weekly consistency compounds."
                className="mt-1 font-display text-2xl font-bold text-ink"
              />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stone px-3.5 py-1.5 text-xs font-semibold text-ink">
              <m.span
                key={weeks}
                initial={reduced ? false : { scale: 1.35 }}
                animate={{ scale: 1 }}
                transition={SPRING}
                className="inline-flex"
              >
                <Flame className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              </m.span>
              <RollingNumber value={weeks} /> {weeks === 1 ? "week" : "weeks"} streak
            </span>
          </div>

          <div className="mt-6">
            <label htmlFor="streak-weeks-range" className="block text-xs font-semibold text-ink-secondary">
              Simulate consecutive weeks of participation (1 to 12 weeks)
            </label>
            <div className="relative mt-4 flex h-6 items-center">
              <div className="h-2 w-full overflow-hidden rounded-full bg-stone">
                <m.div
                  className="h-full origin-left rounded-full bg-terracotta"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: inView ? fillPercent / 100 : 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                />
              </div>
              <m.div
                aria-hidden="true"
                animate={{ scale: dragging ? 1.25 : 1 }}
                transition={SPRING}
                className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface bg-terracotta"
                style={{ left: `${fillPercent}%` }}
              />
              <input
                id="streak-weeks-range"
                type="range"
                min={1}
                max={12}
                value={weeks}
                onPointerDown={() => setDragging(true)}
                onPointerUp={() => setDragging(false)}
                onPointerCancel={() => setDragging(false)}
                onChange={(e) => setWeeks(Number(e.target.value))}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
            </div>
            <div className="mt-1 flex justify-between text-xs text-ink-muted">
              <span>Week 1</span>
              <span>Week 4</span>
              <span>Week 8</span>
              <span>Week 12</span>
            </div>
          </div>

          <div
            ref={gridRef}
            className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
            style={desktop ? { perspective: "900px" } : undefined}
          >
            {MILESTONES.map((item, idx) => {
              const unlocked = weeks >= item.week;
              const current = activeMilestone.week === item.week;
              const stack = STACK_OFFSETS[idx] ?? { x: 0, rotate: 0 };

              return (
                <m.div
                  key={item.week}
                  initial={
                    reduced
                      ? { opacity: 0 }
                      : desktop
                        ? { x: stack.x, rotate: stack.rotate, opacity: 0.2 }
                        : { y: 20, opacity: 0 }
                  }
                  animate={
                    gridInView
                      ? { x: 0, y: 0, rotate: 0, opacity: unlocked ? 1 : 0.6 }
                      : reduced
                        ? { opacity: 0 }
                        : desktop
                          ? { x: stack.x, rotate: stack.rotate, opacity: 0.2 }
                          : { y: 20, opacity: 0 }
                  }
                  transition={{
                    duration: 0.55,
                    delay: gridInView ? idx * 0.07 : 0,
                    ease: EASE,
                  }}
                >
                  <m.div
                    onPointerMove={handleMilestoneTilt}
                    onPointerLeave={resetMilestoneTilt}
                    animate={
                      reduced
                        ? undefined
                        : { rotateY: unlocked ? 0 : 12 }
                    }
                    transition={SPRING}
                    className={`btn-shine relative h-full overflow-hidden rounded-[20px] border p-4 transition-colors duration-200 ${
                      current
                        ? "border-terracotta bg-ivory"
                        : unlocked
                          ? "border-forest/40 bg-forest/5"
                          : "border-border-subtle bg-stone/40"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-ink-muted">Week {item.week}+</span>
                      <svg
                        viewBox="0 0 20 20"
                        className={`h-4 w-4 ${unlocked ? "text-forest" : "text-ink-muted/40"}`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <circle cx="10" cy="10" r="8" />
                        <m.path
                          d="M6.5 10.2 L9 12.5 L13.8 7.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={false}
                          animate={{ pathLength: unlocked ? 1 : 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                        />
                      </svg>
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-ink">{item.tier}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{item.unlock}</p>
                  </m.div>
                </m.div>
              );
            })}
          </div>
        </div>
      </SpotlightCard>
    </Scroll3DCard>
  );
}
