"use client";

import { useEffect, useRef } from "react";

/**
 * Touch/mobile counterpart to the desktop ChromaFlow shader: an orange radial
 * glow that follows the finger, with a slow idle drift when untouched.
 * Desktop keeps the WebGL shader, so this is hidden from `md` upward.
 */
export function HeroPointerGlow() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let idleTimer: number | undefined;

    const place = (clientX: number, clientY: number) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--glow-x", `${x}%`);
        el.style.setProperty("--glow-y", `${y}%`);
        el.dataset.active = "true";
      });
    };

    const onPointerMove = (event: PointerEvent) => place(event.clientX, event.clientY);
    const onPointerDown = (event: PointerEvent) => {
      place(event.clientX, event.clientY);
      window.clearTimeout(idleTimer);
    };
    const onPointerUp = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        if (el) el.dataset.active = "false";
      }, 1200);
    };

    // Listen on the hero section, not the window: no work while the user scrolls elsewhere.
    const host = el.parentElement ?? el;
    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerdown", onPointerDown, { passive: true });
    host.addEventListener("pointerup", onPointerUp, { passive: true });
    host.addEventListener("pointercancel", onPointerUp, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(idleTimer);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerdown", onPointerDown);
      host.removeEventListener("pointerup", onPointerUp);
      host.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-active="false"
      className="hero-pointer-glow pointer-events-none absolute inset-0 z-0 md:hidden"
    />
  );
}
