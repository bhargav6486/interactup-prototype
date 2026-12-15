"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Shuffle,
  Copy,
  Check,
  MicOff,
  Share2,
} from "lucide-react";
import { IMPROMPTU_TOPICS, type ImpromptuTopic } from "@/data/topics";
import { buildWhatsAppPrefillUrl } from "@/data/contact";

const SPEAK_SECONDS = 30;
const THINK_SECONDS = 10;
const RING_RADIUS = 54;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const CATEGORIES: ("All" | ImpromptuTopic["category"])[] = [
  "All",
  "Leadership & Voice",
  "Campus & Learning",
  "Career & Audits",
  "Startups & Society",
];

const REFLECTION_QUESTIONS = [
  {
    id: "opening",
    label: "I started with a clear opening point instead of apologizing or stalling.",
  },
  {
    id: "pacing",
    label: "I paused intentionally between ideas instead of rushing.",
  },
  {
    id: "example",
    label: "I backed up my point with at least one real example or story.",
  },
  {
    id: "closing",
    label: "I landed a crisp closing sentence before the 30 seconds ended.",
  },
] as const;

function getAdaptiveTakeaway(checkedCount: number): string {
  if (checkedCount === 0) {
    return "Focus on just one anchor next round: open with a single clear statement in the first 3 seconds.";
  }
  if (checkedCount <= 2) {
    return "Good start—pick one unchecked habit above (like pausing for a breath or adding one campus example) and repeat the round.";
  }
  if (checkedCount === 3) {
    return "Strong delivery! Tighten the final habit so your opening, middle example, and closing line all land cleanly.";
  }
  return "All 4 habits checked—draw a fresh topic or challenge yourself to deliver the same clarity in 20 seconds.";
}

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function ImpromptuChallenge() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [addThinkTime, setAddThinkTime] = useState(false);
  const [usedTopicIds, setUsedTopicIds] = useState<number[]>([IMPROMPTU_TOPICS[0].id]);
  const [topicId, setTopicId] = useState<number>(IMPROMPTU_TOPICS[0].id);

  const totalDuration = addThinkTime ? SPEAK_SECONDS + THINK_SECONDS : SPEAK_SECONDS;
  const [secondsLeft, setSecondsLeft] = useState<number>(SPEAK_SECONDS);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const filteredTopics = useMemo(
    () =>
      category === "All"
        ? IMPROMPTU_TOPICS
        : IMPROMPTU_TOPICS.filter((t) => t.category === category),
    [category]
  );

  const topic =
    filteredTopics.find((t) => t.id === topicId) ??
    filteredTopics[0] ??
    IMPROMPTU_TOPICS[0];

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setFinished(true);
          setLiveAnnouncement("Time is up. Complete your self-reflection checklist below.");
          return 0;
        }
        if (prev === 11) {
          setLiveAnnouncement("10 seconds remaining.");
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  function selectCategory(nextCat: (typeof CATEGORIES)[number]) {
    setCategory(nextCat);
    const pool =
      nextCat === "All"
        ? IMPROMPTU_TOPICS
        : IMPROMPTU_TOPICS.filter((t) => t.category === nextCat);
    const first = pool[0] ?? IMPROMPTU_TOPICS[0];
    setTopicId(first.id);
    setUsedTopicIds([first.id]);
    setRunning(false);
    setFinished(false);
    setSecondsLeft(totalDuration);
    setCheckedIds({});
    setCopied(false);
  }

  function drawNewTopic() {
    let remaining = filteredTopics.filter((t) => !usedTopicIds.includes(t.id));
    let nextUsed = usedTopicIds;
    if (remaining.length === 0) {
      // All topics in the active filter were used; reset cycle excluding current
      remaining = filteredTopics.filter((t) => t.id !== topic.id);
      if (remaining.length === 0) remaining = filteredTopics;
      nextUsed = [];
    }
    const pick = remaining[Math.floor(Math.random() * remaining.length)] ?? filteredTopics[0];
    setTopicId(pick.id);
    setUsedTopicIds([...nextUsed, pick.id]);
    setSecondsLeft(totalDuration);
    setRunning(false);
    setFinished(false);
    setCheckedIds({});
    setCopied(false);
    setLiveAnnouncement("");
  }

  function handleReset() {
    setRunning(false);
    setSecondsLeft(totalDuration);
    setFinished(false);
    setCheckedIds({});
    setCopied(false);
    setLiveAnnouncement("");
  }

  function handleToggleThinkTime() {
    const next = !addThinkTime;
    const nextTotal = next ? SPEAK_SECONDS + THINK_SECONDS : SPEAK_SECONDS;
    setAddThinkTime(next);
    setRunning(false);
    setFinished(false);
    setSecondsLeft(nextTotal);
    setLiveAnnouncement("");
  }

  function handleStartPause() {
    if (running) {
      setRunning(false);
      return;
    }
    let startSeconds = secondsLeft;
    if (secondsLeft === 0) {
      startSeconds = totalDuration;
      setSecondsLeft(totalDuration);
    }
    setFinished(false);
    setRunning(true);
    setLiveAnnouncement(`Timer started: ${startSeconds} seconds.`);
  }

  function toggleChecklist(id: string) {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const progress = secondsLeft / totalDuration;
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);
  const checkedCount = REFLECTION_QUESTIONS.filter((q) => checkedIds[q.id]).length;
  const takeaway = getAdaptiveTakeaway(checkedCount);

  const summaryText = [
    `InteractUp Impromptu Practice`,
    `Topic (${topic.category}): "${topic.prompt}"`,
    `Self-Reflection: ${checkedCount}/${REFLECTION_QUESTIONS.length} speaking habits checked`,
    `Takeaway: ${takeaway}`,
  ].join("\n");

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const isThinkPhase = addThinkTime && secondsLeft > SPEAK_SECONDS;

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm sm:p-8">
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div>
          <p className="text-sm font-medium text-terracotta">
            30-second impromptu challenge
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink">
            Speak out loud to yourself, then reflect honestly.
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-ivory px-3 py-1 text-xs font-medium text-ink-muted">
          <MicOff className="h-3.5 w-3.5" aria-hidden="true" />
          No mic or recording used
        </span>
      </div>

      {/* Category Filter Chips + Think Toggle */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Topic categories">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => selectCategory(cat)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-stage bg-stage text-on-dark"
                    : "border-border-subtle bg-ivory text-ink-secondary hover:bg-stone hover:text-ink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border-subtle bg-ivory px-3 py-1.5 text-xs font-medium text-ink">
          <input
            type="checkbox"
            checked={addThinkTime}
            onChange={handleToggleThinkTime}
            className="h-3.5 w-3.5 accent-terracotta"
          />
          Add 10 seconds to think
        </label>
      </div>

      {/* Topic Card */}
      <div className="mt-4 rounded-xl border border-border-subtle bg-ivory p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-stone px-2.5 py-0.5 text-xs font-semibold text-forest">
            {topic.category} (#{topic.id})
          </span>
          <button
            type="button"
            onClick={drawNewTopic}
            className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-stone"
          >
            <Shuffle className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
            New Topic
          </button>
        </div>
        <p className="mt-3 min-h-[3.5rem] font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
          &ldquo;{topic.prompt}&rdquo;
        </p>
      </div>

      {/* Countdown Ring & Controls */}
      <div className="mt-6 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
        <div className="flex flex-col items-center justify-center md:col-span-5">
          <div className="relative flex h-36 w-36 items-center justify-center">
            {!reducedMotion && (
              <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90" aria-hidden="true">
                <circle
                  cx="64"
                  cy="64"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="var(--border-subtle)"
                  strokeWidth="8"
                />
                <circle
                  cx="64"
                  cy="64"
                  r={RING_RADIUS}
                  fill="none"
                  stroke={
                    isThinkPhase
                      ? "var(--ink-muted)"
                      : secondsLeft <= 5 && running
                        ? "var(--accent-terracotta)"
                        : "var(--accent-forest)"
                  }
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-[stroke-dashoffset] duration-300 ease-linear"
                />
              </svg>
            )}
            <div className="absolute inset-0 flex flex-col items-center justify-center rounded-full border border-border-subtle/50">
              <span className="font-display text-3xl font-bold tabular-nums text-ink">
                {secondsLeft}s
              </span>
              <span className="text-[11px] font-medium text-ink-muted">
                {running
                  ? isThinkPhase
                    ? "Think"
                    : "Speaking"
                  : finished
                    ? "Complete"
                    : "Ready"}
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={handleStartPause}
              className="inline-flex items-center gap-1.5 rounded-md bg-terracotta px-4 py-2 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
            >
              {running ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />{" "}
                  {secondsLeft === 0 ? "Restart" : `Start ${totalDuration}s`}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-3.5 py-2 text-sm font-semibold text-ink hover:bg-stone"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset
            </button>
          </div>
        </div>

        {/* Honest Self-Reflection Checklist */}
        <div className="md:col-span-7">
          <h3 className="font-display text-lg font-bold text-ink">
            Honest Self-Reflection Checklist
          </h3>
          <p className="mt-1 text-xs text-ink-muted">
            Check the habits you noticed during your run—deliberate reps, zero scoring gimmicks.
          </p>

          <fieldset className="mt-4 space-y-2.5">
            <legend className="sr-only">Self-reflection speaking habits</legend>
            {REFLECTION_QUESTIONS.map((q) => {
              const checked = Boolean(checkedIds[q.id]);
              return (
                <label
                  key={q.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm transition-colors ${
                    checked
                      ? "border-forest/40 bg-forest/5 text-ink"
                      : "border-border-subtle bg-ivory text-ink-secondary hover:bg-stone/50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleChecklist(q.id)}
                    className="mt-0.5 h-4 w-4 rounded border-border-strong accent-forest"
                  />
                  <span>{q.label}</span>
                </label>
              );
            })}
          </fieldset>

          {/* Adaptive Takeaway & Share Actions */}
          <div className="mt-5 rounded-xl border border-border-subtle bg-stone/60 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-ink">
                Practice takeaway ({checkedCount}/{REFLECTION_QUESTIONS.length} habits)
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={copySummary}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:bg-ivory"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-forest" aria-hidden="true" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" /> Copy Result
                    </>
                  )}
                </button>
                <a
                  href={buildWhatsAppPrefillUrl(summaryText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-3 py-1.5 text-xs font-semibold text-forest hover:bg-ivory"
                >
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Share on WhatsApp
                </a>
              </div>
            </div>
            <p className="mt-2 text-sm text-ink-secondary">{takeaway}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
