"use client";

import React, { useState } from "react";
import { Copy, Check, FileText } from "lucide-react";

const ACCOMPLISHMENTS = [
  {
    id: "fluency",
    label: "Weekly Fluency debate",
    hook: "30 seconds on stage taught me more than hours of silent prep.",
    defaultWin: "Completed a weekly Fluency debate session with InteractUp peers.",
    takeaway:
      "Practicing impromptu speaking in a supportive, zero-judgment circle helped me slow down and structure my point clearly.",
    tags: "#PublicSpeaking #InteractUp #FluencySessions",
  },
  {
    id: "streak",
    label: "Streak certificate",
    hook: "Consistency compounds faster than one-off bursts.",
    defaultWin: "Unlocked a Streak Rewards certificate through consistent weekly showcases.",
    takeaway:
      "Showing up every week—even when a round feels tough—turns stage hesitation into steady confidence.",
    tags: "#StreakRewards #InteractUp #StudentLeadership",
  },
  {
    id: "case-study",
    label: "Case-study challenge",
    hook: "Structured thinking under time pressure is a learnable habit.",
    defaultWin: "Solved a corporate case-study challenge with my InteractUp peer group.",
    takeaway:
      "Breaking ambiguous prompts into clear unit economics and next steps made our team's presentation sharper.",
    tags: "#CaseStudy #ProblemSolving #InteractUp",
  },
  {
    id: "wellness",
    label: "Connect Circle wellness",
    hook: "Growth is easier when you do not have to figure it out alone.",
    defaultWin: "Shared a wellness and peer-support milestone in InteractUp's Connect Circle.",
    takeaway:
      "Honest conversations with peers across streams turned campus stress into practical encouragement.",
    tags: "#ConnectCircle #StudentWellbeing #InteractUp",
  },
  {
    id: "startup",
    label: "Startup pitch",
    hook: "Early feedback beats building in isolation.",
    defaultWin: "Pitched a co-created startup idea at the InteractUp hub.",
    takeaway:
      "Testing our problem statement live with founders and peers surfaced three concrete improvements right away.",
    tags: "#StartupGroup #StudentFounders #InteractUp",
  },
  {
    id: "campus",
    label: "Campus chapter",
    hook: "Bringing a 100% free speaking community to campus.",
    defaultWin: "Participated in an InteractUp campus chapter initiative across streams.",
    takeaway:
      "Connecting Engineering, Law, Management, Medical, Commerce, and Arts students in one room makes every debate richer.",
    tags: "#CampusChapter #YouthLeadership #InteractUp",
  },
] as const;

export function LinkedInPostStudio() {
  const [presetId, setPresetId] = useState<string>(ACCOMPLISHMENTS[0].id);
  const active = ACCOMPLISHMENTS.find((p) => p.id === presetId) ?? ACCOMPLISHMENTS[0];

  const [winSentence, setWinSentence] = useState<string>(active.defaultWin);
  const [hook, setHook] = useState<string>(active.hook);
  const [takeaway, setTakeaway] = useState<string>(active.takeaway);
  const [tags, setTags] = useState<string>(active.tags);
  const [copied, setCopied] = useState(false);

  function selectPreset(id: string) {
    const found = ACCOMPLISHMENTS.find((p) => p.id === id);
    if (!found) return;
    setPresetId(id);
    setWinSentence(found.defaultWin);
    setHook(found.hook);
    setTakeaway(found.takeaway);
    setTags(found.tags);
    setCopied(false);
  }

  const fullPost = `${hook}\n\n${winSentence}\n\n${takeaway}\n\n${tags}`;

  async function copyPost() {
    try {
      await navigator.clipboard.writeText(fullPost);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-4">
        <div>
          <p className="text-sm font-medium text-terracotta">LinkedIn post studio</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink">
            Draft an authentic post from your practice win.
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Accomplishment types">
          {ACCOMPLISHMENTS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={presetId === p.id}
              onClick={() => selectPreset(p.id)}
              className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                presetId === p.id
                  ? "border-stage bg-stage text-on-dark"
                  : "border-border-subtle bg-ivory text-ink hover:bg-stone"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div>
            <label htmlFor="li-win" className="block text-xs font-semibold text-ink-secondary">
              Your one-sentence win (editable)
            </label>
            <input
              id="li-win"
              type="text"
              value={winSentence}
              onChange={(e) => setWinSentence(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border-subtle bg-ivory px-3 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label htmlFor="li-hook" className="block text-xs font-semibold text-ink-secondary">
              Opening hook
            </label>
            <input
              id="li-hook"
              type="text"
              value={hook}
              onChange={(e) => setHook(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border-subtle bg-ivory px-3 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label htmlFor="li-takeaway" className="block text-xs font-semibold text-ink-secondary">
              Takeaway
            </label>
            <textarea
              id="li-takeaway"
              rows={3}
              value={takeaway}
              onChange={(e) => setTakeaway(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border-subtle bg-ivory px-3 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label htmlFor="li-tags" className="block text-xs font-semibold text-ink-secondary">
              Hashtags
            </label>
            <input
              id="li-tags"
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border-subtle bg-ivory px-3 py-2 text-sm text-ink"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-ivory p-5 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Editable template preview
              </span>
              <span className="text-xs tabular-nums text-ink-muted">
                {fullPost.length} chars
              </span>
            </div>
            <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink">
              {fullPost}
            </pre>
          </div>

          <button
            type="button"
            onClick={copyPost}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-terracotta px-4 py-2.5 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" /> Copied to clipboard
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" /> Copy LinkedIn Post
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
