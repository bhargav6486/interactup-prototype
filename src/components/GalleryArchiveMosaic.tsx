"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ExternalLink, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";
import { CONTACT } from "@/data/contact";

export function GalleryArchiveMosaic() {
  const [category, setCategory] = useState<GalleryCategory>("All Archive");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxItem]);

  // Public build renders the gallery grid only when at least 6 real photos exist.
  if (GALLERY_ITEMS.length < 6) {
    return (
      <div className="glass flex flex-col items-start justify-between gap-6 rounded-[20px] p-6 sm:p-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.04em] text-terracotta">
            The live experience gallery
          </p>
          <h2 className="text-display-card mt-2 font-display font-semibold text-ink sm:text-3xl">
            Follow our latest moments
          </h2>
          <p className="mt-2 text-base leading-relaxed text-ink-secondary">
            Leader talks, debates, campus immersions, and community clips are shared directly on
            InteractUp&apos;s official social channels.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-glass press inline-flex min-h-[44px] items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-surface hover:bg-terracotta-hover"
          >
            Instagram
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={CONTACT.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-strong press inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface"
          >
            LinkedIn
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  const filtered =
    category === "All Archive"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.04em] text-terracotta">
            The live experience gallery
          </p>
          <h2 className="text-display-section mt-2 font-display text-ink">
            Moments from stages, chapters, and field projects.
          </h2>
        </div>

        <div className="glass inline-flex flex-wrap gap-1.5 rounded-full p-1.5" role="group" aria-label="Gallery Categories">
          {GALLERY_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={`min-h-[44px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active ? "bg-stage text-ivory" : "text-ink-secondary hover:text-ink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="glass rounded-[20px] p-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group overflow-hidden rounded-[14px] border border-border-subtle bg-surface text-left"
            >
              <div className="image-reveal-frame aspect-[4/3] w-full">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="image-reveal h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-3.5">
                <p className="text-xs font-semibold text-terracotta">{item.category}</p>
                <p className="mt-1 text-sm font-medium text-ink">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-stage/75 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
        >
          <div className="glass-blur max-w-3xl rounded-[20px] p-4">
            <div className="flex items-center justify-between pb-3">
              <p className="text-sm font-semibold text-ink">{lightboxItem.caption}</p>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-surface text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <Image
              src={lightboxItem.src}
              alt={lightboxItem.alt}
              width={lightboxItem.width}
              height={lightboxItem.height}
              className="max-h-[75vh] w-auto rounded-[14px] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
