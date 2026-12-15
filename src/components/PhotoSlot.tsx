import React from "react";
import Image from "next/image";
import { getImage, type ImageId } from "@/data/images";

export const ILLUSTRATIVE_LABEL = "Illustrative visual";

/**
 * Ivory disclosure pill used on every AI-generated image. Deliberately small
 * but readable: 12px ink-secondary on ivory (9.72:1), bottom-left, where the
 * crops keep torsos, tables or floor rather than faces.
 */
export function IllustrativeBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`pointer-events-none inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-ivory/95 px-2.5 py-1 text-[12px] font-medium leading-none text-ink-secondary shadow-sm ${className}`}
    >
      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-terracotta" />
      {ILLUSTRATIVE_LABEL}
    </span>
  );
}

interface PhotoSlotProps {
  /** Preferred: an id from src/data/images.manifest.json. */
  imageId?: ImageId;
  /** Real photography can still be dropped in later without changing the manifest. */
  src?: string | null;
  /** Defaults to the manifest alt (which ends in "(illustrative image)"). */
  alt?: string;
  /** Defaults to the manifest caption. */
  caption?: string;
  aspectClass?: string;
  className?: string;
  sizes?: string;
  /** Load eagerly, high priority, and preload. Use only for the hero. */
  priority?: boolean;
  /** Escape hatch: hide the "Illustrative visual" pill (the manifest flag is the default). */
  showIllustrativeLabel?: boolean;
}

const ASPECT_BY_KIND: Record<string, string> = {
  gallery: "aspect-[4/5]",
  landscape: "aspect-[16/10]",
  hero: "aspect-video",
};

/**
 * Designed image frame. Renders a manifest image when `imageId` is given, a
 * plain image when `src` is given, and otherwise a clean neutral frame with no
 * placeholder wording (committee and partner states stay empty until real,
 * consented photography exists).
 */
export function PhotoSlot({
  imageId,
  src,
  alt,
  caption,
  aspectClass,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  showIllustrativeLabel = true,
}: PhotoSlotProps) {
  const photo = imageId ? getImage(imageId) : null;
  const finalAspect = aspectClass ?? (photo ? ASPECT_BY_KIND[photo.kind] : "aspect-[16/10]");
  const finalAlt = alt ?? photo?.alt ?? "";
  const finalCaption = caption ?? photo?.caption;

  if (photo) {
    return (
      <figure
        className={`overflow-hidden rounded-2xl border border-border-subtle bg-stone/40 ${className}`}
      >
        {priority && (
          <link
            rel="preload"
            as="image"
            href={photo.src}
            imageSrcSet={photo.srcSet}
            imageSizes={sizes}
            fetchPriority="high"
          />
        )}
        <div className={`skeleton relative w-full overflow-hidden ${finalAspect}`}>
          {/* Pre-optimised WebP with our own srcSet from the image manifest. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo.src}
            srcSet={photo.srcSet}
            sizes={sizes}
            width={photo.width}
            height={photo.height}
            alt={finalAlt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
            className="relative h-full w-full object-cover"
            style={{ objectPosition: photo.objectPosition }}
          />
          {photo.illustrative && showIllustrativeLabel && (
            <IllustrativeBadge className="absolute bottom-2.5 left-2.5" />
          )}
        </div>
        {finalCaption && (
          <figcaption className="border-t border-border-subtle bg-surface px-4 py-2.5 text-xs text-ink-muted">
            {finalCaption}
          </figcaption>
        )}
      </figure>
    );
  }

  if (src) {
    return (
      <figure
        className={`overflow-hidden rounded-2xl border border-border-subtle bg-stone/40 ${className}`}
      >
        <div className={`skeleton relative w-full overflow-hidden ${finalAspect}`}>
          <Image src={src} alt={finalAlt} fill className="object-cover" sizes={sizes} />
        </div>
        {finalCaption && (
          <figcaption className="border-t border-border-subtle bg-surface px-4 py-2.5 text-xs text-ink-muted">
            {finalCaption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <div
      role="img"
      aria-label={finalAlt || "Photography coming soon"}
      className={`relative flex w-full flex-col justify-end overflow-hidden rounded-2xl border border-border-subtle bg-gradient-to-br from-stone via-ivory to-stone/70 ${finalAspect} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-terracotta/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 rounded-full border border-forest/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-5 h-10 w-16 rounded-lg border border-border-subtle bg-ivory/60"
      />
    </div>
  );
}
