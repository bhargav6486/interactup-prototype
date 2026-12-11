import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Lock } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Member Portal (Stub)",
  description: "Separated member & admin portal entry stub.",
};

export default function PortalStubPage() {
  return (
    <>
      <PageHeader
        eyebrow="Separated Internal Route"
        title="Member & Admin Portal"
        description="Member login and admin consoles are intentionally separated from the public NGO website to keep the public experience fast, clear, and focused."
      />
      <section className="mx-auto max-w-[var(--max-width)] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="max-w-md rounded-[20px] border border-border-subtle bg-surface p-6">
          <div className="flex items-center gap-2 text-ink-muted">
            <Lock className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs font-semibold text-ink-muted">
              Non-functional UI stub
            </span>
          </div>
          <h2 className="mt-3 font-display text-xl font-bold text-ink">
            Authentication Disabled in Round 1
          </h2>
          <p className="mt-2 text-sm text-ink-secondary">
            Per project scope, no Firebase or external auth backend is wired to this static stub.
            Public visitors can use all Practice Studio tools and Collaborate forms without signing in.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex rounded-full bg-stage px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-ink-secondary"
          >
            Return to Public Home
          </Link>
        </div>
      </section>
    </>
  );
}
