"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useCollaborate } from "./SiteShell";

export function CampusCtaButton() {
  const { openCollaborate } = useCollaborate();

  return (
    <button
      type="button"
      onClick={() => openCollaborate("campus", { sourcePage: "campuses-hero" })}
      className="inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-terracotta-hover"
    >
      Launch a Campus Chapter
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
