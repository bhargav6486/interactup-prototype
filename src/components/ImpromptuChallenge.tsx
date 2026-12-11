"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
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

function getClientStreak(): number {
  return readStreak().count;
}

function getServerStreak(): number {
  return 0;
}

const emptySubscribe = () => () => {};

function getClientIstToday(): string {
  return getIstDateKey();
}

export function ImpromptuChallenge() {
  const istToday = useSyncExternalStore(emptySubscribe, getClientIstToday, () => "2026-01-01");
  const dailyIndex = getDailyTopicIndex(istToday);

  const [manualTopicIndex, setManualTopicIndex] = useState<number | null>(null);
  const topicIndex = manualTopicIndex ?? dailyIndex;
  const [secondsLeft, setSecondsLeft] = useState(DURATION_SECONDS);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const storedStreak = useSyncExternalStore(subscribeStreak, getClientStreak, getServerStreak);
  const [sessionStreak, setSessionStreak] = useState<number | null>(null);
  const streakCount = sessionStreak ?? storedStreak;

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

    // Ivory background & stone border
    ctx.fillStyle = "#FAF8F5";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#E5DFD5";
    ctx.lineWidth = 8;
    ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

    // Header badge
    ctx.fillStyle = "#C2410C";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("INTERACTUP · DAILY 30-SEC IMPROMPTU", 64, 96);

    ctx.fillStyle = "#0F5132";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText(`${istToday} IST  ·  Streak: ${streakCount} day${streakCount === 1 ? "" : "s"}`, 64, 138);

    // Topic text (word-wrapped)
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

    // Footer stats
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

  return (
    <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.04em] text-terracotta">
            Daily 30-second impromptu
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink">
            Speak out loud to yourself, then reflect honestly.
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-ivory px-3 py-1.5 text-xs font-semibold tabular-nums text-ink">
            <Flame className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
            {streakCount} day{streakCount === 1 ? "" : "s"} streak
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-ivory px-3 py-1.5 text-xs font-medium text-ink-muted">
            <MicOff className="h-3.5 w-3.5" aria-hidden="true" />
            No mic used
          </span>
        </div>
      </div>

      {/* Topic Card */}
      <div className="mt-6 rounded-[20px] border border-border-subtle bg-ivory p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-stone px-3 py-1 text-xs font-semibold text-forest">
              {isDailyTopic ? `Today's Topic (${istToday} IST)` : topic.category}
            </span>
            <span className="text-xs font-medium text-ink-muted">
              #{topic.id} of {IMPROMPTU_TOPICS.length}
            </span>
          </div>
          <button
            type="button"
            onClick={drawNewTopic}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-stone"
          >
            <Shuffle className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
            Shuffle Topic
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
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-terracotta px-5 py-2 text-sm font-semibold text-surface transition-colors hover:bg-terracotta-hover"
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
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-4 py-2 text-sm font-semibold text-ink hover:bg-stone"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset
            </button>

            {!finished && secondsLeft < DURATION_SECONDS && (
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setFinished(true);
                  setSessionStreak(recordTodayCompletion());
                }}
                className="min-h-[44px] rounded-full px-3 py-2 text-xs font-semibold text-forest underline hover:text-ink"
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
          <p className="mt-1 text-sm text-ink-muted">
            Check the habits you noticed during your 30-second run—no fake scores, just clear feedback.
          </p>

          <fieldset className="mt-4 space-y-2.5">
            <legend className="sr-only">Self-reflection speaking habits</legend>
            {REFLECTION_QUESTIONS.map((q) => {
              const checked = Boolean(checkedIds[q.id]);
              return (
                <label
                  key={q.id}
                  className={`flex min-h-[44px] cursor-pointer items-start gap-3 rounded-[14px] border p-3.5 text-sm transition-colors ${
                    checked
                      ? "border-forest/40 bg-forest/5 text-ink"
                      : "border-border-subtle bg-ivory text-ink-secondary hover:bg-stone/50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleChecklist(q.id)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-forest"
                  />
                  <span>{q.label}</span>
                </label>
              );
            })}
          </fieldset>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-border-subtle bg-stone/60 px-4 py-3">
            <p className="text-sm font-medium text-ink-secondary">
              {checkedCount}/{REFLECTION_QUESTIONS.length} habits checked
            </p>
            <div className="flex flex-wrap gap-2">
              <button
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
              </button>
              <button
                type="button"
                onClick={downloadResultCard}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-stage px-4 py-2 text-xs font-semibold text-ivory hover:bg-ink-secondary"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download Card
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
