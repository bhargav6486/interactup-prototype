import React from "react";
import Image from "next/image";

interface PhotoSlotProps {
  src?: string | null;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
}

/**
 * Designed image frame: renders a real image when `src` is provided,
 * otherwise renders a clean, neutral Civic Stage frame (no dev placeholder text).
 */
export function PhotoSlot({
  src,
  alt,
  caption,
  aspectClass = "aspect-[16/10]",
  className = "",
}: PhotoSlotProps) {
  if (src) {
    return (
      <figure className={`overflow-hidden rounded-2xl border border-border-subtle bg-stone/40 ${className}`}>
        <div className={`relative w-full ${aspectClass}`}>
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        {caption && (
          <figcaption className="border-t border-border-subtle bg-surface px-4 py-2.5 text-xs text-ink-muted">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex w-full flex-col justify-end overflow-hidden rounded-2xl border border-border-subtle bg-gradient-to-br from-stone via-ivory to-stone/70 p-6 ${aspectClass} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-terracotta/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 rounded-full border border-forest/20"
      />
      <p className="relative z-10 text-xs font-semibold text-ink-muted">{alt}</p>
      {caption && (
        <p className="relative z-10 mt-1 text-xs text-ink-secondary">{caption}</p>
      )}
    </div>
  );
}
