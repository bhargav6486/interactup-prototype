"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { m, AnimatePresence, useInView, useReducedMotion } from "motion/react";
import {
  Play,
  Pause,
  RotateCcw,
  Shuffle,
  Copy,
  Check,
  MicOff,
  Flame,
  Download,
} from "lucide-react";
import { IMPROMPTU_TOPICS } from "@/data/topics";
import {
  EASE,
  SPRING,
  EyebrowReveal,
  TitleReveal,
  Scroll3DCard,
  SpotlightCard,
  MotionButton,
  RollingNumber,
  useIsDesktop,
} from "./PracticeMotion";

const DURATION_SECONDS = 30;
const RING_RADIUS = 54;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const STREAK_STORAGE_KEY = "interactup_daily_streak_v1";

const REFLECTION_QUESTIONS = [
  {
    id: "opening",
    label: "I started with a clear opening point instead of apologizing or stalling.",
    tip: "Start your next round with one concrete observation or question in the first 3 seconds.",
  },
  {
    id: "pacing",
    label: "I paused intentionally between ideas instead of rushing.",
    tip: "Try taking one full breath after every two sentences—audiences hear clarity, not speed.",
  },
  {
    id: "example",
    label: "I backed up my point with at least one real example or story.",
    tip: "Anchor abstract opinions with a quick campus, project, or personal example.",
  },
  {
    id: "closing",
    label: "I landed a crisp closing sentence before the 30 seconds ended.",
    tip: "Keep your final 5 seconds for a single summary line so your ending feels deliberate.",
  },
] as const;

function getIstDateKey(date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function getDailyTopicIndex(istDateKey: string): number {
  let hash = 0;
  for (let i = 0; i < istDateKey.length; i++) {
    hash = (hash * 31 + istDateKey.charCodeAt(i)) >>> 0;
  }
  return hash % IMPROMPTU_TOPICS.length;
}

function readStreak(): { count: number; lastDate: string | null } {
  try {
    const raw = window.localStorage.getItem(STREAK_STORAGE_KEY);
    if (!raw) return { count: 0, lastDate: null };
    const parsed = JSON.parse(raw) as { count?: number; lastDate?: string | null };
    return {
      count: typeof parsed.count === "number" ? parsed.count : 0,
      lastDate: typeof parsed.lastDate === "string" ? parsed.lastDate : null,
    };
  } catch {
    return { count: 0, lastDate: null };
  }
}

function recordTodayCompletion(): number {
  const today = getIstDateKey();
  const yesterday = getIstDateKey(new Date(Date.now() - 86_400_000));
  const current = readStreak();

  if (current.lastDate === today) {
    return current.count;
  }
  const nextCount = current.lastDate === yesterday ? current.count + 1 : 1;
  try {
    window.localStorage.setItem(
      STREAK_STORAGE_KEY,
      JSON.stringify({ count: nextCount, lastDate: today })
    );
  } catch {
    // Ignore storage quota errors
  }
  return nextCount;
}

function subscribeStreak(cb: () => void) {
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
}

const emptySubscribe = () => () => {};

export function ImpromptuChallenge() {
  const reduced = useReducedMotion();
  const desktop = useIsDesktop();
  const istToday = useSyncExternalStore(emptySubscribe, () => getIstDateKey(), () => "2026-01-01");
  const dailyIndex = getDailyTopicIndex(istToday);

  const [manualTopicIndex, setManualTopicIndex] = useState<number | null>(null);
  const topicIndex = manualTopicIndex ?? dailyIndex;
  const [shuffleCount, setShuffleCount] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(DURATION_SECONDS);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const storedStreak = useSyncExternalStore(
    subscribeStreak,
    () => readStreak().count,
    () => 0
  );
  const [sessionStreak, setSessionStreak] = useState<number | null>(null);
  const streakCount = sessionStreak ?? storedStreak;

  const cardRef = useRef<HTMLDivElement>(null);
  const checklistRef = useRef<HTMLFieldSetElement>(null);
  const cardInView = useInView(cardRef, { once: false, amount: 0.15 });
  const checklistInView = useInView(checklistRef, { once: false, amount: 0.15 });
  const hasCheckedAny = Object.values(checkedIds).some(Boolean);

  const topic = IMPROMPTU_TOPICS[topicIndex];
  const isDailyTopic = topicIndex === dailyIndex;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setFinished(true);
          setSessionStreak(recordTodayCompletion());
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  function drawNewTopic() {
    const next = (topicIndex + 1 + Math.floor(Math.random() * 5)) % IMPROMPTU_TOPICS.length;
    setManualTopicIndex(next);
    setShuffleCount((c) => c + 1);
    setSecondsLeft(DURATION_SECONDS);
    setRunning(false);
    setFinished(false);
    setCheckedIds({});
    setCopied(false);
  }

  function handleReset() {
    setRunning(false);
    setSecondsLeft(DURATION_SECONDS);
    setFinished(false);
    setCheckedIds({});
    setCopied(false);
  }

  function toggleChecklist(id: string) {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const progress = secondsLeft / DURATION_SECONDS;
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);
  const checkedCount = REFLECTION_QUESTIONS.filter((q) => checkedIds[q.id]).length;
  const uncheckedTips = REFLECTION_QUESTIONS.filter((q) => !checkedIds[q.id]);

  async function copySummary() {
    const summary = [
      `InteractUp 30-Sec Impromptu Practice (${istToday} IST)`,
      `Topic (${topic.category}): "${topic.prompt}"`,
      `Self-Reflection: ${checkedCount}/${REFLECTION_QUESTIONS.length} habits checked`,
      `Streak: ${streakCount} day${streakCount === 1 ? "" : "s"}`,
      uncheckedTips.length > 0
        ? `Next focus: ${uncheckedTips[0].tip}`
        : `All 4 speaking habits checked—ready for the next round!`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  function downloadResultCard() {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 640;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#FAF8F5";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#E5DFD5";
    ctx.lineWidth = 8;
    ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

    ctx.fillStyle = "#C2410C";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("INTERACTUP · DAILY 30-SEC IMPROMPTU", 64, 96);

    ctx.fillStyle = "#0F5132";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText(`${istToday} IST  ·  Streak: ${streakCount} day${streakCount === 1 ? "" : "s"}`, 64, 138);

    ctx.fillStyle = "#111827";
    ctx.font = "bold 38px Georgia, serif";
    const words = `"${topic.prompt}"`.split(" ");
    let line = "";
    let y = 230;
    for (const word of words) {
      const testLine = line ? `${line} ${word}` : word;
      if (ctx.measureText(testLine).width > 940) {
        ctx.fillText(line, 64, y);
        line = word;
        y += 50;
      } else {
        line = testLine;
      }
    }
    if (line) ctx.fillText(line, 64, y);

    ctx.fillStyle = "#374151";
    ctx.font = "600 24px sans-serif";
    ctx.fillText(
      `Self-Reflection: ${checkedCount}/${REFLECTION_QUESTIONS.length} habits checked`,
      64,
      535
    );
    ctx.fillStyle = "#4B5563";
    ctx.font = "20px sans-serif";
    ctx.fillText("100% Free & Privacy-First Practice Studio · interactup.in/practice", 64, 575);

    const link = document.createElement("a");
    link.download = `interactup-practice-${istToday}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  const quoteWords = topic.prompt.split(" ");

  return (
    <Scroll3DCard id="daily-impromptu" className="scroll-mt-28">
      <SpotlightCard className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
        <div ref={cardRef}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
            <div>
              <EyebrowReveal label="Daily 30-second impromptu" className="text-terracotta" />
              <TitleReveal
                as="h2"
                text="Speak out loud to yourself, then reflect honestly."
                className="mt-1 font-display text-2xl font-bold text-ink"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <m.span
                initial={reduced ? { opacity: 0 } : { scale: 0.85, opacity: 0 }}
                animate={cardInView ? { scale: 1, opacity: 1 } : { scale: 0.85, opacity: 0 }}
                transition={SPRING}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-ivory px-3 py-1.5 text-xs font-semibold tabular-nums text-ink"
              >
                <m.span
                  animate={
                    cardInView && !reduced
                      ? { scale: [1, 1.3, 0.92, 1.15, 1] }
                      : { scale: 1 }
                  }
                  transition={{ duration: 0.65, delay: 0.25 }}
                  className="inline-flex"
                >
                  <Flame className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                </m.span>
                <RollingNumber value={streakCount} /> day{streakCount === 1 ? "" : "s"} streak
              </m.span>

              <m.span
                initial={reduced ? { opacity: 0 } : { x: 16, opacity: 0 }}
                animate={cardInView ? { x: 0, opacity: 1 } : { x: 16, opacity: 0 }}
                transition={{ duration: 0.45, delay: 0.1, ease: EASE }}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-ivory px-3 py-1.5 text-xs font-medium text-ink-muted"
              >
                <m.span
                  animate={
                    cardInView && !reduced
                      ? { rotate: [0, -14, 14, -8, 0] }
                      : { rotate: 0 }
                  }
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="inline-flex"
                >
                  <MicOff className="h-3.5 w-3.5" aria-hidden="true" />
                </m.span>
                No mic used
              </m.span>
            </div>
          </div>

          {/* Topic Card with clip-path wipe & blurred word reveal */}
          <m.div
            initial={reduced ? { opacity: 0 } : { clipPath: "inset(0 100% 0 0 round 20px)", opacity: 0.6 }}
            animate={
              cardInView
                ? { clipPath: "inset(0 0% 0 0 round 20px)", opacity: 1 }
                : reduced
                  ? { opacity: 0 }
                  : { clipPath: "inset(0 100% 0 0 round 20px)", opacity: 0.6 }
            }
            transition={{ duration: 0.55, ease: EASE }}
            className="mt-6 rounded-[20px] border border-border-subtle bg-ivory p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-stone px-3 py-1 text-xs font-semibold text-forest">
                  {isDailyTopic ? `Today's Topic (${istToday} IST)` : topic.category}
                </span>
                <span className="text-xs font-medium text-ink-muted">
                  #<RollingNumber value={topic.id} /> of {IMPROMPTU_TOPICS.length}
                </span>
              </div>
              <MotionButton
                type="button"
                onClick={drawNewTopic}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-stone"
              >
                <m.span
                  key={shuffleCount}
                  initial={reduced ? false : { rotate: 0 }}
                  animate={reduced ? undefined : { rotate: shuffleCount > 0 ? 360 : 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="inline-flex"
                >
                  <Shuffle className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                </m.span>
                Shuffle Topic
              </MotionButton>
            </div>

            <div className="mt-3 overflow-hidden" aria-label={topic.prompt}>
              <AnimatePresence mode="wait">
                <m.p
                  key={topic.id}
                  initial={reduced ? { opacity: 0 } : { opacity: 1 }}
                  animate={{ opacity: 1 }}
                  exit={reduced ? { opacity: 0 } : { y: -16, opacity: 0 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  className="font-display text-xl font-bold leading-snug text-ink sm:text-2xl"
                >
                  &ldquo;
                  {quoteWords.map((w, idx) => (
                    <m.span
                      key={`${topic.id}-${idx}`}
                      className="inline-block"
                      initial={
                        reduced
                          ? { opacity: 0 }
                          : { y: 20, opacity: 0, filter: "blur(8px)" }
                      }
                      animate={
                        cardInView || shuffleCount > 0
                          ? { y: 0, opacity: 1, filter: "blur(0px)" }
                          : reduced
                            ? { opacity: 0 }
                            : { y: 20, opacity: 0, filter: "blur(8px)" }
                      }
                      transition={{
                        duration: 0.45,
                        delay: Math.min(idx * 0.04, 0.35),
                        ease: EASE,
                      }}
                    >
                      {w}
                      {idx < quoteWords.length - 1 ? "\u00A0" : ""}
                    </m.span>
                  ))}
                  &rdquo;
                </m.p>
              </AnimatePresence>
            </div>
          </m.div>

          {/* Countdown Ring & Checklist */}
          <div className="mt-6 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="flex flex-col items-center justify-center md:col-span-5">
              <div className="relative flex h-36 w-36 items-center justify-center">
                {finished && !reduced && (
                  <m.span
                    aria-hidden="true"
                    initial={{ scale: 0.9, opacity: 0.6 }}
                    animate={{ scale: 1.45, opacity: 0 }}
                    transition={{ duration: 0.8, ease: EASE }}
                    className="pointer-events-none absolute inset-0 rounded-full border-2 border-forest"
                  />
                )}
                <m.svg
                  viewBox="0 0 128 128"
                  className="h-full w-full -rotate-90"
                  aria-hidden="true"
                  animate={
                    running && secondsLeft <= 5 && !reduced
                      ? { scale: [1, 1.04, 1] }
                      : { scale: 1 }
                  }
                  transition={
                    running && secondsLeft <= 5
                      ? { duration: 0.8, repeat: Infinity }
                      : { duration: 0.2 }
                  }
                >
                  <circle
                    cx="64"
                    cy="64"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="var(--border-subtle)"
                    strokeWidth="8"
                  />
                  <m.circle
                    cx="64"
                    cy="64"
                    r={RING_RADIUS}
                    fill="none"
                    stroke={
                      secondsLeft <= 5 && running
                        ? "var(--accent-terracotta)"
                        : "var(--accent-forest)"
                    }
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    initial={{ strokeDashoffset: RING_CIRCUMFERENCE }}
                    animate={{
                      strokeDashoffset: cardInView || running ? strokeDashoffset : RING_CIRCUMFERENCE,
                    }}
                    transition={{ duration: running ? 0.9 : 0.45, ease: "linear" }}
                  />
                </m.svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span
                    aria-live="polite"
                    className="font-display text-3xl font-bold tabular-nums text-ink"
                  >
                    <RollingNumber value={secondsLeft} />s
                  </span>
                  <span className="text-[11px] font-medium text-ink-muted">
                    {running ? "Speaking" : finished ? "Complete" : "Ready"}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <MotionButton
                  magnetic
                  type="button"
                  onClick={() => {
                    if (secondsLeft === 0) setSecondsLeft(DURATION_SECONDS);
                    setFinished(false);
                    setRunning((r) => !r);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-terracotta px-5 py-2 text-sm font-semibold text-surface transition-colors hover:bg-terracotta-hover"
                >
                  {running ? (
                    <>
                      <Pause className="h-4 w-4" aria-hidden="true" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" aria-hidden="true" />{" "}
                      {secondsLeft === 0 ? "Restart" : "Start 30s"}
                    </>
                  )}
                </MotionButton>

                <MotionButton
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-4 py-2 text-sm font-semibold text-ink hover:bg-stone"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset
                </MotionButton>

                {!finished && secondsLeft < DURATION_SECONDS && (
                  <MotionButton
                    type="button"
                    onClick={() => {
                      setRunning(false);
                      setFinished(true);
                      setSessionStreak(recordTodayCompletion());
                    }}
                    className="min-h-[44px] rounded-full px-3 py-2 text-xs font-semibold text-forest underline hover:text-ink"
                  >
                    Finish Early
                  </MotionButton>
                )}
              </div>
            </div>

            {/* Honest Self-Reflection Checklist */}
            <div className="md:col-span-7">
              <TitleReveal
                as="h3"
                text="Honest Self-Reflection Checklist"
                className="font-display text-lg font-bold text-ink"
              />
              <p className="mt-1 text-sm text-ink-muted">
                Check the habits you noticed during your 30-second run—no fake scores, just clear feedback.
              </p>

              <fieldset ref={checklistRef} className="mt-4 space-y-2.5 overflow-x-clip">
                <legend className="sr-only">Self-reflection speaking habits</legend>
                {REFLECTION_QUESTIONS.map((q, idx) => {
                  const checked = Boolean(checkedIds[q.id]);
                  const fromLeft = idx % 2 === 0;
                  const enterActive = checklistInView || hasCheckedAny;
                  return (
                    <m.div
                      key={q.id}
                      initial={
                        reduced
                          ? { opacity: 0 }
                          : desktop
                            ? { x: fromLeft ? -60 : 60, rotateY: 25, opacity: 0 }
                            : { y: 16, opacity: 0 }
                      }
                      animate={
                        enterActive
                          ? { x: 0, y: 0, rotateY: 0, opacity: 1 }
                          : reduced
                            ? { opacity: 0 }
                            : desktop
                              ? { x: fromLeft ? -60 : 60, rotateY: 25, opacity: 0 }
                              : { y: 16, opacity: 0 }
                      }
                      transition={{
                        duration: 0.5,
                        delay: enterActive ? idx * 0.12 : 0,
                        ease: EASE,
                      }}
                    >
                      <label
                        className={`group relative flex min-h-[44px] cursor-pointer items-start gap-3 overflow-hidden rounded-[14px] border p-3.5 text-sm transition-transform duration-150 ${
                          desktop ? "hover:-translate-y-1" : ""
                        } ${
                          checked
                            ? "border-forest/40 text-ink"
                            : "border-border-subtle bg-ivory text-ink-secondary hover:bg-stone/50"
                        }`}
                      >
                        <m.span
                          aria-hidden="true"
                          initial={false}
                          animate={{ scaleX: checked ? 1 : 0 }}
                          transition={{ duration: 0.28, ease: EASE }}
                          className="pointer-events-none absolute inset-0 origin-left bg-forest/8"
                        />
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleChecklist(q.id)}
                          className="sr-only"
                        />
                        <m.span
                          aria-hidden="true"
                          animate={checked ? { scale: [1, 1.15, 1] } : { scale: 1 }}
                          transition={SPRING}
                          className={`relative z-10 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-transform duration-150 ${
                            desktop ? "group-hover:scale-115" : ""
                          } ${
                            checked
                              ? "border-forest bg-forest text-surface"
                              : "border-border-strong/40 bg-surface"
                          }`}
                        >
                          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2.2">
                            <m.path
                              d="M3 8.5 L6.5 12 L13 4.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              initial={false}
                              animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
                              transition={{ duration: 0.22, ease: EASE }}
                            />
                          </svg>
                        </m.span>
                        <span className="relative z-10">{q.label}</span>
                      </label>
                    </m.div>
                  );
                })}
              </fieldset>

              <div
                className={`mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-border-subtle bg-stone/60 px-4 py-3 ${
                  checkedCount === REFLECTION_QUESTIONS.length ? "border-beam-once" : ""
                }`}
              >
                <p className="text-sm font-medium text-ink-secondary">
                  <RollingNumber value={checkedCount} />/{REFLECTION_QUESTIONS.length} habits checked
                </p>
                <div className="flex flex-wrap gap-2">
                  <MotionButton
                    type="button"
                    onClick={copySummary}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-4 py-2 text-xs font-semibold text-ink hover:bg-stone"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy Summary
                      </>
                    )}
                  </MotionButton>
                  <MotionButton
                    magnetic
                    type="button"
                    onClick={downloadResultCard}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-stage px-4 py-2 text-xs font-semibold text-ivory hover:bg-ink-secondary"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download Card
                  </MotionButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </Scroll3DCard>
  );
}
