"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Users, Building2, Briefcase, CheckCircle2, ArrowRight } from "lucide-react";
import { SITE_META } from "@/data/site";

export type CollaboratePath = "member" | "campus" | "partner";

interface CollaborateDrawerProps {
  isOpen: boolean;
  initialPath: CollaboratePath;
  onClose: () => void;
}

const PATH_OPTIONS: {
  id: CollaboratePath;
  label: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
  orgPlaceholder: string;
}[] = [
  {
    id: "member",
    label: "Join as Member",
    sub: "Students & young professionals (100% free)",
    icon: Users,
    orgPlaceholder: "College or current workplace",
  },
  {
    id: "campus",
    label: "Launch Campus Chapter",
    sub: "Colleges & student councils",
    icon: Building2,
    orgPlaceholder: "Institution / University name",
  },
  {
    id: "partner",
    label: "Partner on Live Projects",
    sub: "Companies, brands & NGOs",
    icon: Briefcase,
    orgPlaceholder: "Company / Brand name",
  },
];

export function CollaborateDrawer({ isOpen, initialPath, onClose }: CollaborateDrawerProps) {
  const [selectedPath, setSelectedPath] = useState<CollaboratePath>(initialPath);
  const [prevInitialPath, setPrevInitialPath] = useState<CollaboratePath>(initialPath);
  if (initialPath !== prevInitialPath) {
    setPrevInitialPath(initialPath);
    setSelectedPath(initialPath);
  }
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    mode: string;
  } | null>(null);

  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeMeta = PATH_OPTIONS.find((p) => p.id === selectedPath) ?? PATH_OPTIONS[0];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          path: selectedPath,
          name,
          email,
          organization,
          city,
          message,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Unable to submit right now.");
      } else {
        setConfirmation({ referenceId: data.referenceId, mode: data.mode });
      }
    } catch {
      setError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setConfirmation(null);
    setError(null);
    setName("");
    setEmail("");
    setOrganization("");
    setCity("");
    setMessage("");
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-stage/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="collaborate-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex h-full w-full max-w-lg flex-col overflow-y-auto bg-ivory p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-5">
          <div>
            <p className="text-xs font-medium text-terracotta">
              3-path intake
            </p>
            <h2
              id="collaborate-drawer-title"
              className="mt-1 font-display text-2xl font-bold text-ink"
            >
              Collaborate with InteractUp
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close collaboration drawer"
            className="rounded-md border border-border-subtle bg-surface p-2 text-ink transition-colors hover:bg-stone"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Path Selector */}
        <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3" role="radiogroup" aria-label="Collaboration path">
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
                  setConfirmation(null);
                }}
                className={`flex flex-col items-start rounded-lg border p-3 text-left transition-colors ${
                  active
                    ? "border-ink bg-surface shadow-sm"
                    : "border-border-subtle bg-stone/60 hover:bg-surface"
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? "text-terracotta" : "text-ink-muted"}`} />
                <span className="mt-2 text-xs font-bold text-ink">{option.label}</span>
                <span className="mt-0.5 text-[11px] leading-snug text-ink-muted">
                  {option.sub}
                </span>
              </button>
            );
          })}
        </div>

        {confirmation ? (
          <div className="mt-8 rounded-xl border border-forest/30 bg-surface p-6">
            <div className="flex items-center gap-2.5 text-forest">
              <CheckCircle2 className="h-6 w-6 shrink-0" />
              <h3 className="font-display text-xl font-bold">Request Recorded</h3>
            </div>
            <p className="mt-3 text-sm text-ink-secondary">
              Thank you, <strong className="text-ink">{name}</strong>. Your{" "}
              <strong className="text-ink">{activeMeta.label}</strong> inquiry has been logged
              with reference <code className="rounded bg-stone px-1.5 py-0.5 text-xs font-semibold text-ink">{confirmation.referenceId}</code>.
            </p>
            {confirmation.mode === "local-confirmation" && (
              <p className="mt-2 rounded-md bg-stone px-3 py-2 text-xs text-ink-muted">
                Preview mode: no external webhook is configured yet (`FORM_WEBHOOK_URL`). You can also reach the team directly on WhatsApp at {SITE_META.phone}.
              </p>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-ivory hover:bg-ink-secondary"
              >
                Submit Another
              </button>
              <a
                href={SITE_META.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-4 py-2 text-sm font-semibold text-ink hover:bg-stone"
              >
                Message on WhatsApp
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-1 flex-col gap-4">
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

            <div>
              <label htmlFor="collab-name" className="block text-xs font-semibold text-ink-secondary">
                Full name *
              </label>
              <input
                id="collab-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-1.5 w-full rounded-md border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60"
              />
            </div>

            <div>
              <label htmlFor="collab-email" className="block text-xs font-semibold text-ink-secondary">
                Email address *
              </label>
              <input
                id="collab-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="mt-1.5 w-full rounded-md border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="collab-org" className="block text-xs font-semibold text-ink-secondary">
                  Organization / campus
                </label>
                <input
                  id="collab-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder={activeMeta.orgPlaceholder}
                  className="mt-1.5 w-full rounded-md border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60"
                />
              </div>
              <div>
                <label htmlFor="collab-city" className="block text-xs font-semibold text-ink-secondary">
                  City / hub
                </label>
                <input
                  id="collab-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Delhi NCR, Pune"
                  className="mt-1.5 w-full rounded-md border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60"
                />
              </div>
            </div>

            <div>
              <label htmlFor="collab-message" className="block text-xs font-semibold text-ink-secondary">
                Brief / goals
              </label>
              <textarea
                id="collab-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what you'd like to build, practice, or commission..."
                className="mt-1.5 w-full rounded-md border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60"
              />
            </div>

            {error && (
              <p role="alert" className="rounded-md bg-terracotta/10 px-3 py-2 text-xs font-medium text-terracotta">
                {error}
              </p>
            )}

            <div className="mt-auto pt-3">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-terracotta px-5 py-3 text-sm font-semibold text-surface transition-colors hover:bg-terracotta-hover disabled:opacity-60"
              >
                {submitting ? "Submitting..." : `Submit — ${activeMeta.label}`}
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-2.5 text-center text-xs text-ink-muted">
                Or connect directly via WhatsApp: {SITE_META.phone}
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
