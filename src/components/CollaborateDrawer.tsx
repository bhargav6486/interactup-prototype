"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X, Users, Building2, Briefcase, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { SITE_META } from "@/data/site";
import { PARTNER_LOOKING_FOR } from "@/data/projects";
import type { CollaborateContextData } from "./SiteShell";

export type CollaboratePath = "member" | "campus" | "partner";

interface CollaborateDrawerProps {
  isOpen: boolean;
  initialPath: CollaboratePath;
  contextData?: CollaborateContextData;
  onClose: () => void;
}

const PATH_OPTIONS: {
  id: CollaboratePath;
  label: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
  orgLabel: string;
  orgPlaceholder: string;
  goalPlaceholder: string;
}[] = [
  {
    id: "member",
    label: "Join free",
    sub: "Students & founders (100% free)",
    icon: Users,
    orgLabel: "College or workplace",
    orgPlaceholder: "e.g., Delhi University or current company",
    goalPlaceholder: "Which circle or skill would you like to start with?",
  },
  {
    id: "campus",
    label: "Campus chapter",
    sub: "Colleges & student councils",
    icon: Building2,
    orgLabel: "College / University name *",
    orgPlaceholder: "Full name of your college or university",
    goalPlaceholder: "Share your campus stream mix or tentative launch month...",
  },
  {
    id: "partner",
    label: "Partner project",
    sub: "Companies, brands & NGOs",
    icon: Briefcase,
    orgLabel: "Company / Brand name *",
    orgPlaceholder: "Your organization or brand name",
    goalPlaceholder: "Share your audit, research, or campus activation brief...",
  },
];

export function CollaborateDrawer({
  isOpen,
  initialPath,
  contextData,
  onClose,
}: CollaborateDrawerProps) {
  const [selectedPath, setSelectedPath] = useState<CollaboratePath>(initialPath);
  const [prevInitialPath, setPrevInitialPath] = useState<CollaboratePath>(initialPath);
  if (initialPath !== prevInitialPath) {
    setPrevInitialPath(initialPath);
    setSelectedPath(initialPath);
  }

  const [prevPrefillOrg, setPrevPrefillOrg] = useState<string | undefined>(
    contextData?.prefillOrganization
  );
  const [organization, setOrganization] = useState(contextData?.prefillOrganization ?? "");
  if (contextData?.prefillOrganization !== prevPrefillOrg) {
    setPrevPrefillOrg(contextData?.prefillOrganization);
    if (contextData?.prefillOrganization) {
      setOrganization(contextData.prefillOrganization);
    }
  }

  // Partner path: the "what are you looking for" answer, prefilled when the
  // drawer is opened from a specific track or the branded-competition card.
  const [prevPrefillLooking, setPrevPrefillLooking] = useState<string | undefined>(
    contextData?.lookingFor
  );
  const [lookingFor, setLookingFor] = useState(contextData?.lookingFor ?? "");
  if (contextData?.lookingFor !== prevPrefillLooking) {
    setPrevPrefillLooking(contextData?.lookingFor);
    setLookingFor(contextData?.lookingFor ?? "");
  }

  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [parentalConsent, setParentalConsent] = useState(false);
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);
  const [city, setCity] = useState("");
  const [campusRole, setCampusRole] = useState("Coordinator");
  const [cohortSize, setCohortSize] = useState("");
  const [preferredMonth, setPreferredMonth] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
  } | null>(null);

  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeMeta = PATH_OPTIONS.find((p) => p.id === selectedPath) ?? PATH_OPTIONS[0];
  const ageNum = Number(age);
  const isUnder18 = age.trim().length > 0 && Number.isFinite(ageNum) && ageNum < 18;

  function handleNextStep() {
    setError(null);
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const digits = phone.replace(/\D/g, "");

    if (trimmedName.length < 2) {
      setError("Enter your full name (at least 2 characters).");
      return;
    }
    if (!trimmedEmail.includes("@") || !trimmedEmail.includes(".")) {
      setError("Enter a valid email address like name@example.com.");
      return;
    }
    if (phone.trim().length > 0 && digits.length < 10) {
      setError("Enter a 10-digit phone number (with or without +91) or leave it blank.");
      return;
    }
    setStep(2);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if ((selectedPath === "campus" || selectedPath === "partner") && organization.trim().length < 2) {
      setError(
        selectedPath === "campus"
          ? "Enter your college or university name."
          : "Enter your company or organization name."
      );
      return;
    }
    if (selectedPath === "partner" && !lookingFor) {
      setError("Choose what you are looking for so the team can route your brief.");
      return;
    }
    if (!Number.isFinite(ageNum) || ageNum < 10 || ageNum > 99) {
      setError("Enter a valid age between 10 and 99.");
      return;
    }
    if (isUnder18 && !parentalConsent) {
      setError("Tick the parent or guardian consent box to continue (required for under-18 applicants).");
      return;
    }
    if (!agreedToPrivacy) {
      setError("Tick the Privacy Policy agreement box before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          path: selectedPath,
          name,
          email,
          phone,
          age: ageNum,
          parentalConsent: isUnder18 ? parentalConsent : false,
          agreedToPrivacy,
          organization,
          city,
          campusRole: selectedPath === "campus" ? campusRole : undefined,
          cohortSize: selectedPath === "campus" && cohortSize ? cohortSize : undefined,
          preferredMonth: selectedPath === "campus" && preferredMonth ? preferredMonth : undefined,
          message,
          website,
          context: selectedPath === "partner"
            ? { ...contextData, lookingFor: lookingFor || undefined }
            : contextData,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not submit your request. Please try again.");
      } else {
        setConfirmation({ referenceId: data.referenceId });
      }
    } catch {
      setError("Network error while sending. Your details are saved—please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setConfirmation(null);
    setError(null);
    setStep(1);
    setName("");
    setEmail("");
    setPhone("");
    setAge("");
    setParentalConsent(false);
    setAgreedToPrivacy(false);
    setOrganization("");
    setCity("");
    setMessage("");
    setLookingFor(contextData?.lookingFor ?? "");
  }

  const contextParts = [
    contextData?.selectedVertical,
    contextData?.selectedCircle,
    contextData?.targetHubs && contextData.targetHubs.length > 0
      ? contextData.targetHubs.join(", ")
      : undefined,
  ].filter(Boolean);

  // Read-only echo of what the brief builder sent, so the partner can check it
  // before submitting. Tracks and hubs are edited on /partners, not here.
  const prefilledTracks = contextData?.selectedTracks ?? [];
  const prefilledHubs = contextData?.targetHubs ?? [];
  const showPartnerSummary =
    selectedPath === "partner" &&
    (prefilledTracks.length > 0 || prefilledHubs.length > 0 || Boolean(contextData?.lookingFor || lookingFor));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-stage/55"
      role="dialog"
      aria-modal="true"
      aria-labelledby="collaborate-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="glass-blur relative flex h-full w-full max-w-lg flex-col overflow-y-auto rounded-l-[20px] p-5 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.04em] tabular-nums text-terracotta">
              {confirmation ? "Submitted" : `Step ${step} of 2`}
            </p>
            <h2
              id="collaborate-drawer-title"
              className="mt-1 font-display text-2xl font-semibold text-ink"
            >
              {activeMeta.label} with InteractUp
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close application drawer"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-border-subtle bg-surface p-2 text-ink transition-colors hover:bg-stone"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Progress Bar */}
        {!confirmation && (
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-stone" aria-hidden="true">
            <div
              className="h-full rounded-full bg-terracotta transition-transform duration-200"
              style={{
                width: "100%",
                transform: step === 1 ? "scaleX(0.5)" : "scaleX(1)",
                transformOrigin: "left center",
              }}
            />
          </div>
        )}

        {contextParts.length > 0 && !showPartnerSummary && (
          <div className="mt-4 inline-flex w-fit flex-wrap items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 text-xs font-semibold text-forest">
            <span>Selected:</span>
            <span className="text-ink">{contextParts.join(" · ")}</span>
          </div>
        )}

        {showPartnerSummary && !confirmation && (
          <div className="mt-4 rounded-[14px] border border-border-subtle bg-ivory/80 px-4 py-3">
            <p className="text-xs font-semibold tracking-[0.04em] text-ink-muted">Your brief</p>
            <dl className="mt-1.5 space-y-1 text-xs leading-relaxed text-ink-secondary">
              {prefilledTracks.length > 0 && (
                <div className="flex gap-1.5">
                  <dt className="shrink-0 font-semibold text-ink">Tracks:</dt>
                  <dd>{prefilledTracks.join(", ")}</dd>
                </div>
              )}
              {lookingFor && (
                <div className="flex gap-1.5">
                  <dt className="shrink-0 font-semibold text-ink">Looking for:</dt>
                  <dd>{lookingFor}</dd>
                </div>
              )}
              {prefilledHubs.length > 0 && (
                <div className="flex gap-1.5">
                  <dt className="shrink-0 font-semibold text-ink">Hubs:</dt>
                  <dd>{prefilledHubs.join(", ")}</dd>
                </div>
              )}
            </dl>
          </div>
        )}

        {/* Path Selector */}
        {!confirmation && (
          <div className="mt-4 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Joining path">
            {PATH_OPTIONS.map((option) => {
              const Icon = option.icon;
              const active = selectedPath === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => {
                    setSelectedPath(option.id);
                    setError(null);
                  }}
                  className={`flex min-h-[44px] flex-col items-start rounded-[20px] p-3 text-left transition-colors ${
                    active
                      ? "glass-strong border-ink/50"
                      : "glass opacity-80 hover:opacity-100"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${active ? "text-terracotta" : "text-ink-muted"}`} />
                  <span className="mt-1.5 text-xs font-bold text-ink">{option.label}</span>
                  <span className="mt-0.5 hidden text-[11px] leading-snug text-ink-muted sm:block">
                    {option.sub}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {confirmation ? (
          <div className="glass-strong mt-6 rounded-[20px] p-6">
            <div className="flex items-center gap-2.5 text-forest">
              <CheckCircle2 className="h-6 w-6 shrink-0" />
              <h3 className="font-display text-xl font-bold">Application Recorded</h3>
            </div>
            <p className="mt-3 text-base text-ink-secondary">
              Thank you, <strong className="text-ink">{name}</strong>. Your{" "}
              <strong className="text-ink">{activeMeta.label}</strong> request is saved with
              reference{" "}
              <code className="rounded bg-stone px-1.5 py-0.5 text-xs font-semibold text-ink">
                {confirmation.referenceId}
              </code>
              .
            </p>
            <div className="mt-4 rounded-[14px] border border-border-subtle bg-ivory p-4">
              <p className="text-xs font-semibold tracking-[0.04em] text-ink-muted">
                What happens next
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                Our coordinator team will review your details and reply on WhatsApp or email using
                the contact details you shared.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="min-h-[44px] rounded-full bg-ink px-5 py-2 text-sm font-semibold text-ivory hover:bg-ink-secondary"
              >
                Submit Another
              </button>
              <a
                href={SITE_META.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-4 py-2 text-sm font-semibold text-ink hover:bg-stone"
              >
                WhatsApp {SITE_META.phone}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 flex flex-1 flex-col gap-4" noValidate>
            {/* Honeypot */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            {step === 1 ? (
              <>
                <div>
                  <label htmlFor="collab-name" className="block text-sm font-semibold text-ink-secondary">
                    Full name *
                  </label>
                  <input
                    id="collab-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="glass-strong mt-1.5 min-h-[44px] w-full rounded-md px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60"
                  />
                </div>

                <div>
                  <label htmlFor="collab-email" className="block text-sm font-semibold text-ink-secondary">
                    Email address *
                  </label>
                  <input
                    id="collab-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="glass-strong mt-1.5 min-h-[44px] w-full rounded-md px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60"
                  />
                </div>

                <div>
                  <label htmlFor="collab-phone" className="block text-sm font-semibold text-ink-secondary">
                    Phone / WhatsApp (optional)
                  </label>
                  <input
                    id="collab-phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="glass-strong mt-1.5 min-h-[44px] w-full rounded-md px-3.5 py-2.5 text-base tabular-nums text-ink placeholder:text-ink-muted/60"
                  />
                </div>

                {error && (
                  <p role="alert" className="rounded-md bg-terracotta/10 px-3.5 py-2.5 text-sm font-medium text-terracotta">
                    {error}
                  </p>
                )}

                <div className="mt-auto pt-3">
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="btn-primary-glass inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-base font-semibold text-surface transition-colors hover:bg-terracotta-hover"
                  >
                    Continue (Step 2 of 2)
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label htmlFor="collab-org" className="block text-sm font-semibold text-ink-secondary">
                      {activeMeta.orgLabel}
                    </label>
                    <input
                      id="collab-org"
                      type="text"
                      autoComplete="organization"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder={activeMeta.orgPlaceholder}
                      className="glass-strong mt-1.5 min-h-[44px] w-full rounded-md px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60"
                    />
                  </div>

                  <div>
                    <label htmlFor="collab-age" className="block text-sm font-semibold text-ink-secondary">
                      Age *
                    </label>
                    <input
                      id="collab-age"
                      type="number"
                      min={10}
                      max={99}
                      required
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="20"
                      className="glass-strong mt-1.5 min-h-[44px] w-full rounded-md px-3.5 py-2.5 text-base tabular-nums text-ink placeholder:text-ink-muted/60"
                    />
                  </div>
                </div>

                {isUnder18 && (
                  <label className="flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-[14px] border border-terracotta/40 bg-surface p-3 text-sm text-ink-secondary">
                    <input
                      type="checkbox"
                      checked={parentalConsent}
                      onChange={(e) => setParentalConsent(e.target.checked)}
                      className="mt-0.5 h-5 w-5 shrink-0 accent-terracotta"
                    />
                    <span>
                      I confirm my parent or legal guardian consents to my participation with
                      InteractUp. *
                    </span>
                  </label>
                )}

                <div>
                  <label htmlFor="collab-city" className="block text-sm font-semibold text-ink-secondary">
                    City / hub
                  </label>
                  <input
                    id="collab-city"
                    type="text"
                    autoComplete="address-level2"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g., Delhi NCR, Pune"
                    className="glass-strong mt-1.5 min-h-[44px] w-full rounded-md px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60"
                  />
                </div>

                {selectedPath === "partner" && (
                  <div>
                    <label htmlFor="collab-looking-for" className="block text-sm font-semibold text-ink-secondary">
                      What are you looking for *
                    </label>
                    <select
                      id="collab-looking-for"
                      required
                      value={lookingFor}
                      onChange={(e) => {
                        setLookingFor(e.target.value);
                        setError(null);
                      }}
                      className="glass-strong mt-1.5 min-h-[44px] w-full rounded-md px-3 py-2.5 text-base text-ink"
                    >
                      <option value="">Select a track or collaboration</option>
                      {PARTNER_LOOKING_FOR.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {selectedPath === "campus" && (
                  <div className="grid grid-cols-1 gap-3 rounded-xl border border-border-subtle bg-ivory/70 p-3.5 sm:grid-cols-3">
                    <div>
                      <label htmlFor="collab-campus-role" className="block text-xs font-semibold text-ink-secondary">
                        Role
                      </label>
                      <select
                        id="collab-campus-role"
                        value={campusRole}
                        onChange={(e) => setCampusRole(e.target.value)}
                        className="glass-strong mt-1 min-h-[40px] w-full rounded-md px-2.5 py-1.5 text-sm text-ink"
                      >
                        <option value="Coordinator">Coordinator</option>
                        <option value="Dean / Faculty">Dean / Faculty</option>
                        <option value="Student Council">Student Council</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="collab-cohort" className="block text-xs font-semibold text-ink-secondary">
                        Cohort size (opt.)
                      </label>
                      <input
                        id="collab-cohort"
                        type="number"
                        min={20}
                        value={cohortSize}
                        onChange={(e) => setCohortSize(e.target.value)}
                        placeholder="20+"
                        className="glass-strong mt-1 min-h-[40px] w-full rounded-md px-2.5 py-1.5 text-sm text-ink"
                      />
                    </div>
                    <div>
                      <label htmlFor="collab-month" className="block text-xs font-semibold text-ink-secondary">
                        Preferred month
                      </label>
                      <input
                        id="collab-month"
                        type="text"
                        value={preferredMonth}
                        onChange={(e) => setPreferredMonth(e.target.value)}
                        placeholder="e.g., March"
                        className="glass-strong mt-1 min-h-[40px] w-full rounded-md px-2.5 py-1.5 text-sm text-ink"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="collab-message" className="block text-sm font-semibold text-ink-secondary">
                    Brief / goals
                  </label>
                  <textarea
                    id="collab-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={activeMeta.goalPlaceholder}
                    className="glass-strong mt-1.5 w-full rounded-md px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60"
                  />
                </div>

                <label className="flex min-h-[44px] cursor-pointer items-start gap-2.5 text-sm text-ink-secondary">
                  <input
                    type="checkbox"
                    checked={agreedToPrivacy}
                    onChange={(e) => setAgreedToPrivacy(e.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-terracotta"
                  />
                  <span>
                    I agree to InteractUp&apos;s{" "}
                    <Link
                      href="/privacy"
                      onClick={onClose}
                      className="font-semibold text-terracotta underline"
                    >
                      Privacy Policy
                    </Link>{" "}
                    for handling this inquiry. *
                  </span>
                </label>

                {error && (
                  <p role="alert" className="rounded-md bg-terracotta/10 px-3.5 py-2.5 text-sm font-medium text-terracotta">
                    {error}
                  </p>
                )}

                <div className="mt-auto flex gap-2.5 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setStep(1);
                    }}
                    className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full border border-border-subtle bg-surface px-4 py-3 text-sm font-semibold text-ink hover:bg-stone"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary-glass inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-base font-semibold text-surface transition-colors hover:bg-terracotta-hover disabled:opacity-60"
                  >
                    {submitting ? "Sending..." : `Submit — ${activeMeta.label}`}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}

            <p className="mt-1 border-t border-border-subtle pt-3 text-center text-sm text-ink-secondary">
              <a
                href={SITE_META.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-terracotta underline underline-offset-4 hover:text-terracotta-hover"
              >
                or message us on WhatsApp ({SITE_META.phone})
              </a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
