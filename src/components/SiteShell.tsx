"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { LazyMotion, MotionConfig } from "motion/react";
import { CollaborateDrawer, type CollaboratePath } from "./CollaborateDrawer";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { CookieConsentBanner } from "./CookieConsentBanner";

const loadDomMax = () => import("motion/react").then((mod) => mod.domMax);

export interface CollaborateContextData {
  sourcePage?: string;
  selectedCircle?: string;
  selectedVertical?: string;
  targetHubs?: string[];
  prefillOrganization?: string;
  /** Partner path: project tracks chosen in the brief builder. */
  selectedTracks?: string[];
  /** Partner path: the required "What are you looking for" answer. */
  lookingFor?: string;
}

interface CollaborateContextValue {
  openCollaborate: (path?: CollaboratePath, context?: CollaborateContextData) => void;
}

const CollaborateContext = createContext<CollaborateContextValue>({
  openCollaborate: () => {},
});

export function useCollaborate() {
  return useContext(CollaborateContext);
}

/**
 * Public site chrome. Only mounted by the `(site)` layout so the isolated
 * `/admin` routes never render the navbar, footer, drawer, cookie banner, or
 * analytics.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [initialPath, setInitialPath] = useState<CollaboratePath>("member");
  const [collabContext, setCollabContext] = useState<CollaborateContextData | undefined>(
    undefined
  );

  const openCollaborate = useCallback(
    (path: CollaboratePath = "member", context?: CollaborateContextData) => {
      setInitialPath(path);
      setCollabContext(context);
      setDrawerOpen(true);
    },
    []
  );

  return (
    <LazyMotion features={loadDomMax} strict>
      <MotionConfig reducedMotion="user">
        <CollaborateContext.Provider value={{ openCollaborate }}>
          <div className="glass-backdrop" aria-hidden="true" />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-stage focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-dark"
          >
            Skip to main content
          </a>
          <ScrollProgressBar />
          <Navbar onOpenCollaborate={() => openCollaborate("member", { sourcePage: "navbar" })} />
          <main id="main-content" className="flex-1 pb-24 md:pb-0">
            {children}
          </main>
          <Footer onOpenCollaborate={openCollaborate} />
          <CollaborateDrawer
            isOpen={drawerOpen}
            initialPath={initialPath}
            contextData={collabContext}
            onClose={() => setDrawerOpen(false)}
          />
          <CookieConsentBanner />
          <GoogleAnalytics />
        </CollaborateContext.Provider>
      </MotionConfig>
    </LazyMotion>
  );
}

function GoogleAnalytics() {
  const [consent] = useState<"accepted" | "rejected" | null>(() => {
    if (typeof window === "undefined") return null;
    const stored = localStorage.getItem("interactup-cookie-consent");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.version === "1") {
          return parsed.choice;
        }
      } catch {
        // ignore
      }
    }
    return null;
  });

  useEffect(() => {
    if (consent !== "accepted") return;

    // Load Google Analytics only after consent
    const script1 = document.createElement("script");
    script1.async = true;
    script1.src = "https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX";
    document.head.appendChild(script1);

    const win = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
    win.dataLayer = win.dataLayer || [];
    function gtag(...args: unknown[]) {
      win.dataLayer!.push(args);
    }
    win.gtag = gtag;
    gtag("js", new Date());
    gtag("config", "G-XXXXXXXXXX");

    return () => {
      document.head.removeChild(script1);
    };
  }, [consent]);

  return null;
}
