import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import type { InitiativeDetail } from "@/data/initiatives";
import { getInitiativeBySlug, getInitiatives } from "@/lib/content";
import { getItems } from "@/lib/admin/store";
import { PageHeader } from "@/components/PageHeader";
import { InitiativeJoinButton } from "@/components/InitiativeJoinButton";

// Slugs can be created from /admin after a build, so this route must be able to
// render a param that was not known at build time (and still 404 cleanly when
// the initiative does not exist). Known slugs are still prerendered.
export const instant = false;

export async function generateStaticParams() {
  const initiatives = await getItems<InitiativeDetail>("initiatives");
  return initiatives.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const initiative = await getInitiativeBySlug(slug);
  if (!initiative) return { title: "Initiative Not Found" };
  return {
    title: initiative.name,
    description: `${initiative.name} (${initiative.track}) — ${initiative.description}`,
  };
}

export default async function InitiativeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [initiative, allInitiatives] = await Promise.all([
    getInitiativeBySlug(slug),
    getInitiatives(),
  ]);
  if (!initiative) notFound();

  const related = initiative.relatedSlugs
    .map((relSlug) => allInitiatives.find((item) => item.slug === relSlug))
    .filter((item): item is InitiativeDetail => Boolean(item));

  return (
    <>
      <PageHeader
        indexNumber="01"
        eyebrow={initiative.track}
        title={initiative.name}
        description={initiative.description}
      />

      <section className="section-clip mx-auto max-w-[var(--max-width)] space-y-10 px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div>
          <Link
            href="/initiatives"
            className="link-underline inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink-secondary hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All 13 initiatives
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="glass-strong rounded-[20px] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-ink">Who it suits</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              {initiative.whoItSuits}
            </p>
          </div>

          <div className="glass-strong rounded-[20px] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-ink">How to join</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              {initiative.howToJoin}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <InitiativeJoinButton
                initiativeName={initiative.name}
                isPartnerPath={initiative.name === "Live Projects"}
              />
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                100% Free
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-border-subtle/70 pt-10">
          <h2 className="font-display text-2xl font-semibold text-ink">Related initiatives</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {related.map((rel) => (
              <div key={rel.slug} className="card-rise">
                <Link
                  href={`/initiatives/${rel.slug}`}
                  className="glass hover-lift flex h-full flex-col justify-between rounded-[20px] p-6 hover:border-ink/40"
                >
                  <div>
                    <span className="text-xs font-semibold tracking-[0.04em] text-terracotta">
                      {rel.track}
                    </span>
                    <h3 className="text-display-card mt-2 font-display font-semibold text-ink">
                      {rel.name}
                    </h3>
                    <p className="mt-2 text-base text-ink-secondary">{rel.description}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-forest">
                    View details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
