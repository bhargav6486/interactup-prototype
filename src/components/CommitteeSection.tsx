"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, ShieldCheck, X } from "lucide-react";
import {
  COMMITTEE_MEMBERS,
  COMMITTEE_TENURES,
  type CommitteeMember,
} from "@/data/committee";
import { VOLUNTEER_WHATSAPP_MESSAGE } from "@/data/governance";
import { buildWhatsAppPrefillUrl } from "@/data/contact";
import { PhotoSlot } from "./PhotoSlot";

function MemberCard({ member }: { member: CommitteeMember }) {
  return (
    <article className="glass flex h-full flex-col overflow-hidden rounded-[20px]">
      {member.photo ? (
        <PhotoSlot src={member.photo} alt={member.name} aspectClass="aspect-[4/3]" />
      ) : (
        <div
          className="flex aspect-[4/3] items-center justify-center bg-stone/70"
          aria-hidden="true"
        >
          <span className="font-display text-3xl font-semibold text-ink-muted">
            {member.name
              .split(" ")
              .map((part) => part[0])
              .slice(0, 2)
              .join("")}
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        {member.trait && (
          <p className="text-xs font-semibold tracking-[0.04em] text-terracotta">{member.trait}</p>
        )}
        <h4 className="text-display-card mt-1 font-display font-semibold text-ink">{member.name}</h4>
        <p className="mt-1 text-sm text-ink-secondary">{member.role}</p>
      </div>
    </article>
  );
}

export function CommitteeSection() {
  const [activeTenure, setActiveTenure] = useState(COMMITTEE_TENURES[0]?.id ?? "");
  const [dialogOpen, setDialogOpen] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const volunteerTriggerRef = useRef<HTMLButtonElement | null>(null);
  const confirmRef = useRef<HTMLAnchorElement | null>(null);

  const activeMembers = COMMITTEE_MEMBERS.filter(
    (member) => !activeTenure || member.tenureId === activeTenure
  );
  const hasRoster = COMMITTEE_TENURES.length > 0 && COMMITTEE_MEMBERS.length > 0;

  // Arrow-key tab movement, as expected of a tablist.
  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (COMMITTEE_TENURES.length === 0) return;
    const last = COMMITTEE_TENURES.length - 1;
    let next = index;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    setActiveTenure(COMMITTEE_TENURES[next].id);
    tabRefs.current[next]?.focus();
  }

  // Modal focus handling: move focus in, cycle Tab inside, Escape closes.
  useEffect(() => {
    if (!dialogOpen) return;
    const previousFocus = volunteerTriggerRef.current;
    confirmRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDialogOpen(false);
        previousFocus?.focus();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [dialogOpen]);

  return (
    <div>
      <p className="max-w-2xl text-base leading-relaxed text-ink-secondary">
        Recognising dedicated student leadership and alumni who steered InteractUp across diverse
        operational tenures.
      </p>

      {hasRoster ? (
        <>
          <div
            role="tablist"
            aria-label="Committee tenures"
            className="mt-6 flex flex-wrap gap-2"
          >
            {COMMITTEE_TENURES.map((tenure, index) => {
              const selected = tenure.id === activeTenure;
              return (
                <button
                  key={tenure.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`committee-tab-${tenure.id}`}
                  aria-selected={selected}
                  aria-controls={`committee-panel-${tenure.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveTenure(tenure.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                    selected
                      ? "border-ink bg-stage text-on-dark"
                      : "border-border-subtle bg-surface text-ink hover:bg-stone"
                  }`}
                >
                  {tenure.label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`committee-panel-${activeTenure}`}
            aria-labelledby={`committee-tab-${activeTenure}`}
            className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {activeMembers.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </>
      ) : (
        <div className="mt-6 rounded-[20px] border border-border-subtle bg-stone/50 px-6 py-10 text-center">
          <ShieldCheck className="mx-auto h-6 w-6 text-forest" aria-hidden="true" />
          <h3 className="text-display-card mt-3 font-display font-semibold text-ink">
            Tenure Rosters &amp; Profiles Under Curation
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink-secondary">
            Committee members are recognised here once each tenure&apos;s roster is curated.
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Link
          href="/governance"
          className="glass press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface/80"
        >
          Benefits and charter
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <button
          ref={volunteerTriggerRef}
          type="button"
          onClick={() => setDialogOpen(true)}
          className="press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-on-dark transition-colors hover:bg-stage"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Volunteer with the committee
        </button>
      </div>

      {dialogOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stage/55 px-4 py-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) setDialogOpen(false);
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="volunteer-dialog-title"
            aria-describedby="volunteer-dialog-description"
            className="glass-strong w-full max-w-md rounded-[24px] bg-surface p-6 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <h3
                id="volunteer-dialog-title"
                className="font-display text-xl font-semibold text-ink"
              >
                Volunteer with the National Core Committee?
              </h3>
              <button
                type="button"
                onClick={() => setDialogOpen(false)}
                className="-mr-1 -mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink-muted hover:bg-stone hover:text-ink"
                aria-label="Close volunteer dialog"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p id="volunteer-dialog-description" className="mt-2 text-sm leading-relaxed text-ink-secondary">
              You will continue to WhatsApp with this message already written. You can edit it
              before sending.
            </p>
            <blockquote className="mt-4 rounded-[14px] border border-border-subtle bg-ivory px-4 py-3 text-sm leading-relaxed text-ink">
              &ldquo;{VOLUNTEER_WHATSAPP_MESSAGE}&rdquo;
            </blockquote>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row-reverse">
              <a
                ref={confirmRef}
                href={buildWhatsAppPrefillUrl(VOLUNTEER_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-forest px-5 py-3 text-sm font-semibold text-on-dark transition-colors hover:bg-stage"
              >
                Yes, continue to WhatsApp
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <button
                type="button"
                onClick={() => setDialogOpen(false)}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-border-subtle bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-stone"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
