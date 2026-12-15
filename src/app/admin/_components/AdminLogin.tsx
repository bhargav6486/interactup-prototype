"use client";

import React, { useState } from "react";
import { Eye, EyeOff, LockKeyhole, ShieldCheck } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { ThemeToggle } from "@/components/ThemeToggle";

export function AdminLogin() {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, password }),
        cache: "no-store",
      });
      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;
      if (!response.ok || !payload?.ok) {
        setError(payload?.error ?? "Sign-in failed. Please try again.");
        setBusy(false);
        return;
      }
      window.location.reload();
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
      setBusy(false);
    }
  }

  return (
    <div
      className="flex min-h-screen items-center justify-center px-4 py-12"
      style={{
        backgroundImage:
          "radial-gradient(60% 50% at 12% 10%, rgb(194 65 12 / 0.09) 0%, transparent 70%)," +
          "radial-gradient(55% 45% at 88% 20%, rgb(15 81 50 / 0.08) 0%, transparent 70%)," +
          "radial-gradient(60% 50% at 78% 85%, rgb(251 146 60 / 0.09) 0%, transparent 72%)",
      }}
    >
      <div className="hero-stagger w-full max-w-md">
        <div className="hero-rise mb-4 flex justify-end">
          <ThemeToggle showLabel />
        </div>

        <div className="hero-rise mb-6 flex justify-center">
          <BrandMark className="h-10 w-auto" />
        </div>

        <div className="hero-rise rounded-2xl border border-border-subtle bg-surface p-6 shadow-lg sm:p-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest/10 text-forest">
              <LockKeyhole className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-semibold text-ink">Admin console</h1>
              <p className="text-sm text-ink-muted">Sign in with your admin ID and password.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <p
                role="alert"
                className="rounded-xl border border-terracotta/30 bg-terracotta/10 px-4 py-3 text-sm font-medium text-terracotta"
              >
                {error}
              </p>
            )}

            <div>
              <label
                htmlFor="admin-id"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-ink-muted"
              >
                Admin ID
              </label>
              <input
                id="admin-id"
                name="admin-id"
                type="text"
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                required
                value={id}
                onChange={(event) => setId(event.target.value)}
                className="min-h-[48px] w-full rounded-xl border border-border-subtle bg-ivory px-4 py-2 text-base text-ink outline-none transition-colors placeholder:text-ink-muted/60 focus:border-terracotta"
                placeholder="Your admin ID"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-ink-muted"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  name="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="min-h-[48px] w-full rounded-xl border border-border-subtle bg-ivory px-4 py-2 pr-12 text-base text-ink outline-none transition-colors placeholder:text-ink-muted/60 focus:border-terracotta"
                  placeholder="Your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted hover:bg-stone"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="mt-2 min-h-[48px] w-full rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover disabled:opacity-60"
            >
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" aria-hidden="true" />
            Credentials are checked on the server. Sessions are HMAC-signed, HttpOnly, and expire
            after 8 hours.
          </p>
        </div>

        <p className="hero-rise mt-4 text-center text-xs text-ink-muted">
          This console is unlisted and excluded from search engines.
        </p>
      </div>
    </div>
  );
}
