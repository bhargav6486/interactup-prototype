"use client";

import React, { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

const HeroShaderBackground = dynamic(() => import("./HeroShaderBackground"), {
  ssr: false,
});

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function HeroShaderWrapper() {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  if (reducedMotion) {
    return (
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-ivory"
        aria-hidden="true"
      />
    );
  }

  return <HeroShaderBackground />;
}
