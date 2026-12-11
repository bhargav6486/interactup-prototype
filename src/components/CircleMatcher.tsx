"use client";

import React, { useState } from "react";
import { Compass, ArrowRight, RotateCcw } from "lucide-react";
import { useCollaborate } from "./SiteShell";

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
  const [profile, setProfile] = useState<string>("student");
  const [priority, setPriority] = useState<string>("speaking");
  const [commitment, setCommitment] = useState<string>("light");
  const { openCollaborate } = useCollaborate();

  const match = computeMatch(profile, priority, commitment);

  return (
    <div id="circle-matcher" className="scroll-mt-28 rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div>
          <p className="text-sm font-medium text-terracotta">Find your perfect circle</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink">
            3-question initiative matcher.
          </h2>
        </div>
        <button
          type="button"
          onClick={() => {
            setProfile("student");
            setPriority("speaking");
            setCommitment("light");
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-ivory px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-stone"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div>
            <p className="text-xs font-semibold text-ink-secondary">
              1. What is your current profile?
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {PROFILES.map((item) => {
                const active = profile === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setProfile(item.id)}
                    className={`rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-stage bg-stage text-ivory"
                        : "border-border-subtle bg-ivory text-ink hover:bg-stone"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-ink-secondary">
              2. What is your highest upskilling priority?
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {PRIORITIES.map((item) => {
                const active = priority === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPriority(item.id)}
                    className={`rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-stage bg-stage text-ivory"
                        : "border-border-subtle bg-ivory text-ink hover:bg-stone"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-ink-secondary">
              3. What is your weekly commitment?
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {COMMITMENTS.map((item) => {
                const active = commitment === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCommitment(item.id)}
                    className={`rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-stage bg-stage text-ivory"
                        : "border-border-subtle bg-ivory text-ink hover:bg-stone"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Curated Match Output */}
        <div className="flex flex-col justify-between rounded-[20px] border border-border-subtle bg-ivory p-6 lg:col-span-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest">
              <Compass className="h-4 w-4" aria-hidden="true" />
              Recommended Primary Circle
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-ink">{match.primary}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{match.reason}</p>

            <p className="mt-4 text-xs font-medium text-ink-muted">Also fits your path:</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {match.secondary.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-border-subtle bg-surface px-2.5 py-1 text-xs font-medium text-ink"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() =>
              openCollaborate("member", {
                sourcePage: "circle-matcher",
                selectedCircle: match.primary,
              })
            }
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-4 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-terracotta-hover"
          >
            Join {match.primary}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
