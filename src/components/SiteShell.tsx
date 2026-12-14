"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { LazyMotion, MotionConfig } from "motion/react";
import { CollaborateDrawer, type CollaboratePath } from "./CollaborateDrawer";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ScrollProgressBar } from "./ScrollProgressBar";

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
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-stage focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ivory"
          >
            Skip to main content
          </a>
          <ScrollProgressBar />
          <Navbar onOpenCollaborate={() => openCollaborate("member", { sourcePage: "navbar" })} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer onOpenCollaborate={openCollaborate} />
          <CollaborateDrawer
            isOpen={drawerOpen}
            initialPath={initialPath}
            contextData={collabContext}
            onClose={() => setDrawerOpen(false)}
          />
        </CollaborateContext.Provider>
      </MotionConfig>
    </LazyMotion>
  );
}
