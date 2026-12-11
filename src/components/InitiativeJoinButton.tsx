"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useCollaborate } from "./SiteShell";

interface InitiativeJoinButtonProps {
  initiativeName: string;
  isPartnerPath?: boolean;
}

export function InitiativeJoinButton({
  initiativeName,
  isPartnerPath = false,
}: InitiativeJoinButtonProps) {
  const { openCollaborate } = useCollaborate();

  return (
    <button
      type="button"
      onClick={() =>
        openCollaborate(isPartnerPath ? "partner" : "member", {
          sourcePage: "initiative-detail",
          selectedCircle: initiativeName,
        })
      }
      className="btn-primary-glass press inline-flex min-h-[48px] items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-base font-semibold text-surface transition-colors hover:bg-terracotta-hover"
    >
      {isPartnerPath ? "Inquire / Scope Project" : `Join ${initiativeName}`}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
