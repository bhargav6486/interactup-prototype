"use client";

import React, { useRef, useState } from "react";
import { m, AnimatePresence, useInView, useReducedMotion } from "motion/react";
import { Copy, Check, FileText } from "lucide-react";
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
  const reduced = useReducedMotion();
  const desktop = useIsDesktop();
  const [presetId, setPresetId] = useState<string>("practice");
  const activePreset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const [headline, setHeadline] = useState<string>(activePreset.headline);
  const [body, setBody] = useState<string>(activePreset.body);
  const [tags, setTags] = useState<string>(activePreset.tags);
  const [copied, setCopied] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { once: false, amount: 0.15 });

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
    <Scroll3DCard id="linkedin-studio" className="scroll-mt-28">
      <SpotlightCard className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
        <div ref={wrapRef}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
            <div>
              <EyebrowReveal label="LinkedIn post studio" className="text-terracotta" />
              <TitleReveal
                as="h2"
                text="Turn your milestones into a crisp post."
                className="mt-1 font-display text-2xl font-bold text-ink"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p, idx) => {
                const active = presetId === p.id;
                return (
                  <m.button
                    key={p.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => selectPreset(p.id)}
                    initial={reduced ? { opacity: 0 } : { scale: 0.9, opacity: 0 }}
                    animate={
                      inView
                        ? { scale: 1, opacity: 1 }
                        : reduced
                          ? { opacity: 0 }
                          : { scale: 0.9, opacity: 0 }
                    }
                    transition={{ ...SPRING, delay: inView ? idx * 0.06 : 0 }}
                    whileTap={reduced ? undefined : { scale: 0.96 }}
                    className={`relative min-h-[44px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "text-ivory"
                        : "border border-border-subtle bg-ivory text-ink hover:bg-stone"
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId="linkedin-preset-pill"
                        transition={reduced ? { duration: 0 } : SPRING}
                        className="absolute inset-0 rounded-full bg-stage"
                      />
                    )}
                    <span className="relative z-10">{p.label}</span>
                  </m.button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Three form fields — zero animation on keystrokes */}
            <div className="space-y-4 lg:col-span-6">
              {[
                {
                  id: "li-hook",
                  label: "Opening hook",
                  isTextarea: false,
                  value: headline,
                  onChange: setHeadline,
                },
                {
                  id: "li-body",
                  label: "Key takeaway",
                  isTextarea: true,
                  value: body,
                  onChange: setBody,
                },
                {
                  id: "li-tags",
                  label: "Hashtags",
                  isTextarea: false,
                  value: tags,
                  onChange: setTags,
                },
              ].map((field, idx) => {
                const focused = focusedField === field.id;
                return (
                  <m.div
                    key={field.id}
                    initial={reduced ? { opacity: 0 } : { y: 16, opacity: 0 }}
                    animate={
                      inView
                        ? { y: 0, opacity: 1 }
                        : reduced
                          ? { opacity: 0 }
                          : { y: 16, opacity: 0 }
                    }
                    transition={{ duration: 0.45, delay: inView ? idx * 0.07 : 0, ease: EASE }}
                  >
                    <label htmlFor={field.id} className="block text-xs font-semibold text-ink-secondary">
                      {field.label}
                    </label>
                    {field.isTextarea ? (
                      <textarea
                        id={field.id}
                        rows={3}
                        value={field.value}
                        onFocus={() => setFocusedField(field.id)}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => field.onChange(e.target.value)}
                        className={`mt-1.5 w-full rounded-md border bg-ivory px-3 py-2 text-sm text-ink transition-colors duration-150 ${
                          focused ? "border-terracotta ring-2 ring-terracotta/25" : "border-border-subtle"
                        }`}
                      />
                    ) : (
                      <input
                        id={field.id}
                        type="text"
                        value={field.value}
                        onFocus={() => setFocusedField(field.id)}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => field.onChange(e.target.value)}
                        className={`mt-1.5 min-h-[44px] w-full rounded-md border bg-ivory px-3 py-2 text-sm text-ink transition-colors duration-150 ${
                          focused ? "border-terracotta ring-2 ring-terracotta/25" : "border-border-subtle"
                        }`}
                      />
                    )}
                  </m.div>
                );
              })}
            </div>

            {/* Preview card slides in from x: 60 with rotateY -10 -> 0 on desktop */}
            <div className="lg:col-span-6" style={desktop ? { perspective: "900px" } : undefined}>
              <m.div
                initial={
                  reduced
                    ? { opacity: 0 }
                    : desktop
                      ? { x: 60, rotateY: -10, opacity: 0 }
                      : { y: 20, opacity: 0 }
                }
                animate={
                  inView
                    ? { x: 0, y: 0, rotateY: 0, opacity: 1 }
                    : reduced
                      ? { opacity: 0 }
                      : desktop
                        ? { x: 60, rotateY: -10, opacity: 0 }
                        : { y: 20, opacity: 0 }
                }
                transition={{ duration: 0.55, ease: EASE }}
                className="flex h-full flex-col justify-between rounded-[20px] border border-border-subtle bg-ivory p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest">
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      Live preview
                    </span>
                    <span className="text-xs tabular-nums text-ink-muted">
                      <RollingNumber value={fullPost.length} /> chars
                    </span>
                  </div>

                  {/* Mask-reveal only on entry & preset change (key={presetId}), NOT on keystrokes */}
                  <AnimatePresence mode="wait">
                    <m.pre
                      key={presetId}
                      initial={reduced ? { opacity: 0 } : { y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={reduced ? { opacity: 0 } : { y: -8, opacity: 0 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink"
                    >
                      {fullPost}
                    </m.pre>
                  </AnimatePresence>
                </div>

                <MotionButton
                  magnetic
                  type="button"
                  onClick={copyPost}
                  className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-terracotta px-4 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-terracotta-hover"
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
                </MotionButton>
              </m.div>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </Scroll3DCard>
  );
}
