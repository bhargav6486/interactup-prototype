"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Cookie } from "lucide-react";
import { m } from "motion/react";

const COOKIE_BANNER_KEY = "interactup-cookie-consent";
const COOKIE_BANNER_VERSION = "1";
const emptySubscribe = () => () => {};

function getInitialConsent(): "accepted" | "rejected" | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(COOKIE_BANNER_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (parsed.version === COOKIE_BANNER_VERSION) {
        return parsed.choice;
      }
    } catch {
      // invalid stored value
    }
  }
  return null;
}

function getInitialShowBanner(): boolean {
  if (typeof window === "undefined") return false;
  const stored = localStorage.getItem(COOKIE_BANNER_KEY);
  if (!stored) return true;
  try {
    const parsed = JSON.parse(stored);
    return parsed.version !== COOKIE_BANNER_VERSION;
  } catch {
    return true;
  }
}

export function CookieConsentBanner() {
  // Reading localStorage in a snapshot keeps server and client render identical:
  // the server snapshot hides the banner, the client snapshot reveals it.
  const storedConsent = useSyncExternalStore(emptySubscribe, getInitialConsent, () => null);
  const showBanner = useSyncExternalStore(emptySubscribe, getInitialShowBanner, () => false);
  const [choice, setChoice] = useState<"accepted" | "rejected" | null>(null);

  const handleChoice = (next: "accepted" | "rejected") => {
    localStorage.setItem(
      COOKIE_BANNER_KEY,
      JSON.stringify({ version: COOKIE_BANNER_VERSION, choice: next })
    );
    setChoice(next);
  };

  if (!showBanner || choice || storedConsent) return null;

  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 md:bottom-6 md:left-auto md:right-6 md:max-w-md"
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
    >
      <div className="glass-strong rounded-[20px] border border-border-subtle p-5 shadow-xl">
        <div className="flex items-start gap-3">
          <div className="shrink-0 mt-0.5 text-terracotta" aria-hidden="true">
            <Cookie className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-ink">We value your privacy</p>
            <p className="mt-1 text-sm text-ink-secondary">
              We use essential cookies to make our site work. With your consent, we may also use
              non-essential cookies for analytics (Google Analytics) to understand how visitors use
              our site and improve your experience.
            </p>
            <p className="mt-2 text-xs text-ink-muted">
              Read our{" "}
              <a href="/privacy" className="font-semibold text-terracotta underline hover:text-terracotta-hover">
                Privacy Policy
              </a>{" "}
              for full details on what data we collect and how we use it.
            </p>
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => handleChoice("accepted")}
            className="btn-primary-glass inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={() => handleChoice("rejected")}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-border-subtle bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-stone"
          >
            Reject non-essential
          </button>
        </div>
      </div>
    </m.div>
  );
}

export function useCookieConsent(): "accepted" | "rejected" | null {
  return getInitialConsent();
}