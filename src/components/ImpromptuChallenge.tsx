"use client";

import React, { useEffect, useState } from "react";
import { Play, Pause, RotateCcw, Shuffle, Copy, Check, MicOff } from "lucide-react";
import { IMPROMPTU_TOPICS } from "@/data/topics";

const DURATION_SECONDS = 30;
const RING_RADIUS = 54;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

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

export function ImpromptuChallenge() {
  const [topicIndex, setTopicIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(DURATION_SECONDS);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const topic = IMPROMPTU_TOPICS[topicIndex];

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  function drawNewTopic() {
    const next = (topicIndex + 1 + Math.floor(Math.random() * 5)) % IMPROMPTU_TOPICS.length;
    setTopicIndex(next);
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
      `InteractUp 30-Sec Impromptu Practice`,
      `Topic (${topic.category}): "${topic.prompt}"`,
      `Self-Reflection: ${checkedCount}/${REFLECTION_QUESTIONS.length} habits checked`,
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

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm sm:p-8">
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

      {/* Topic Card */}
      <div className="mt-6 rounded-xl border border-border-subtle bg-ivory p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-stone px-2.5 py-0.5 text-xs font-semibold text-forest">
            {topic.category} (#{topic.id} of {IMPROMPTU_TOPICS.length})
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
        <p className="mt-3 font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
          &ldquo;{topic.prompt}&rdquo;
        </p>
      </div>

      {/* Countdown Ring & Controls */}
      <div className="mt-6 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
        <div className="flex flex-col items-center justify-center md:col-span-5">
          <div className="relative flex h-36 w-36 items-center justify-center">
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
                stroke={secondsLeft <= 5 && running ? "var(--accent-terracotta)" : "var(--accent-forest)"}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={strokeDashoffset}
                className="transition-[stroke-dashoffset] duration-300 ease-linear"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                aria-live="polite"
                className="font-display text-3xl font-bold tabular-nums text-ink"
              >
                {secondsLeft}s
              </span>
              <span className="text-[11px] font-medium text-ink-muted">
                {running ? "Speaking" : finished ? "Complete" : "Ready"}
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (secondsLeft === 0) setSecondsLeft(DURATION_SECONDS);
                setFinished(false);
                setRunning((r) => !r);
              }}
              className="inline-flex items-center gap-1.5 rounded-md bg-terracotta px-4 py-2 text-sm font-semibold text-surface transition-colors hover:bg-terracotta-hover"
            >
              {running ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" /> {secondsLeft === 0 ? "Restart" : "Start 30s"}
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

            {!finished && secondsLeft < DURATION_SECONDS && (
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setFinished(true);
                }}
                className="rounded-md px-3 py-2 text-xs font-semibold text-forest underline hover:text-ink"
              >
                Finish Early
              </button>
            )}
          </div>
        </div>

        {/* Honest Self-Reflection Checklist */}
        <div className="md:col-span-7">
          <h3 className="font-display text-lg font-bold text-ink">
            Honest Self-Reflection Checklist
          </h3>
          <p className="mt-1 text-xs text-ink-muted">
            Check the habits you noticed during your 30-second run—no fake scores, just clear feedback.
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

          {/* Tailored Tips & Copy/Share Result Card */}
          <div className="mt-5 rounded-xl border border-border-subtle bg-stone/60 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-ink">
                Practice takeaway ({checkedCount}/{REFLECTION_QUESTIONS.length} habits)
              </p>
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
            </div>
            <p className="mt-2 text-sm text-ink-secondary">
              {uncheckedTips.length > 0
                ? uncheckedTips[0].tip
                : "Solid round! Draw a harder topic or try delivering the same point in 20 seconds."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
