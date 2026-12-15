"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Home,
  Lightbulb,
  Mic,
  MapPin,
  Handshake,
  Rocket,
  Moon,
  Sun,
} from "lucide-react";
import { PRIMARY_NAV } from "@/data/site";
import { useTheme } from "./ThemeProvider";
import { BrandMark } from "./BrandMark";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onOpenCollaborate: () => void;
}

const NAV_ICONS: Record<string, React.ElementType> = {
  "/": Home,
  "/initiatives": Lightbulb,
  "/practice": Mic,
  "/campuses": MapPin,
  "/partners": Handshake,
  "/launchpad": Rocket,
};

const glassStyle = (dark: boolean): React.CSSProperties => ({
  backgroundColor: dark
    ? "color-mix(in srgb, var(--surface) 55%, transparent)"
    : "color-mix(in srgb, var(--ground) 55%, transparent)",
  borderColor: dark
    ? "color-mix(in srgb, var(--ink) 14%, transparent)"
    : "color-mix(in srgb, var(--ink) 10%, transparent)",
  backdropFilter: "blur(20px) saturate(180%)",
  WebkitBackdropFilter: "blur(20px) saturate(180%)",
});

function ActiveLamp({
  layoutId,
  compact = false,
}: {
  layoutId: string;
  compact?: boolean;
}) {
  return (
    <motion.span
      layoutId={layoutId}
      aria-hidden="true"
      className="absolute inset-0 z-0 rounded-full"
      style={{
        backgroundColor: "color-mix(in srgb, var(--ink) 8%, transparent)",
      }}
      initial={false}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <span
        className={cn(
          "absolute left-1/2 -translate-x-1/2 rounded-t-full",
          compact ? "-top-1.5 h-0.5 w-6" : "-top-2 h-1 w-8"
        )}
        style={{ backgroundColor: "var(--ink)" }}
      >
        <span
          className={cn(
            "absolute -left-2 -top-2 h-6 w-12 rounded-full blur-md",
            compact && "h-4 w-8"
          )}
          style={{
            backgroundColor: "color-mix(in srgb, var(--ink) 22%, transparent)",
          }}
        />
        <span
          className={cn(
            "absolute -top-1 h-6 w-8 rounded-full blur-md",
            compact && "h-4 w-6"
          )}
          style={{
            backgroundColor: "color-mix(in srgb, var(--ink) 22%, transparent)",
          }}
        />
        <span
          className={cn(
            "absolute left-2 top-0 h-4 w-4 rounded-full blur-sm",
            compact && "h-3 w-3"
          )}
          style={{
            backgroundColor: "color-mix(in srgb, var(--ink) 22%, transparent)",
          }}
        />
      </span>
    </motion.span>
  );
}

export function Navbar({ onOpenCollaborate }: NavbarProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const [isThemeHovered, setIsThemeHovered] = useState(false);

  const activeHref =
    PRIMARY_NAV.find((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    )?.href ?? "/";

  const handleTabClick = (href: string) => {
    if (typeof window !== "undefined" && !window.location.hash && href === activeHref) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: reduced ? ("instant" as ScrollBehavior) : "smooth",
      });
    }
  };

  const themeToggleButton = (sizeClass: string) => (
    <button
      type="button"
      onClick={toggleTheme}
      onMouseEnter={() => setIsThemeHovered(true)}
      onMouseLeave={() => setIsThemeHovered(false)}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors duration-300",
        "text-[var(--muted)] hover:text-[var(--ink)]",
        sizeClass
      )}
    >
      <motion.span
        className="inline-flex"
        initial={false}
        animate={{ scale: isThemeHovered ? 1.1 : 1, rotate: isDark ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
      >
        {isDark ? (
          <Sun size={18} strokeWidth={2.5} aria-hidden="true" />
        ) : (
          <Moon size={18} strokeWidth={2.5} aria-hidden="true" />
        )}
      </motion.span>
    </button>
  );

  return (
    <>
      {/* Desktop / tablet floating glass pill */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 hidden justify-center px-4 pt-5 md:flex">
        <div
          className="pointer-events-auto flex items-center gap-1 rounded-full border px-2 py-1.5 shadow-lg"
          style={glassStyle(isDark)}
        >
          <Link
            href="/"
            aria-label="InteractUp Home"
            onClick={() => handleTabClick("/")}
            className="inline-flex min-h-11 shrink-0 items-center rounded-full px-2"
          >
            <BrandMark className="h-8 w-auto" responsiveWordmark />
          </Link>

          {PRIMARY_NAV.map((item) => {
            const Icon = NAV_ICONS[item.href] ?? Home;
            const isActive = item.href === activeHref;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => handleTabClick(item.href)}
                className={cn(
                  "relative inline-flex min-h-11 shrink-0 items-center justify-center rounded-full px-3 text-sm font-semibold transition-colors duration-300 lg:px-4",
                  isActive ? "text-[var(--ink)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
                )}
              >
                {isActive && <ActiveLamp layoutId="nav-lamp-desktop" />}
                <span className="relative z-10 hidden lg:inline">{item.label}</span>
                <span className="relative z-10 lg:hidden">
                  <Icon size={18} strokeWidth={2.5} aria-hidden="true" />
                </span>
              </Link>
            );
          })}

          <div
            className="mx-1 h-6 w-px shrink-0"
            style={{ backgroundColor: "color-mix(in srgb, var(--ink) 16%, transparent)" }}
          />

          {themeToggleButton("min-h-11 min-w-11")}

          <Link
            href="/admin"
            title="Admin login"
            className="inline-flex min-h-11 shrink-0 items-center rounded-full px-3 text-sm font-medium text-[var(--muted)] transition-colors duration-300 hover:text-[var(--ink)]"
          >
            Admin
          </Link>

          <button
            type="button"
            onClick={onOpenCollaborate}
            className="btn btn-accent min-h-11 shrink-0 rounded-full px-4 text-sm"
          >
            Join free
          </button>
        </div>
      </div>

      {/* Mobile top row: logo + admin + join */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-2 px-4 pt-4 md:hidden">
        <Link
          href="/"
          aria-label="InteractUp Home"
          onClick={() => handleTabClick("/")}
          className="pointer-events-auto inline-flex min-h-11 items-center rounded-full border px-3 shadow-lg"
          style={glassStyle(isDark)}
        >
          <BrandMark className="h-8 w-auto" responsiveWordmark />
        </Link>

        <div className="pointer-events-auto flex items-center gap-1.5">
          <Link
            href="/admin"
            title="Admin login"
            className="inline-flex min-h-11 items-center rounded-full border px-3 text-[14px] font-medium text-[var(--ink)] shadow-lg"
            style={glassStyle(isDark)}
          >
            Admin
          </Link>
          <button
            type="button"
            onClick={onOpenCollaborate}
            className="btn btn-accent min-h-11 rounded-full px-4 text-[14px] shadow-lg"
          >
            Join free
          </button>
        </div>
      </div>

      {/* Mobile bottom floating glass pill with icons */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden">
        <div
          className="pointer-events-auto flex items-center gap-0.5 rounded-full border px-1.5 py-1.5 shadow-lg"
          style={glassStyle(isDark)}
        >
          {PRIMARY_NAV.map((item) => {
            const Icon = NAV_ICONS[item.href] ?? Home;
            const isActive = item.href === activeHref;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
                onClick={() => handleTabClick(item.href)}
                className={cn(
                  "relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                  isActive ? "text-[var(--ink)]" : "text-[var(--muted)]"
                )}
              >
                {isActive && <ActiveLamp layoutId="nav-lamp-mobile" compact />}
                <Icon
                  size={19}
                  strokeWidth={2.5}
                  aria-hidden="true"
                  className="relative z-10"
                />
              </Link>
            );
          })}

          <div
            className="mx-0.5 h-6 w-px shrink-0"
            style={{ backgroundColor: "color-mix(in srgb, var(--ink) 16%, transparent)" }}
          />

          {themeToggleButton("h-11 w-11")}
        </div>
      </div>
    </>
  );
}
