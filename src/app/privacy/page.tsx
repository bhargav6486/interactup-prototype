import React from "react";
import type { Metadata } from "next";
import { Shield } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SITE_META } from "@/data/site";

const GR_O = { name: "Priya Sharma", designation: "Data Protection Officer", email: "priya.sharma@interactup.in", phone: "+91 98765 43210" };

const THIRD_PARTY = [
  { name: "Google Analytics", purpose: "Aggregate site usage statistics", data: "IP address (anonymised), page views, device/browser info", url: "https://policies.google.com/privacy" },
  { name: "WhatsApp Business API (Meta)", purpose: "Direct inquiry routing via WhatsApp", data: "Phone number, message content", url: "https://www.whatsapp.com/legal/privacy-policy" },
  { name: "Vercel Analytics", purpose: "Performance and Core Web Vitals monitoring", data: "Page views, load timings (no personal identifiers)", url: "https://vercel.com/legal/privacy-policy" },
];

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How InteractUp handles member, campus, and partner inquiries, under-18 parental consent, and privacy-first Practice Studio tools.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="Privacy Policy &amp; Consent Standards."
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

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">
            3. Cookies &amp; Third-Party Services
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            We use a cookie consent banner. Non-essential cookies (analytics) load only after you
            accept. Essential cookies (session, consent preference) load without consent.
          </p>
          <table className="mt-4 w-full text-sm text-left border border-border-subtle rounded-lg overflow-hidden">
            <thead className="bg-stone/60">
              <tr>
                <th className="px-3 py-2 font-semibold text-ink">Service</th>
                <th className="px-3 py-2 font-semibold text-ink">Purpose</th>
                <th className="px-3 py-2 font-semibold text-ink">Data Shared</th>
                <th className="px-3 py-2 font-semibold text-ink">Policy</th>
              </tr>
            </thead>
            <tbody>
              {THIRD_PARTY.map((svc) => (
                <tr key={svc.name} className="border-t border-border-subtle">
                  <td className="px-3 py-2 font-medium text-ink">{svc.name}</td>
                  <td className="px-3 py-2 text-ink-secondary">{svc.purpose}</td>
                  <td className="px-3 py-2 text-ink-secondary">{svc.data}</td>
                  <td className="px-3 py-2"><a href={svc.url} target="_blank" rel="noopener noreferrer" className="text-terracotta underline hover:text-terracotta-hover">Link</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-stone/60 p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-ink">
            4. Data Deletion &amp; Contact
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

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">
            5. Grievance Officer (DPDP Act 2023 / SPDI Rules 2011)
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            In compliance with the Digital Personal Data Protection Act 2023 and the IT (SPDI) Rules
            2011, InteractUp has appointed a Grievance Officer to handle data protection complaints:
          </p>
          <dl className="mt-3 space-y-2 text-sm text-ink-secondary">
            <div className="flex gap-2"><dt className="font-semibold text-ink">Name:</dt><dd>{GR_O.name}</dd></div>
            <div className="flex gap-2"><dt className="font-semibold text-ink">Designation:</dt><dd>{GR_O.designation}</dd></div>
            <div className="flex gap-2"><dt className="font-semibold text-ink">Email:</dt><dd><a href={"mailto:" + GR_O.email} className="text-terracotta underline hover:text-terracotta-hover">{GR_O.email}</a></dd></div>
            <div className="flex gap-2"><dt className="font-semibold text-ink">Phone:</dt><dd><a href={"tel:" + GR_O.phone} className="text-terracotta underline hover:text-terracotta-hover">{GR_O.phone}</a></dd></div>
          </dl>
          <p className="mt-3 text-sm text-ink-secondary">
            Complaints are acknowledged within 48 hours and resolved within 30 days as per the
            Consumer Protection (E-Commerce) Rules 2020.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">
            6. Legal Basis &amp; Retention
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            We process inquiry data on the basis of your explicit consent (DPDP Act 2023, Section 6).
            Data is retained only as long as needed to respond to your inquiry or as required by law,
            after which it is securely deleted.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">
            7. Children&apos;s Data
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            We do not knowingly collect data from children under 10. Applicants aged 10–17 must
            provide verifiable parental consent via the explicit checkbox in the Collaborate drawer.
            If we discover we have collected data from a child without consent, we will delete it
            promptly.
          </p>
        </div>
      </section>
    </>
  );
}