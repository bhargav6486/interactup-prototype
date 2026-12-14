import React from "react";
import type { Metadata } from "next";
import { Shield } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description: "InteractUp's refund and cancellation policy for memberships, campus chapters, and partner projects.",
};

export default function RefundPage() {
  return (
    <>
      <PageHeader
        title="Refund & Cancellation Policy."
        description="InteractUp is a 100% free, volunteer-driven NGO. This policy outlines our terms for memberships, campus chapters, and partner collaborations."
      />
      <section className="clip-reveal mx-auto max-w-[var(--max-width)] space-y-6 px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <div className="flex items-center gap-2 text-forest">
            <Shield className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-ink">
              1. 100% Free — No Fees, No Refunds Needed
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            InteractUp does not charge any fees for membership, access to practice tools, campus chapter affiliation,
            or participation in live projects. All our services are completely free and inclusive. Since there are no
            payments collected from members, students, or campus chapters, there are no refunds to process.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">2. Campus Chapter Affiliation</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            Campus chapters operate under a Memorandum of Understanding (MoU) with InteractUp. Either party may
            terminate the affiliation with 30 days’ written notice. Upon termination, the campus chapter must cease
            using the InteractUp brand, logos, and proprietary materials. No financial compensation is involved on
            either side.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">3. Partner Project Collaborations</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            Partner projects (live audits, market research, campus activations) are governed by a separate
            Project Agreement between InteractUp and the partner organization. Terms including scope, deliverables,
            timelines, and any fee structures (if applicable) are defined in that agreement. Cancellation terms
            follow the specific Project Agreement. For standard collaborations, either party may terminate with
            15 days’ written notice.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">4. Event Registrations</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            InteractUp events (immersions, meetups, workshops) are free to attend. If you register and cannot
            attend, please notify us as early as possible so we can offer the spot to someone on the waitlist.
            No refunds apply as there is no charge.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-stone/60 p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-ink">5. Third-Party Payments (If Any)</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            If a partner project involves a third-party payment gateway (e.g., for ticketed partner events), the
            refund terms of that specific gateway and event organizer apply. InteractUp does not process or hold
            those funds directly. Details will be communicated per event.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">6. Data Deletion Requests</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            While not a “refund,” you may request deletion of your inquiry data at any time under our
            <a href="/privacy" className="font-semibold text-terracotta underline">Privacy Policy</a>. We will
            process such requests within 7 business days.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">7. Governing Law</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            This policy is governed by the laws of India and the Consumer Protection (E-Commerce) Rules 2020.
            Disputes are subject to the jurisdiction of courts in New Delhi, India.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">8. Contact</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            For questions about this policy, contact us via
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="font-semibold text-terracotta underline">
              WhatsApp (+91 98765 43210)
            </a>
            or email <a href="mailto:legal@interactup.in" className="font-semibold text-terracotta underline">legal@interactup.in</a>.
          </p>
        </div>
      </section>
    </>
  );
}