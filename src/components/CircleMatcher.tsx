"use client";

import React, { useRef, useState } from "react";
import { m, AnimatePresence, useInView, useReducedMotion } from "motion/react";
import { Compass, ArrowRight, RotateCcw } from "lucide-react";
import { useCollaborate } from "./SiteShell";
import {
  EASE,
  SPRING,
  EyebrowReveal,
  TitleReveal,
  Scroll3DCard,
  SpotlightCard,
  MotionButton,
  useIsDesktop,
} from "./PracticeMotion";

const PROFILES = [
  { id: "student", label: "College Student (any stream)" },
  { id: "pro", label: "Working Professional" },
  { id: "founder", label: "Aspiring Founder / Builder" },
] as const;

const PRIORITIES = [
  { id: "speaking", label: "Overcoming stage fear & fluency" },
  { id: "projects", label: "Live corporate audits & career proof" },
  { id: "branding", label: "LinkedIn presence & leadership" },
  { id: "ventures", label: "Startup ideation & deep thinking" },
] as const;

const COMMITMENTS = [
  { id: "light", label: "1–2 hours / week (Weekend Sessions)" },
  { id: "medium", label: "3–4 hours / week (Circles + Projects)" },
  { id: "high", label: "5+ hours / week (Chapter / Core Lead)" },
] as const;

interface MatchResult {
  primary: string;
  secondary: string[];
  reason: string;
}

function computeMatch(profile: string, priority: string, commitment: string): MatchResult {
  if (priority === "speaking") {
    return {
      primary: "Fluency & Weekend Sessions",
      secondary: ["InspireTalk", "Theatre Group", "Core Student Community"],
      reason:
        commitment === "light"
          ? "Low-pressure weekend speaking reps paired with Theatre Group stagecraft."
          : "Combine weekly Fluency Sessions with InspireTalk stage appearances.",
    };
  }
  if (priority === "projects") {
    return {
      primary: "Live Projects",
      secondary:
        profile === "pro"
          ? ["InteractUp Professionals", "LinkedIn Personal Branding"]
          : ["Core Student Community", "InteractUp International"],
      reason:
        "Hands-on Mystery Audits, Stock Audits, and Pan-India Youth Research for verifiable execution.",
    };
  }
  if (priority === "branding") {
    return {
      primary: "LinkedIn Personal Branding",
      secondary: ["Connect Circle", "InteractUp Professionals"],
      reason:
        "Turn your weekly projects and speaking milestones into a credible public portfolio.",
    };
  }
  return {
    primary: "Start-Up Group",
    secondary: ["Blueprint Syndicate", "Mind Nutrients", "InteractUp Social"],
    reason:
      "Test startup ideas, find co-founders, and join invite-only Mind Nutrients reflection circles.",
  };
}

export function CircleMatcher() {
  const reduced = useReducedMotion();
  const desktop = useIsDesktop();
  const [profile, setProfile] = useState<string>("student");
  const [priority, setPriority] = useState<string>("speaking");
  const [commitment, setCommitment] = useState<string>("light");
  const [resetCount, setResetCount] = useState(0);
  const { openCollaborate } = useCollaborate();

  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { once: false, amount: 0.15 });
  const match = computeMatch(profile, priority, commitment);

  const questions = [
    {
      id: "q1",
      layoutId: "matcher-q1",
      title: "1. What is your current profile?",
      options: PROFILES,
      value: profile,
      onChange: setProfile,
    },
    {
      id: "q2",
      layoutId: "matcher-q2",
      title: "2. What is your highest upskilling priority?",
      options: PRIORITIES,
      value: priority,
      onChange: setPriority,
    },
    {
      id: "q3",
      layoutId: "matcher-q3",
      title: "3. What is your weekly commitment?",
      options: COMMITMENTS,
      value: commitment,
      onChange: setCommitment,
    },
  ];

  return (
    <Scroll3DCard id="circle-matcher" className="scroll-mt-28">
      <SpotlightCard className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
        <div ref={wrapRef}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
            <div>
              <EyebrowReveal label="Find your perfect circle" className="text-terracotta" />
              <TitleReveal
                as="h2"
                text="3-question initiative matcher."
                className="mt-1 font-display text-2xl font-bold text-ink"
              />
            </div>
            <MotionButton
              type="button"
              onClick={() => {
                setProfile("student");
                setPriority("speaking");
                setCommitment("light");
                setResetCount((c) => c + 1);
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-border-subtle bg-ivory px-4 py-1.5 text-xs font-semibold text-ink hover:bg-stone"
            >
              <m.span
                key={resetCount}
                initial={reduced ? false : { rotate: 0 }}
                animate={reduced ? undefined : { rotate: resetCount > 0 ? -360 : 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="inline-flex"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </m.span>
              Reset
            </MotionButton>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              {questions.map((q, qIdx) => (
                <m.div
                  key={q.id}
                  initial={reduced ? { opacity: 0 } : { y: 16, opacity: 0 }}
                  animate={
                    inView
                      ? { y: 0, opacity: 1 }
                      : reduced
                        ? { opacity: 0 }
                        : { y: 16, opacity: 0 }
                  }
                  transition={{ duration: 0.45, delay: inView ? qIdx * 0.08 : 0, ease: EASE }}
                >
                  <p className="text-xs font-semibold text-ink-secondary">{q.title}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {q.options.map((item, optIdx) => {
                      const active = q.value === item.id;
                      return (
                        <m.button
                          key={item.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => q.onChange(item.id)}
                          initial={reduced ? { opacity: 0 } : { scale: 0.85, y: 20, opacity: 0 }}
                          animate={
                            inView
                              ? { scale: 1, y: 0, opacity: 1 }
                              : reduced
                                ? { opacity: 0 }
                                : { scale: 0.85, y: 20, opacity: 0 }
                          }
                          transition={{
                            ...SPRING,
                            delay: inView ? qIdx * 0.06 + optIdx * 0.07 : 0,
                          }}
                          whileTap={reduced ? undefined : { scale: 0.96 }}
                          className={`relative min-h-[44px] rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                            active ? "text-ivory" : "border border-border-subtle bg-ivory text-ink hover:bg-stone"
                          }`}
                        >
                          {active && (
                            <m.span
                              layoutId={q.layoutId}
                              transition={reduced ? { duration: 0 } : SPRING}
                              className="absolute inset-0 rounded-full bg-stage"
                            />
                          )}
                          <span className="relative z-10">{item.label}</span>
                        </m.button>
                      );
                    })}
                  </div>
                </m.div>
              ))}
            </div>

            {/* Curated Match Output */}
            <div className="lg:col-span-5" style={desktop ? { perspective: "900px" } : undefined}>
              <AnimatePresence mode="wait">
                <m.div
                  key={match.primary}
                  initial={
                    reduced
                      ? { opacity: 0 }
                      : desktop
                        ? { clipPath: "inset(0 0 100% 0 round 20px)", rotateX: 16, opacity: 0 }
                        : { y: 14, opacity: 0 }
                  }
                  animate={
                    inView
                      ? reduced
                        ? { opacity: 1 }
                        : desktop
                          ? { clipPath: "inset(0 0 0% 0 round 20px)", rotateX: 0, opacity: 1 }
                          : { y: 0, opacity: 1 }
                      : reduced
                        ? { opacity: 0 }
                        : desktop
                          ? { clipPath: "inset(0 0 100% 0 round 20px)", rotateX: 16, opacity: 0 }
                          : { y: 14, opacity: 0 }
                  }
                  exit={
                    reduced
                      ? { opacity: 0 }
                      : desktop
                        ? { rotateX: -14, opacity: 0 }
                        : { y: -10, opacity: 0 }
                  }
                  transition={{ duration: 0.35, ease: EASE }}
                  className="flex h-full flex-col justify-between rounded-[20px] border border-border-subtle bg-ivory p-6"
                >
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest">
                      <m.span
                        initial={reduced ? false : { rotate: -180, scale: 0.6 }}
                        animate={{ rotate: 0, scale: 1 }}
                        transition={SPRING}
                        className="inline-flex"
                      >
                        <Compass className="h-4 w-4" aria-hidden="true" />
                      </m.span>
                      Recommended Primary Circle
                    </div>
                    <TitleReveal
                      as="h3"
                      text={match.primary}
                      immediate
                      className="mt-2 font-display text-2xl font-bold text-ink"
                    />
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {match.reason}
                    </p>

                    <p className="mt-4 text-xs font-medium text-ink-muted">Also fits your path:</p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {match.secondary.map((s, idx) => (
                        <m.li
                          key={s}
                          initial={reduced ? { opacity: 0 } : { scale: 0.9, y: 10, opacity: 0 }}
                          animate={{ scale: 1, y: 0, opacity: 1 }}
                          transition={{ duration: 0.3, delay: 0.1 + idx * 0.06, ease: EASE }}
                          className="rounded-full border border-border-subtle bg-surface px-2.5 py-1 text-xs font-medium text-ink"
                        >
                          {s}
                        </m.li>
                      ))}
                    </ul>
                  </div>

                  <m.div
                    initial={reduced ? { opacity: 0 } : { y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.35, delay: 0.22, ease: EASE }}
                  >
                    <MotionButton
                      magnetic
                      type="button"
                      onClick={() =>
                        openCollaborate("member", {
                          sourcePage: "circle-matcher",
                          selectedCircle: match.primary,
                        })
                      }
                      className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-terracotta px-4 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-terracotta-hover"
                    >
                      Join {match.primary}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </MotionButton>
                  </m.div>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </Scroll3DCard>
  );
}
