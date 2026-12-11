import React from "react";
import type { Metadata } from "next";
import { Shield } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SITE_META } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How InteractUp handles member, campus, and partner inquiries, under-18 parental consent, and privacy-first Practice Studio tools.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        indexNumber="01"
        eyebrow="Privacy & Youth Safety"
        title="Privacy Policy & Consent Standards."
        description="InteractUp collects only the minimum information required to respond to member, campus chapter, and partner inquiries."
      />
      <section className="clip-reveal mx-auto max-w-[var(--max-width)] space-y-6 px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <div className="flex items-center gap-2 text-forest">
            <Shield className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-ink">
              1. Practice Studio (Zero-Tracking Guarantee)
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            All tools on <strong>/practice</strong> (30-Second Impromptu Challenge, Circle Matcher,
            Streak Simulator, and LinkedIn Post Studio) run 100% locally in your browser. No audio,
            microphone input, or self-reflection notes are recorded or sent to any server.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">
            2. Inquiry Forms &amp; Under-18 Parental Consent
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            When you submit an inquiry via the Collaborate drawer, we collect your name, email,
            age, optional campus/organization, city, and message solely to coordinate membership,
            campus chapters, or live project partnerships. Applicants under 18 years of age must
            confirm parent or legal guardian consent before submitting.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-stone/60 p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-ink">
            3. Data Deletion &amp; Contact
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            You may request access, correction, or deletion of your inquiry data at any time by
            contacting InteractUp directly via WhatsApp at{" "}
            <a
              href={SITE_META.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-terracotta hover:underline"
            >
              {SITE_META.phone}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
