"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const HeroShaderBackground = dynamic(() => import("./HeroShaderBackground"), {
  ssr: false,
});

/**
 * Restores the interactive WebGL shader background on the Home hero after initial idle,
 * while pausing when scrolled offscreen or tab-hidden and skipping on mobile/reduced-motion.
 */
export function HeroShaderWrapper() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [capable, setCapable] = useState(false);
  const [idleReady, setIdleReady] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqDesktop = window.matchMedia("(min-width: 768px)");

    const evaluate = () => {
      const cores = navigator.hardwareConcurrency ?? 8;
      setCapable(!mqReduced.matches && mqDesktop.matches && cores > 4);
    };

    evaluate();
    mqReduced.addEventListener("change", evaluate);
    mqDesktop.addEventListener("change", evaluate);

    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    let idleId: number | undefined;
    let timeoutId: number | undefined;
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(() => setIdleReady(true), { timeout: 300 });
    } else {
      timeoutId = window.setTimeout(() => setIdleReady(true), 200);
    }

    return () => {
      mqReduced.removeEventListener("change", evaluate);
      mqDesktop.removeEventListener("change", evaluate);
      document.removeEventListener("visibilitychange", onVisibility);
      if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !capable) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin: "120px 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [capable]);

  const shouldRenderWebGL = capable && idleReady && inView && tabVisible;

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
      {shouldRenderWebGL && <HeroShaderBackground />}
    </div>
  );
}
