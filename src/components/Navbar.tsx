"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { Menu, X, ArrowRight, Clock } from "lucide-react";
import { PRIMARY_NAV } from "@/data/site";
import { BrandMark } from "./BrandMark";

interface NavbarProps {
  onOpenCollaborate: () => void;
}

function useIstTime() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());

    const update = () => setTime(fmt());
    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

export function Navbar({ onOpenCollaborate }: NavbarProps) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const istTime = useIstTime();

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const activeHref =
    PRIMARY_NAV.find((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    )?.href ?? "/";

  const pillTarget = hoveredHref ?? activeHref;

  return (
    <>
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[var(--max-width)] items-center justify-between gap-3 rounded-full border border-border-subtle bg-surface/95 p-1.5 shadow-sm backdrop-blur-sm">
          <div className="flex items-center gap-4 pl-2">
            <Link href="/" aria-label="InteractUp Home" className="rounded-full">
              <BrandMark />
            </Link>

            {/* Desktop Segmented Nav with Sliding Pill */}
            <nav
              aria-label="Primary Navigation"
              className="hidden items-center gap-0.5 rounded-full bg-ivory/80 p-1 md:flex"
              onMouseLeave={() => setHoveredHref(null)}
            >
              {PRIMARY_NAV.map((item) => {
                const isActive = item.href === activeHref;
                const isPillHere = item.href === pillTarget;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                      isPillHere
                        ? "text-ivory"
                        : isActive
                          ? "text-ink font-semibold"
                          : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {isPillHere && (
                      <motion.span
                        layoutId="nav-sliding-pill"
                        transition={
                          reduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                        className="absolute inset-0 rounded-full bg-stage"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3 pr-0.5">
            {istTime && (
              <span className="hidden items-center gap-1.5 text-xs font-medium tabular-nums text-ink-muted xl:inline-flex">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {istTime} IST
              </span>
            )}

            {/* Text-Roll Collaborate CTA */}
            <button
              type="button"
              onClick={onOpenCollaborate}
              className="group hidden items-center gap-2.5 rounded-full bg-terracotta py-1.5 pl-4 pr-1.5 text-sm font-semibold text-surface transition-colors duration-200 hover:bg-terracotta-hover sm:inline-flex"
            >
              <span className="relative block h-5 overflow-hidden leading-5">
                <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-1/2">
                  <span className="block h-5 leading-5">Collaborate</span>
                  <span className="block h-5 leading-5" aria-hidden="true">
                    Collaborate
                  </span>
                </span>
              </span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-surface text-terracotta transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-sheet"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex items-center justify-center rounded-full bg-stage p-2.5 text-ivory md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom-Sheet Menu Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-stage/60 md:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileOpen(false);
          }}
        >
          <nav
            id="mobile-nav-sheet"
            aria-label="Mobile Navigation"
            className="mx-3 mb-3 w-full rounded-2xl border border-border-subtle bg-surface p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border-subtle pb-3">
              <span className="text-xs font-medium text-ink-muted">
                {istTime ? `${istTime} IST` : "InteractUp"}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-full bg-stone p-1.5 text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-1">
              {PRIMARY_NAV.map((item) => {
                const active = item.href === activeHref;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3.5 py-2.5 text-xl font-medium ${
                      active ? "bg-stone font-semibold text-ink" : "text-ink-secondary"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCollaborate();
              }}
              className="mt-5 inline-flex w-full items-center justify-between rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-surface"
            >
              <span>Collaborate with InteractUp</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
