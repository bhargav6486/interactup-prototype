import React from "react";
import { Image as ImageIcon } from "lucide-react";

type TileVariant = "terracotta" | "forest" | "stage" | "stone" | "photo";

interface ArchiveTile {
  id: string;
  variant: TileVariant;
  title: string;
  subtitle: string;
}

const COLUMNS: { id: string; direction: "down" | "up"; offsetClass: string; tiles: ArchiveTile[] }[] = [
  {
    id: "col-1",
    direction: "down",
    offsetClass: "pt-10",
    tiles: [
      { id: "c1-1", variant: "terracotta", title: "6,000+", subtitle: "Youth members across streams" },
      { id: "c1-2", variant: "photo", title: "Placeholder photo", subtitle: "University Immersion New Delhi Edition" },
      { id: "c1-3", variant: "stone", title: "InspireTalk", subtitle: "Student & leader stage sessions" },
      { id: "c1-4", variant: "forest", title: "100% Free", subtitle: "Inclusive pan-India access" },
      { id: "c1-5", variant: "photo", title: "Placeholder photo", subtitle: "Connect Circle city meetup" },
    ],
  },
  {
    id: "col-2",
    direction: "up",
    offsetClass: "-mt-6",
    tiles: [
      { id: "c2-1", variant: "stage", title: "45+ Chapters", subtitle: "Official college presence" },
      { id: "c2-2", variant: "photo", title: "Placeholder photo", subtitle: "Theatre Group stage rehearsal" },
      { id: "c2-3", variant: "terracotta", title: "Live Audits", subtitle: "Mystery, Stock & Asset projects" },
      { id: "c2-4", variant: "stone", title: "Mind Nutrients", subtitle: "Invite-only reflective circle" },
      { id: "c2-5", variant: "photo", title: "Placeholder photo", subtitle: "Campus Activation & Competitions" },
    ],
  },
  {
    id: "col-3",
    direction: "down",
    offsetClass: "pt-6 hidden sm:block",
    tiles: [
      { id: "c3-1", variant: "forest", title: "13 Initiatives", subtitle: "From speaking to startups" },
      { id: "c3-2", variant: "photo", title: "Placeholder photo", subtitle: "Fluency & Weekend Sessions" },
      { id: "c3-3", variant: "stage", title: "Startup Group", subtitle: "Launchpad & Co-Founder matching" },
      { id: "c3-4", variant: "stone", title: "International", subtitle: "Global delegation exposure" },
      { id: "c3-5", variant: "photo", title: "Placeholder photo", subtitle: "National Core Committee summit" },
    ],
  },
];

function TileCard({ tile }: { tile: ArchiveTile }) {
  if (tile.variant === "photo") {
    return (
      <div className="image-reveal-frame rounded-[20px]">
        <div className="image-reveal flex aspect-[4/5] flex-col items-center justify-center rounded-[20px] border-2 border-dashed border-border-subtle bg-stone/80 p-5 text-center">
          <ImageIcon className="h-6 w-6 text-ink-muted" aria-hidden="true" />
          <p className="mt-2 text-xs font-semibold text-ink-muted">{tile.title}</p>
          <p className="mt-1 text-xs leading-snug text-ink-secondary">{tile.subtitle}</p>
        </div>
      </div>
    );
  }

  const toneMap: Record<Exclude<TileVariant, "photo">, string> = {
    terracotta: "bg-terracotta text-surface",
    forest: "bg-forest text-surface",
    stage: "bg-stage text-ivory",
    stone: "bg-stone text-ink border border-border-subtle",
  };

  const subTone = tile.variant === "stone" ? "text-ink-secondary" : "text-ivory/85";

  return (
    <div
      className={`grain-tile flex aspect-[4/5] flex-col justify-between rounded-[20px] p-5 ${toneMap[tile.variant]}`}
    >
      <span className={`text-xs font-medium ${subTone}`}>InteractUp Archive</span>
      <div>
        <p className="font-display text-2xl font-bold leading-tight">{tile.title}</p>
        <p className={`mt-1 text-xs leading-snug ${subTone}`}>{tile.subtitle}</p>
      </div>
    </div>
  );
}

export function GalleryArchiveMosaic() {
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="text-sm font-medium text-terracotta">
          The live experience gallery
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Moments from stages, chapters, and field projects.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-ink-secondary">
          A continuous archive of InteractUp&apos;s campus immersions, weekend fluency circles,
          and pan-India live audits. Hover any column to pause and inspect; photo slots are marked
          for verified event photography.
        </p>
      </div>

      <div className="lg:col-span-7">
        <div className="glass rounded-[20px] p-2">
          <div
            aria-label="InteractUp Gallery Archive Mosaic"
            className="mosaic-stage relative h-[480px] overflow-hidden rounded-[14px] bg-surface p-3 sm:h-[540px]"
          >
          <div className="grid h-full grid-cols-2 gap-3 sm:grid-cols-3">
            {COLUMNS.map((col, colIdx) => (
              <div key={col.id} className={`overflow-hidden ${col.offsetClass}`}>
                <div
                  className={`flex flex-col gap-3 ${
                    col.direction === "up"
                      ? "mosaic-col-up"
                      : colIdx === 2
                        ? "mosaic-col-slow"
                        : "mosaic-col-down"
                  }`}
                >
                  {[...col.tiles, ...col.tiles].map((tile, idx) => (
                    <TileCard key={`${tile.id}-${idx}`} tile={tile} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
