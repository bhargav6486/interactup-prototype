import React from "react";
import { Briefcase, Trophy, Compass, Globe, Rocket, Cpu } from "lucide-react";
import { IMPACT_RIBBON } from "@/data/home";
import { SectionIndex } from "./SectionIndex";

const CAPABILITY_ICONS = [Briefcase, Trophy, Compass, Globe, Rocket, Cpu];

export function HomeImpactRibbon() {
  return (
    <section
      aria-labelledby="impact-ribbon-heading"
      className="section-clip border-y border-border-subtle/70 py-16 md:py-24"
    >
      <div className="mx-auto max-w-[var(--max-width)] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionIndex number="04" label="Our Impact" />
            <div className="heading-mask-wrap mt-3">
              <h2
                id="impact-ribbon-heading"
                className="heading-mask text-display-section font-display text-ink"
              >
                Accelerating potential across India.
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {IMPACT_RIBBON.headlineStats.map((stat) => (
              <div key={stat.label} className="glass rounded-[16px] px-5 py-3">
                <p className="font-display text-2xl font-bold tabular-nums text-ink">
                  {stat.value}
                </p>
                <p className="text-xs font-medium text-ink-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {IMPACT_RIBBON.capabilities.map((item, idx) => {
            const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
            return (
              <div key={item.title} className="card-rise">
                <div className="glass hover-lift h-full rounded-[20px] p-5">
                  <Icon className="h-5 w-5 text-terracotta" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-secondary">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
