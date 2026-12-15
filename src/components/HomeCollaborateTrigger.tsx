"use client";

import React from "react";
import { useCollaborate } from "./SiteShell";

interface HomeCollaborateTriggerProps {
  label?: string;
  sourcePage?: string;
}

export function HomeCollaborateTrigger({
  label = "Join free",
  sourcePage = "hero",
}: HomeCollaborateTriggerProps) {
  const { openCollaborate } = useCollaborate();

  return (
    <button
      type="button"
      onClick={() => openCollaborate("member", { sourcePage })}
      className="btn btn-accent"
    >
      {label}
    </button>
  );
}
