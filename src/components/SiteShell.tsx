"use client";

import React, { createContext, useContext, useState } from "react";
import { CollaborateDrawer, CollaboratePath } from "./CollaborateDrawer";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

interface CollaborateContextValue {
  openCollaborate: (path?: CollaboratePath) => void;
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

  function openCollaborate(path: CollaboratePath = "member") {
    setInitialPath(path);
    setDrawerOpen(true);
  }

  return (
    <CollaborateContext.Provider value={{ openCollaborate }}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-stage focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ivory"
      >
        Skip to main content
      </a>
      <Navbar onOpenCollaborate={() => openCollaborate("member")} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer onOpenCollaborate={openCollaborate} />
      <CollaborateDrawer
        isOpen={drawerOpen}
        initialPath={initialPath}
        onClose={() => setDrawerOpen(false)}
      />
    </CollaborateContext.Provider>
  );
}
