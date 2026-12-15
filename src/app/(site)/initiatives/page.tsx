import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { CONTACT } from "@/data/contact";
import { getInitiatives } from "@/lib/content";
import { serializeJsonLd } from "@/lib/json-ld";
import { PageHeader } from "@/components/PageHeader";
import { InitiativeExplorer } from "@/components/InitiativeExplorer";

export const metadata: Metadata = {
  title: "13 Initiatives — Voice, Careers, Ventures & Global Circles",
  description:
    "Explore InteractUp's 13 initiatives across Voice & Stage, Career & Live Audits, Ventures & Mind, and Global & Social.",
  alternates: {
    canonical: "/initiatives",
  },
  openGraph: {
    title: "13 Initiatives | InteractUp",
    description:
      "InteractUp is a free, inclusive community open to students across every stream and working professionals.",
    type: "website",
    locale: "en_IN",
    url: "/initiatives",
  },
};

const JOIN_STEPS = [
  {
    step: "1",
    title: "Join the official WhatsApp community",
    action: {
      label: "Open WhatsApp community",
      href: CONTACT.whatsappCommunityUrl,
      external: true,
    },
  },
  {
    step: "2",
    title: "Find your circle with the matcher",
    action: {
      label: "Open Circle Matcher",
      href: "/practice#matcher",
      external: false,
    },
  },
  {
    step: "3",
    title: "Show up weekly",
    action: null,
  },
] as const;

export default async function InitiativesPage() {
  const initiatives = await getInitiatives();

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "InteractUp 13 Initiatives",
    numberOfItems: initiatives.length,
    itemListElement: initiatives.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      description: item.description,
      url: `${CONTACT.siteUrl}/initiatives#${item.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(itemListSchema) }}
      />

      <PageHeader
        indexNumber="01"
        eyebrow="13 Initiatives"
        title="Four structured tracks from first voice to national leadership."
        description="InteractUp is a free, inclusive community open to students across every stream and working professionals. Find the circle that fits you."
      />

      <section className="section-clip mx-auto max-w-[var(--max-width)] space-y-12 px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <InitiativeExplorer items={initiatives} />

        {/* B6. How to join strip */}
        <div className="glass rounded-[20px] p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-[0.04em] text-forest">How to join</p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-ink">
            Three simple steps to get started
          </h2>
          <ol className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {JOIN_STEPS.map((item) => (
              <li
                key={item.step}
                className="glass-strong flex flex-col justify-between rounded-[16px] p-5"
              >
                <div>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-stage text-xs font-bold tabular-nums text-on-dark">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                </div>
                {item.action && (
                  <div className="mt-4">
                    {item.action.external ? (
                      <a
                        href={item.action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-terracotta"
                      >
                        {item.action.label}
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={item.action.href}
                        className="link-underline inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-terracotta"
                      >
                        {item.action.label}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
