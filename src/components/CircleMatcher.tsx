"use client";

import React, { useState } from "react";
import { Compass, ArrowRight, RotateCcw } from "lucide-react";
import {
  MATCHER_COMMITMENTS,
  MATCHER_PRIORITIES,
  MATCHER_PROFILES,
  resolveCircleMatch,
  type CommitmentId,
  type PriorityId,
  type ProfileId,
} from "@/data/matcher";
import { CONTACT } from "@/data/contact";
import { useCollaborate } from "./SiteShell";

export function CircleMatcher() {
  const [profile, setProfile] = useState<ProfileId | null>(null);
  const [priority, setPriority] = useState<PriorityId | null>(null);
  const [commitment, setCommitment] = useState<CommitmentId | null>(null);
  const { openCollaborate } = useCollaborate();

  const allAnswered = profile !== null && priority !== null && commitment !== null;
  const result = allAnswered ? resolveCircleMatch(profile, priority, commitment) : null;

  function handleReset() {
    setProfile(null);
    setPriority(null);
    setCommitment(null);
  }

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div>
          <p className="text-sm font-medium text-terracotta">Find your perfect circle</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink">
            3-question initiative matcher.
          </h2>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-ivory px-3 py-1.5 text-xs font-semibold text-ink hover:bg-stone"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {/* Q1 */}
          <fieldset>
            <legend className="text-xs font-semibold text-ink-secondary">
              1. What is your current profile?
            </legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {MATCHER_PROFILES.map((item) => {
                const active = profile === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setProfile(item.id)}
                    className={`rounded-md border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                      active
                        ? "border-stage bg-stage text-on-dark"
                        : "border-border-subtle bg-ivory text-ink hover:bg-stone"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Q2 */}
          <fieldset>
            <legend className="text-xs font-semibold text-ink-secondary">
              2. What is your highest upskilling priority?
            </legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {MATCHER_PRIORITIES.map((item) => {
                const active = priority === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPriority(item.id)}
                    className={`rounded-md border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                      active
                        ? "border-stage bg-stage text-on-dark"
                        : "border-border-subtle bg-ivory text-ink hover:bg-stone"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Q3 */}
          <fieldset>
            <legend className="text-xs font-semibold text-ink-secondary">
              3. What is your weekly commitment capability?
            </legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {MATCHER_COMMITMENTS.map((item) => {
                const active = commitment === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCommitment(item.id)}
                    className={`rounded-md border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                      active
                        ? "border-stage bg-stage text-on-dark"
                        : "border-border-subtle bg-ivory text-ink hover:bg-stone"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* Result Panel */}
        <div
          aria-live="polite"
          aria-atomic="true"
          className="flex flex-col justify-between rounded-xl border border-border-subtle bg-ivory p-6 lg:col-span-5"
        >
          {result ? (
            <>
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  Your Curated Initiatives Match
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                  {result.primary.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {result.primary.description}
                </p>
                <p className="mt-3 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs text-ink-secondary">
                  {result.commitmentNote}
                </p>

                <p className="mt-4 text-xs font-semibold text-ink-muted">Also fits:</p>
                <ul className="mt-2 space-y-2">
                  {result.alsoFits.map((item) => (
                    <li
                      key={item.name}
                      className="rounded-lg border border-border-subtle bg-surface p-3"
                    >
                      <p className="text-xs font-bold text-ink">{item.name}</p>
                      <p className="mt-0.5 text-xs leading-snug text-ink-secondary">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={CONTACT.whatsappCommunityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-terracotta px-4 py-2.5 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
                >
                  Join the official WhatsApp community
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    openCollaborate("member", { selectedCircle: result.primary.name })
                  }
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border-subtle bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-stone"
                >
                  Open Collaborate
                </button>
              </div>
            </>
          ) : (
            <div className="flex h-full flex-col justify-center text-center">
              <Compass className="mx-auto h-7 w-7 text-terracotta" aria-hidden="true" />
              <h3 className="mt-3 font-display text-xl font-bold text-ink">
                Answer all 3 questions
              </h3>
              <p className="mt-2 text-sm text-ink-secondary">
                Select your profile, priority, and weekly commitment to reveal your primary
                InteractUp circle and recommended tracks.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
