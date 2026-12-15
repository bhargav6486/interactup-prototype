"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, Calculator, Phone } from "lucide-react";
import {
  FEATURED_DESTINATIONS,
  MIND_GAMES,
  MORE_DESTINATIONS,
  SCHEDULE_DAYS,
  STARTING_RATE_PER_DAY,
  type MindGame,
} from "@/data/immersion";
import { buildWhatsAppPrefillUrl, CONTACT } from "@/data/contact";

const GAME_CATS: { id: "all" | MindGame["category"]; label: string }[] = [
  { id: "all", label: "All" },
  { id: "strategy", label: "Strategy and Logic" },
  { id: "technical", label: "Technical and Market" },
  { id: "leadership", label: "Leadership and Ethics" },
];

export function MindGamesExplorer() {
  const [cat, setCat] = useState<"all" | MindGame["category"]>("all");
  const [selectedTitle, setSelectedTitle] = useState(MIND_GAMES[0].title);

  const filtered = useMemo(
    () => (cat === "all" ? MIND_GAMES : MIND_GAMES.filter((g) => g.category === cat)),
    [cat]
  );

  const activeGame =
    filtered.find((g) => g.title === selectedTitle) ?? filtered[0] ?? MIND_GAMES[0];

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div>
          <h3 className="font-display text-2xl font-bold text-ink">
            Curated Mind Games and Applied Arenas
          </h3>
          <p className="mt-1 text-sm text-ink-secondary">
            Filter by focus area and inspect how each format tests execution under pressure.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Mind game categories">
          {GAME_CATS.map((c) => {
            const active = cat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCat(c.id)}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-stage bg-stage text-on-dark"
                    : "border-border-subtle bg-ivory text-ink hover:bg-stone"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-5">
          {filtered.map((game, idx) => {
            const selected = game.title === activeGame.title;
            return (
              <button
                key={game.title}
                type="button"
                onClick={() => setSelectedTitle(game.title)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-left text-xs transition-colors ${
                  selected
                    ? "border-stage bg-stage text-on-dark"
                    : "border-border-subtle bg-ivory text-ink hover:bg-stone"
                }`}
              >
                <span className="font-semibold">
                  {String(idx + 1).padStart(2, "0")}. {game.title}
                </span>
                <span
                  className={`shrink-0 text-[11px] ${
                    selected ? "text-accent-dark" : "text-ink-muted"
                  }`}
                >
                  {game.focus}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-ivory p-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-terracotta">{activeGame.focus}</span>
              <span className="rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 text-xs font-medium text-ink-muted">
                Fit: {activeGame.fit}
              </span>
            </div>
            <h4 className="mt-3 font-display text-2xl font-bold text-ink">
              {activeGame.title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {activeGame.description}
            </p>
          </div>
          <p className="mt-6 border-t border-border-subtle pt-3 text-xs text-ink-muted">
            Custom formats can be calibrated to your department&apos;s academic goals before the
            cohort arrives.
          </p>
        </div>
      </div>
    </div>
  );
}

export function DelhiDestinationsSection() {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURED_DESTINATIONS.map((dest) => (
          <div
            key={dest.name}
            className="rounded-xl border border-border-subtle bg-surface p-5"
          >
            <span className="text-xs font-semibold text-terracotta">{dest.tag}</span>
            <h4 className="mt-1 font-display text-lg font-bold text-ink">{dest.name}</h4>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
              {dest.description}
            </p>
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-expanded={showMore}
        onClick={() => setShowMore((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-md border border-border-subtle bg-surface px-4 py-2 text-xs font-semibold text-ink hover:bg-stone"
      >
        <span>{showMore ? "Show fewer destinations" : "See more destinations (+7)"}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            showMore ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {showMore && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MORE_DESTINATIONS.map((dest) => (
            <div
              key={dest.name}
              className="rounded-xl border border-border-subtle bg-ivory p-4"
            >
              <span className="text-xs font-semibold text-forest">{dest.tag}</span>
              <h4 className="mt-1 font-display text-base font-bold text-ink">{dest.name}</h4>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                {dest.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ModularScheduleTimeline() {
  const [activeDay, setActiveDay] = useState<string>(SCHEDULE_DAYS[0].id);
  const current = SCHEDULE_DAYS.find((d) => d.id === activeDay) ?? SCHEDULE_DAYS[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Immersion Schedule">
        {SCHEDULE_DAYS.map((day) => {
          const active = day.id === activeDay;
          return (
            <button
              key={day.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveDay(day.id)}
              className={`rounded-md border px-4 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "border-stage bg-stage text-on-dark"
                  : "border-border-subtle bg-surface text-ink hover:bg-stone"
              }`}
            >
              {day.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="rounded-2xl border border-border-subtle bg-surface p-6">
        <h3 className="font-display text-xl font-bold text-ink">{current.title}</h3>
        <ul className="mt-4 space-y-2.5">
          {current.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-ink-secondary">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const formatInr = (n: number) =>
  `₹${new Intl.NumberFormat("en-IN").format(n)}`;

export function CohortBudgetEstimator({
  onEstimatedStudentsChange,
}: {
  onEstimatedStudentsChange?: (students: number) => void;
}) {
  const [students, setStudents] = useState(20);
  const [days, setDays] = useState(2);

  function updateStudents(raw: number) {
    const clamped = Math.max(20, Math.min(500, Number.isFinite(raw) ? Math.round(raw) : 20));
    setStudents(clamped);
    onEstimatedStudentsChange?.(clamped);
  }

  function updateDays(raw: number) {
    const clamped = Math.max(2, Math.min(7, Number.isFinite(raw) ? Math.round(raw) : 2));
    setDays(clamped);
  }

  const perStudent = days * STARTING_RATE_PER_DAY;
  const total = students * perStudent;

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm sm:p-8">
      <div className="flex items-center gap-2 text-xs font-semibold text-terracotta">
        <Calculator className="h-4 w-4" aria-hidden="true" />
        Cohort Budget Estimator
      </div>
      <h3 className="mt-1 font-display text-2xl font-bold text-ink">
        Estimate your starting cohort investment
      </h3>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label
            htmlFor="est-students"
            className="block text-xs font-semibold text-ink-secondary"
          >
            Cohort size (minimum 20 students)
          </label>
          <input
            id="est-students"
            type="number"
            min={20}
            max={500}
            value={students}
            onChange={(e) => updateStudents(Number(e.target.value))}
            onBlur={(e) => updateStudents(Number(e.target.value))}
            className="mt-2 w-full rounded-md border border-border-subtle bg-ivory px-3.5 py-2.5 text-base font-semibold tabular-nums text-ink"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[20, 40, 60].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => updateStudents(preset)}
                className="rounded-md border border-border-subtle bg-ivory px-2.5 py-1 text-xs font-medium text-ink hover:bg-stone"
              >
                {preset} students
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="est-days"
            className="block text-xs font-semibold text-ink-secondary"
          >
            Programme duration (2 to 7 days)
          </label>
          <input
            id="est-days"
            type="number"
            min={2}
            max={7}
            value={days}
            onChange={(e) => updateDays(Number(e.target.value))}
            onBlur={(e) => updateDays(Number(e.target.value))}
            className="mt-2 w-full rounded-md border border-border-subtle bg-ivory px-3.5 py-2.5 text-base font-semibold tabular-nums text-ink"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[2, 4, 7].map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={days === d}
                onClick={() => updateDays(d)}
                className={`rounded-md border px-3 py-1 text-xs font-semibold ${
                  days === d
                    ? "border-stage bg-stage text-on-dark"
                    : "border-border-subtle bg-ivory text-ink hover:bg-stone"
                }`}
              >
                {d} days
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        aria-live="polite"
        aria-atomic="true"
        className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-border-subtle bg-ivory p-5 sm:grid-cols-2"
      >
        <div>
          <p className="text-xs font-medium text-ink-muted">Starting rate per student</p>
          <p className="mt-1 font-display text-2xl font-bold tabular-nums text-ink">
            {formatInr(perStudent)}
          </p>
          <p className="text-xs text-ink-muted">
            {days} days × {formatInr(STARTING_RATE_PER_DAY)} / day
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-ink-muted">
            Estimated cohort total (starting)
          </p>
          <p className="mt-1 font-display text-3xl font-bold tabular-nums text-terracotta">
            {formatInr(total)}
          </p>
          <p className="text-xs text-ink-muted">
            For {students} students over {days} days
          </p>
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-ink-muted">
        This is a starting estimate, not a formal quote. Final quotes scale with accommodation
        tier, custom technical workshops, and extended industry visits.
      </p>
    </div>
  );
}

export function ImmersionProposalForm() {
  const [university, setUniversity] = useState("");
  const [coordinator, setCoordinator] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cohortSize, setCohortSize] = useState("20");
  const [preferredMonth, setPreferredMonth] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (university.trim().length < 2 || coordinator.trim().length < 2) {
      setError("Please enter your university/college name and coordinator name.");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid official email address.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a 10-digit phone or WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          path: "campus",
          name: coordinator.trim(),
          email: email.trim(),
          phone: phone.trim(),
          organization: university.trim(),
          cohortSize,
          preferredMonth: preferredMonth.trim(),
          agreedToPrivacy: true,
          message: `University Immersion Proposal — Cohort: ${cohortSize}, Preferred month: ${preferredMonth || "Flexible"}`,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Unable to submit proposal request right now.");
      } else {
        setReferenceId(data.referenceId ?? `IU-${Date.now().toString(36).toUpperCase()}`);
      }
    } catch {
      setError("Network error while sending. You can use WhatsApp directly below.");
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappSummary = [
    `Hello InteractUp Team,`,
    `We would like to request a University Immersion Program (New Delhi Edition) proposal.`,
    `Institution: ${university || "College / University"}`,
    `Coordinator: ${coordinator || "Faculty / Coordinator"}`,
    `Cohort Size: ${cohortSize || "20+"} students`,
    preferredMonth ? `Preferred Month: ${preferredMonth}` : null,
    referenceId ? `Ref: ${referenceId}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  if (referenceId) {
    return (
      <div className="rounded-2xl border border-forest/40 bg-surface p-6 sm:p-8">
        <div className="flex items-center gap-2.5 text-forest">
          <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
          <h3 className="font-display text-2xl font-bold">Proposal Request Recorded</h3>
        </div>
        <p className="mt-3 text-sm text-ink-secondary">
          Thank you, <strong className="text-ink">{coordinator}</strong>. Your inquiry for{" "}
          <strong className="text-ink">{university}</strong> is saved under reference{" "}
          <code className="rounded bg-stone px-1.5 py-0.5 text-xs font-semibold text-ink">
            {referenceId}
          </code>
          .
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={buildWhatsAppPrefillUrl(whatsappSummary)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-terracotta px-5 py-2.5 text-sm font-semibold text-on-dark hover:bg-terracotta-hover"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Open WhatsApp now ({CONTACT.whatsappNumberDisplay})
          </a>
          <button
            type="button"
            onClick={() => setReferenceId(null)}
            className="rounded-md border border-border-subtle bg-ivory px-4 py-2.5 text-sm font-semibold text-ink hover:bg-stone"
          >
            Edit / Send Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm sm:p-8"
      noValidate
    >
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

      <h3 className="font-display text-2xl font-bold text-ink">Request University Proposal</h3>
      <p className="mt-1 text-sm text-ink-secondary">
        Share your institution details and cohort window. You can also connect on WhatsApp after
        submitting.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="imm-uni" className="block text-xs font-semibold text-ink-secondary">
            University or college name *
          </label>
          <input
            id="imm-uni"
            type="text"
            required
            value={university}
            onChange={(e) => setUniversity(e.target.value)}
            placeholder="Your institution name"
            className="mt-1.5 w-full rounded-md border border-border-subtle bg-ivory px-3.5 py-2.5 text-sm text-ink"
          />
        </div>

        <div>
          <label htmlFor="imm-coord" className="block text-xs font-semibold text-ink-secondary">
            Faculty or coordinator *
          </label>
          <input
            id="imm-coord"
            type="text"
            required
            value={coordinator}
            onChange={(e) => setCoordinator(e.target.value)}
            placeholder="Name & designation"
            className="mt-1.5 w-full rounded-md border border-border-subtle bg-ivory px-3.5 py-2.5 text-sm text-ink"
          />
        </div>

        <div>
          <label htmlFor="imm-email" className="block text-xs font-semibold text-ink-secondary">
            Official email *
          </label>
          <input
            id="imm-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="dean@university.edu.in"
            className="mt-1.5 w-full rounded-md border border-border-subtle bg-ivory px-3.5 py-2.5 text-sm text-ink"
          />
        </div>

        <div>
          <label htmlFor="imm-phone" className="block text-xs font-semibold text-ink-secondary">
            Phone or WhatsApp *
          </label>
          <input
            id="imm-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="mt-1.5 w-full rounded-md border border-border-subtle bg-ivory px-3.5 py-2.5 text-sm text-ink"
          />
        </div>

        <div>
          <label htmlFor="imm-cohort" className="block text-xs font-semibold text-ink-secondary">
            Cohort size
          </label>
          <input
            id="imm-cohort"
            type="number"
            min={20}
            value={cohortSize}
            onChange={(e) => setCohortSize(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-border-subtle bg-ivory px-3.5 py-2.5 text-sm text-ink"
          />
        </div>

        <div>
          <label htmlFor="imm-month" className="block text-xs font-semibold text-ink-secondary">
            Preferred month
          </label>
          <input
            id="imm-month"
            type="text"
            value={preferredMonth}
            onChange={(e) => setPreferredMonth(e.target.value)}
            placeholder="e.g., February 2027"
            className="mt-1.5 w-full rounded-md border border-border-subtle bg-ivory px-3.5 py-2.5 text-sm text-ink"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-md bg-terracotta/10 px-3.5 py-2 text-sm text-terracotta">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-md bg-terracotta px-5 py-2.5 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover disabled:opacity-60"
        >
          {submitting ? "Submitting..." : "Submit Proposal Request"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <a
          href={buildWhatsAppPrefillUrl(whatsappSummary)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-ivory px-4 py-2.5 text-sm font-semibold text-ink hover:bg-stone"
        >
          <Phone className="h-4 w-4 text-forest" aria-hidden="true" />
          Message on WhatsApp
        </a>
      </div>
    </form>
  );
}
