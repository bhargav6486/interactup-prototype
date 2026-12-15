import React from "react";
import { CONTACT } from "@/data/contact";
import { getImage, type ImageId } from "@/data/images";
import { IllustrativeBadge } from "./PhotoSlot";

type StatVariant = "terracotta" | "forest" | "stage" | "stone";

interface StatTile {
  id: string;
  variant: StatVariant;
  title: string;
  subtitle: string;
}

interface PhotoTile {
  id: string;
  variant: "photo";
  imageId: ImageId;
}

type ArchiveTile = StatTile | PhotoTile;

interface Column {
  id: string;
  direction: "down" | "up";
  offsetClass: string;
  tiles: ArchiveTile[];
}

/**
 * Reading order (column 1 top to bottom, then 2, 3):
 * theatre → immersion → fluency → connect → committee → activation.
 * The recurring AI model in a3/a5/a6 is kept apart by this order.
 */
const COLUMNS: Column[] = [
  {
    id: "col-1",
    direction: "down",
    offsetClass: "pt-10",
    tiles: [
      { id: "c1-1", variant: "terracotta", title: "6,000+", subtitle: "Youth members across streams" },
      { id: "c1-2", variant: "photo", imageId: "gallery-theatre" },
      { id: "c1-3", variant: "stone", title: "InspireTalk", subtitle: "Student & leader stage sessions" },
      { id: "c1-4", variant: "forest", title: "100% Free", subtitle: "Inclusive pan-India access" },
      { id: "c1-5", variant: "photo", imageId: "gallery-immersion" },
    ],
  },
  {
    id: "col-2",
    direction: "up",
    offsetClass: "-mt-6",
    tiles: [
      { id: "c2-1", variant: "stage", title: "45+ Chapters", subtitle: "Official college presence" },
      { id: "c2-2", variant: "photo", imageId: "gallery-fluency" },
      { id: "c2-3", variant: "terracotta", title: "Live Audits", subtitle: "Mystery, Stock & Asset projects" },
      { id: "c2-4", variant: "stone", title: "Mind Nutrients", subtitle: "Invite-only reflective circle" },
      { id: "c2-5", variant: "photo", imageId: "gallery-connect" },
    ],
  },
  {
    id: "col-3",
    direction: "down",
    offsetClass: "pt-6 hidden sm:block",
    tiles: [
      { id: "c3-1", variant: "forest", title: "13 Initiatives", subtitle: "From speaking to startups" },
      { id: "c3-2", variant: "photo", imageId: "gallery-committee" },
      { id: "c3-3", variant: "stage", title: "Startup Group", subtitle: "Launchpad & Co-Founder matching" },
      { id: "c3-4", variant: "stone", title: "International", subtitle: "Global delegation exposure" },
      { id: "c3-5", variant: "photo", imageId: "gallery-activation" },
    ],
  },
];

const TILE_SIZES = "(min-width: 1024px) 210px, (min-width: 640px) 30vw, 44vw";

function PhotoTileCard({ tile }: { tile: PhotoTile }) {
  const photo = getImage(tile.imageId);
  return (
    <figure className="image-reveal-frame overflow-hidden rounded-[20px] border border-border-subtle bg-surface">
      <div className="skeleton image-reveal relative aspect-[4/5] w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.src}
          srcSet={photo.srcSet}
          sizes={TILE_SIZES}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          className="relative h-full w-full object-cover"
          style={{ objectPosition: photo.objectPosition }}
        />
        {photo.illustrative && <IllustrativeBadge className="absolute bottom-2 left-2" />}
      </div>
      <figcaption className="px-3 py-2 text-xs font-semibold leading-tight text-ink-secondary">
        {photo.caption}
      </figcaption>
    </figure>
  );
}

const TONE: Record<StatVariant, string> = {
  terracotta: "bg-terracotta text-on-dark",
  forest: "bg-forest text-on-dark",
  stage: "bg-stage text-on-dark",
  stone: "bg-stone text-ink border border-border-subtle",
};

function StatTileCard({ tile }: { tile: StatTile }) {
  const subTone = tile.variant === "stone" ? "text-ink-secondary" : "text-on-dark/85";
  return (
    <div
      className={`grain-tile flex aspect-[4/5] flex-col justify-between rounded-[20px] p-5 ${TONE[tile.variant]}`}
    >
      <span className={`text-xs font-medium ${subTone}`}>InteractUp Archive</span>
      <div>
        <p className="font-display text-2xl font-bold leading-tight">{tile.title}</p>
        <p className={`mt-1 text-xs leading-snug ${subTone}`}>{tile.subtitle}</p>
      </div>
    </div>
  );
}

function TileCard({ tile }: { tile: ArchiveTile }) {
  return tile.variant === "photo" ? <PhotoTileCard tile={tile} /> : <StatTileCard tile={tile} />;
}

export function GalleryArchiveMosaic() {
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="text-sm font-medium text-terracotta">Gallery</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          A glimpse of the InteractUp experience
        </h2>
        <p className="mt-4 text-base leading-relaxed text-ink-secondary">
          Illustrative visuals of the kinds of sessions InteractUp runs. See real moments on our{" "}
          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-terracotta underline decoration-terracotta/40 underline-offset-2 hover:text-terracotta-hover"
          >
            Instagram
          </a>{" "}
          and{" "}
          <a
            href={CONTACT.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-terracotta underline decoration-terracotta/40 underline-offset-2 hover:text-terracotta-hover"
          >
            LinkedIn
          </a>
          .
        </p>
      </div>

      <div className="lg:col-span-7">
        <div className="glass rounded-[20px] p-2">
          <div
            role="group"
            aria-label="Scrolling gallery of illustrative InteractUp moments. Hover or focus to pause."
            tabIndex={0}
            className="mosaic-stage relative h-[480px] overflow-hidden rounded-[14px] bg-surface p-3 outline-none focus-visible:ring-2 focus-visible:ring-terracotta sm:h-[540px]"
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
                    {col.tiles.map((tile) => (
                      <TileCard key={tile.id} tile={tile} />
                    ))}
                    <div className="contents" aria-hidden="true">
                      {col.tiles.map((tile) => (
                        <TileCard key={`dup-${tile.id}`} tile={tile} />
                      ))}
                    </div>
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
