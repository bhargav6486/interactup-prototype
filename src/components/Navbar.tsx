"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { m, useReducedMotion } from "motion/react";
import { Menu, X, ArrowRight, LockKeyhole } from "lucide-react";
import { PRIMARY_NAV } from "@/data/site";
import { BrandMark } from "./BrandMark";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  onOpenCollaborate: () => void;
}

const PILL_SPRING = {
  type: "spring" as const,
  stiffness: 450,
  damping: 32,
  mass: 0.4,
};

export function Navbar({ onOpenCollaborate }: NavbarProps) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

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

  const handleTabClick = (href: string) => {
    setMobileOpen(false);
    if (typeof window !== "undefined" && !window.location.hash && href === activeHref) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: reduced ? ("instant" as ScrollBehavior) : "smooth",
      });
    }
  };

  return (
    <>
      <header className="pointer-events-none fixed left-0 right-0 top-0 z-40 px-3 pb-2 pt-3 sm:px-6 lg:px-8">
        <div
          className={`nav-scroll-shrink nav-glass pointer-events-auto mx-auto flex items-center justify-between gap-2 rounded-full transition-[max-width,padding,box-shadow,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? "nav-glass-scrolled max-w-[1040px] p-1"
              : "max-w-[var(--max-width)] p-1.5"
          }`}
        >
          <div className="flex min-w-0 items-center gap-3 pl-2">
            <Link
              href="/"
              aria-label="InteractUp Home"
              onClick={() => handleTabClick("/")}
              className="inline-flex min-h-[44px] shrink-0 items-center rounded-full"
            >
              <BrandMark responsiveWordmark />
            </Link>

            {/* Desktop Segmented Nav with Reversible Sliding Pill */}
            <nav
              aria-label="Primary Navigation"
              className="no-scrollbar hidden max-w-full items-center gap-0.5 overflow-x-auto rounded-full bg-stone/45 p-1 backdrop-blur-sm md:flex"
              onMouseLeave={() => setHoveredHref(null)}
            >
              {PRIMARY_NAV.map((item) => {
                const isActive = item.href === activeHref;
                const isPillHere = item.href === pillTarget;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    onClick={() => handleTabClick(item.href)}
                    className={`relative inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-full px-2.5 text-[13px] font-medium transition-colors duration-200 lg:px-3.5 lg:text-sm ${
                      isPillHere
                        ? "text-on-dark"
                        : isActive
                          ? "font-semibold text-ink"
                          : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {isPillHere && (
                      <m.span
                        layoutId="nav-sliding-pill"
                        transition={reduced ? { duration: 0 } : PILL_SPRING}
                        className="absolute inset-0 rounded-full bg-stage"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2 pr-0.5">
            <ThemeToggle className="max-sm:hidden" />

            <Link
              href="/admin"
              aria-label="Admin login"
              title="Admin login"
              className="hidden min-h-[44px] items-center gap-1.5 rounded-full border border-border-subtle bg-surface/80 px-3 text-sm font-semibold text-ink-secondary transition-colors duration-200 hover:bg-stone hover:text-ink md:inline-flex lg:px-3.5"
            >
              <LockKeyhole className="h-4 w-4" aria-hidden="true" />
              <span className="hidden lg:inline">Admin</span>
            </Link>

            {/* Primary "Join free" CTA — always visible on mobile & desktop */}
            <button
              type="button"
              onClick={onOpenCollaborate}
              className="btn-primary-glass press group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-terracotta py-1.5 pl-4 pr-1.5 text-sm font-semibold text-on-dark transition-colors duration-200 hover:bg-terracotta-hover"
            >
              <span className="relative block h-5 shrink-0 overflow-hidden whitespace-nowrap leading-5">
                <span className="flex flex-col transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1/2">
                  <span className="block h-5 leading-5">Join free</span>
                  <span className="block h-5 leading-5" aria-hidden="true">
                    Join free
                  </span>
                </span>
              </span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-surface text-terracotta transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-45"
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
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-stage p-2.5 text-on-dark md:hidden"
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
            className="glass-blur mx-3 mb-3 w-full rounded-[20px] p-5"
          >
            <div className="flex items-center justify-between border-b border-border-subtle pb-3">
              <span className="text-xs font-semibold tracking-[0.04em] text-ink-muted">
                InteractUp Menu
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-stone p-2 text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="stagger mt-4 flex flex-col gap-1.5">
              {PRIMARY_NAV.map((item) => {
                const active = item.href === activeHref;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => handleTabClick(item.href)}
                    className={`load-rise flex min-h-[48px] items-center rounded-full px-4 text-base font-medium ${
                      active ? "bg-stage font-semibold text-on-dark" : "text-ink-secondary hover:bg-stone"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <ThemeToggle
              showLabel
              className="mt-3 w-full justify-center border-border-subtle bg-surface/80 text-base"
            />

            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-border-subtle bg-surface/80 px-4 text-base font-semibold text-ink-secondary hover:bg-stone hover:text-ink"
            >
              <LockKeyhole className="h-4 w-4" aria-hidden="true" />
              Admin login
            </Link>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCollaborate();
              }}
              className="btn-primary-glass mt-3 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-terracotta px-4 py-3 text-base font-semibold text-on-dark hover:bg-terracotta-hover"
            >
              Join free
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
