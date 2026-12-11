"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const HeroShaderBackground = dynamic(() => import("./HeroShaderBackground"), {
  ssr: false,
});

function StaticHeroBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
      style={{
        backgroundImage:
          "linear-gradient(125deg, #FAF8F5 0%, #F1EDE6 46%, rgba(255,255,255,0.72) 54%, #F1EDE6 64%, #FAF8F5 100%)",
      }}
    >
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ivory to-transparent" />
    </div>
  );
}

/**
 * Serves the static ivory/sand CSS gradient on mobile (< 768px), reduced-motion,
 * or low-core devices to protect LCP and 60fps scrolling.
 * Serves the WebGL shader stack only on capable desktop devices after idle when visible.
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
      <StaticHeroBackdrop />
      {shouldRenderWebGL && <HeroShaderBackground />}
    </div>
  );
}
