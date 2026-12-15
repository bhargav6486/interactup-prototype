"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "./ThemeProvider";

const TouchChromaCanvas = dynamic(() => import("./TouchChromaCanvas"), { ssr: false });

/**
 * Mobile counterpart to the desktop ChromaFlow hero.
 *
 * Phones have no cursor, so the shader is mounted on the first touch and fed by
 * the same window-level pointer tracking the library already does — the colour
 * trail forms at the finger. It fades out after lift and the WebGL context is
 * released once the hero scrolls away, so an idle phone is not running a 60fps
 * canvas.
 *
 * The CSS `HeroPointerGlow` underneath stays as the ambient state.
 */
export function HeroTouchChroma() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [armed, setArmed] = useState(false);
  const [active, setActive] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const hero = host.parentElement ?? host;

    const mqMobile = window.matchMedia("(max-width: 767.98px)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const supported = () =>
      mqMobile.matches && !mqReduced.matches && (navigator.hardwareConcurrency ?? 8) > 2;

    // Only listen on phones; desktop keeps the always-on shader.
    if (!mqMobile.matches) return;

    let fadeTimer: number | undefined;

    const wake = () => {
      if (!supported()) return;
      window.clearTimeout(fadeTimer);
      setArmed(true);
      setActive(true);
    };

    // Touch events, not pointer events: the browser cancels the pointer as soon
    // as it takes the gesture over for scrolling, which is exactly the drag we
    // want the colour to follow.
    const onTouchMove = () => wake();
    const onTouchStart = () => wake();
    const onTouchEnd = () => {
      window.clearTimeout(fadeTimer);
      fadeTimer = window.setTimeout(() => setActive(false), 900);
    };

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });

    // Pointer down still covers a stylus or a phone-sized desktop window.
    hero.addEventListener("pointerdown", wake, { passive: true });

    // Free the context when the hero leaves the viewport.
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (entry && !entry.isIntersecting) {
          setActive(false);
          setArmed(false);
        }
      },
      { threshold: 0 },
    );
    io.observe(hero);

    return () => {
      window.clearTimeout(fadeTimer);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      hero.removeEventListener("pointerdown", wake);
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden md:hidden"
    >
      {armed && (
        <div
          key={theme}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            active ? "opacity-100" : "opacity-0"
          }`}
        >
          <TouchChromaCanvas />
        </div>
      )}
    </div>
  );
}
