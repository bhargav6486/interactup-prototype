"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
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
      className="btn-primary-glass press group inline-flex min-h-[48px] items-center gap-3 rounded-full bg-terracotta py-2 pl-5 pr-2 text-base font-semibold text-surface transition-colors duration-150 hover:bg-terracotta-hover"
    >
      <span className="relative block h-5 overflow-hidden leading-5">
        <span className="flex flex-col transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1/2">
          <span className="block h-5 leading-5">{label}</span>
          <span className="block h-5 leading-5" aria-hidden="true">
            {label}
          </span>
        </span>
      </span>
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface text-terracotta transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-45"
        aria-hidden="true"
      >
        <ArrowRight className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}
