import React from "react";
import type { Metadata } from "next";
import { Shield } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms of use for InteractUp's website, practice tools, campus chapters, and partner projects.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        title="Terms & Conditions."
        description="By using InteractUp's website, practice tools, or inquiry forms, you agree to these terms. Please read them carefully."
      />
      <section className="clip-reveal mx-auto max-w-[var(--max-width)] space-y-6 px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <div className="flex items-center gap-2 text-forest">
            <Shield className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-ink">
              1. Acceptance of Terms
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            InteractUp is a registered national-level youth NGO. By accessing or using our website, practice tools
            (/practice), inquiry forms (Collaborate drawer), or any associated services, you acknowledge that you have
            read, understood, and agree to be bound by these Terms and Conditions.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">2. Eligibility</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            Our services are intended for students, young professionals, campuses, and partner organizations in India.
            You must be at least 10 years old to use our inquiry forms. Applicants under 18 must provide explicit
            parental or legal guardian consent before submitting any form.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">3. Practice Studio — Zero-Tracking Guarantee</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            All tools on <strong>/practice</strong> (Impromptu Challenge, Circle Matcher, Streak Simulator, LinkedIn
            Post Studio) run entirely in your browser. No audio, microphone input, or typed content is recorded,
            transmitted, or stored on our servers. Your practice sessions remain completely private to you.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">4. Inquiry Forms & Data Handling</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            When you submit an inquiry via the Collaborate drawer, we collect only the information you provide:
            name, email, optional phone, age, city, organization, role, and message. This data is used solely to
            respond to membership, campus chapter, or partner project requests. We do not sell or share this data
            with third parties except as required by law. See our <a href="/privacy" className="font-semibold text-terracotta underline">Privacy Policy</a> for details.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">5. Intellectual Property</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            All content on this website—including text, graphics, logos, icons, images, and software—is the property
            of InteractUp or its licensors and is protected by Indian and international copyright laws. You may not
            reproduce, distribute, or create derivative works without prior written permission, except for personal,
            non-commercial use or as permitted under fair dealing provisions.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-stone/60 p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-ink">6. Disclaimer & Limitation of Liability</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            Our website and tools are provided “as is” without warranties of any kind. InteractUp is a volunteer-driven
            NGO and does not guarantee uninterrupted or error-free access. To the maximum extent permitted by law,
            InteractUp shall not be liable for any indirect, incidental, or consequential damages arising from your
            use of the site or tools.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">7. Governing Law & Dispute Resolution</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            These terms are governed by the laws of India. Any disputes arising from or relating to these terms or
            your use of our services shall be subject to the exclusive jurisdiction of the courts in New Delhi, India.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">8. Changes to Terms</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            We may update these terms from time to time. The updated version will be posted on this page with a
            revised effective date. Continued use of the site after changes constitutes acceptance of the new terms.
          </p>
        </div>

        <div className="rounded-[20px] border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">9. Contact</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            For questions about these terms, contact us via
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