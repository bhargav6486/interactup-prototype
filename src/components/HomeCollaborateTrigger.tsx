"use client";

import React from "react";
import { useCollaborate } from "./SiteShell";

export function HomeCollaborateTrigger() {
  const { openCollaborate } = useCollaborate();

  return (
    <button
      type="button"
      onClick={() => openCollaborate("member")}
      className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-stone"
    >
      Collaborate / Join
    </button>
  );
}
