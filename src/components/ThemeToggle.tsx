"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

/**
 * Light/dark theme switch. Shared by the public navbar and the isolated admin
 * console; the selected theme is persisted in localStorage and applied by the
 * inline script in the root layout before first paint.
 */
export function ThemeToggle({ className = "", showLabel = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";
  const padding = showLabel ? "px-3.5" : "px-2.5";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border border-border-subtle bg-surface/80 text-sm font-semibold text-ink-secondary transition-colors duration-200 hover:bg-stone hover:text-ink ${padding} ${className}`}
    >
      {isDark ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
      {showLabel && <span>{isDark ? "Light theme" : "Dark theme"}</span>}
    </button>
  );
}
