"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRIMARY_NAV } from "@/data/site";
import { BrandMark } from "./BrandMark";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  onOpenCollaborate: () => void;
}

export function Navbar({ onOpenCollaborate }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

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

  const handleTabClick = (href: string) => {
    setMobileOpen(false);
    if (typeof window !== "undefined" && !window.location.hash && href === activeHref) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: reduced ? ("instant" as ScrollBehavior) : "smooth",
      });
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--line)] bg-[var(--ground)]">
        <div className="mx-auto flex h-16 max-w-[var(--max-width)] items-center justify-between gap-3 px-5 sm:px-8 lg:px-10">
          <div className="flex min-w-0 items-center gap-5 lg:gap-8">
            <Link
              href="/"
              aria-label="InteractUp Home"
              onClick={() => handleTabClick("/")}
              className="inline-flex min-h-[44px] shrink-0 items-center"
            >
              <BrandMark responsiveWordmark />
            </Link>

            <nav
              aria-label="Primary Navigation"
              className="hidden items-center gap-4 md:flex lg:gap-6"
            >
              {PRIMARY_NAV.map((item) => {
                const isActive = item.href === activeHref;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => handleTabClick(item.href)}
                    className={`link-nav inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap text-[15px] ${
                      isActive ? "font-semibold text-[var(--ink)]" : "font-medium"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle className="max-sm:hidden" />

            <Link
              href="/admin"
              title="Admin login"
              className="link-nav hidden min-h-[44px] items-center px-1 text-[14px] font-medium md:inline-flex"
            >
              Admin
            </Link>

            <button
              type="button"
              onClick={onOpenCollaborate}
              className="btn btn-accent px-4 text-[15px]"
            >
              Join free
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-sheet"
              className="control px-3 md:hidden"
            >
              {mobileOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-[rgb(8_29_33/0.45)] md:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileOpen(false);
          }}
        >
          <nav
            id="mobile-nav-sheet"
            aria-label="Mobile Navigation"
            className="max-h-[85dvh] w-full overflow-y-auto border-t border-[var(--line)] bg-[var(--ground)] px-5 pb-6 pt-4"
          >
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-2">
              <span className="text-[14px] text-[var(--muted)]">Menu</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="control px-3"
              >
                Close
              </button>
            </div>

            <div className="flex flex-col">
              {PRIMARY_NAV.map((item) => {
                const active = item.href === activeHref;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => handleTabClick(item.href)}
                    className={`flex min-h-[48px] items-center border-b border-[var(--line)] text-[17px] ${
                      active ? "font-semibold text-[var(--ink)]" : "text-[var(--muted)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <ThemeToggle showLabel className="mt-4 w-full" />

            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex min-h-[48px] items-center justify-center rounded-[4px] border border-[var(--line)] bg-[var(--ground)] px-4 text-[17px] font-semibold text-[var(--ink)]"
            >
              Admin login
            </Link>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCollaborate();
              }}
              className="btn btn-accent mt-3 w-full min-h-[48px] text-[17px]"
            >
              Join free
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
