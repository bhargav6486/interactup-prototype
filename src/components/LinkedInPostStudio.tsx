"use client";

import React, { useState } from "react";
import { Copy, Check, FileText } from "lucide-react";

const PRESETS = [
  {
    id: "practice",
    label: "Speaking Practice",
    headline: "30 seconds on stage taught me more than 3 hours of silent prep.",
    body: "Completed another round in InteractUp's Practice Studio today. Pausing intentionally and anchoring my opening point made the biggest difference.",
    tags: "#PublicSpeaking #InteractUp #StudentLeadership",
  },
  {
    id: "project",
    label: "Live Project Win",
    headline: "Field execution beats textbook theory every single time.",
    body: "Wrapped up a pan-India Mystery Audit / Youth Research sprint with InteractUp's Live Projects team. Grateful for real-world accountability and sharp peer feedback.",
    tags: "#LiveProjects #MarketResearch #InteractUp",
  },
  {
    id: "campus",
    label: "Campus Chapter",
    headline: "Bringing a free, cross-stream speaking community to our campus.",
    body: "Excited to collaborate with InteractUp's 45+ campus chapter network—open to Engineering, Medical, Law, Management, Commerce, and Arts students.",
    tags: "#CampusChapter #YouthLeadership #InteractUp",
  },
] as const;

export function LinkedInPostStudio() {
  const [presetId, setPresetId] = useState<string>("practice");
  const activePreset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const [headline, setHeadline] = useState<string>(activePreset.headline);
  const [body, setBody] = useState<string>(activePreset.body);
  const [tags, setTags] = useState<string>(activePreset.tags);
  const [copied, setCopied] = useState(false);

  function selectPreset(id: string) {
    const found = PRESETS.find((p) => p.id === id);
    if (!found) return;
    setPresetId(id);
    setHeadline(found.headline);
    setBody(found.body);
    setTags(found.tags);
    setCopied(false);
  }

  const fullPost = `${headline}\n\n${body}\n\n${tags}`;

  async function copyPost() {
    try {
      await navigator.clipboard.writeText(fullPost);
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
          <p className="text-sm font-medium text-terracotta">LinkedIn post studio</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink">
            Turn your milestones into a crisp post.
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={presetId === p.id}
              onClick={() => selectPreset(p.id)}
              className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                presetId === p.id
                  ? "border-stage bg-stage text-ivory"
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
            <label htmlFor="li-hook" className="block text-xs font-semibold text-ink-secondary">
              Opening hook
            </label>
            <input
              id="li-hook"
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border-subtle bg-ivory px-3 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label htmlFor="li-body" className="block text-xs font-semibold text-ink-secondary">
              Key takeaway
            </label>
            <textarea
              id="li-body"
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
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
                Live preview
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
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-terracotta px-4 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-terracotta-hover"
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
