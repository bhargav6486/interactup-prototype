"use client";

import React, { useMemo } from "react";
import { Shader, Swirl, ChromaFlow, FlutedGlass, FilmGrain } from "shaders/react";
import { readCssToken } from "@/lib/cssTokens";

export default function HeroShaderBackground() {
  const palette = useMemo(() => {
    const ivory = readCssToken("--bg-ivory");
    const stone = readCssToken("--bg-stone");
    const terracotta = readCssToken("--accent-terracotta");
    return { ivory, stone, terracotta };
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden will-change-transform"
      aria-hidden="true"
    >
      <Shader className="h-full w-full">
        <Swirl
          colorA={palette.ivory}
          colorB={palette.stone}
          detail={1.7}
        />
        <ChromaFlow
          baseColor={palette.ivory}
          downColor={palette.terracotta}
          leftColor={palette.terracotta}
          rightColor={palette.terracotta}
          upColor={palette.terracotta}
          momentum={13}
          radius={3.5}
        />
        <FlutedGlass
          aberration={0.61}
          angle={31}
          frequency={8}
          highlight={0.12}
          highlightSoftness={0}
          lightAngle={-90}
          refraction={4}
          shape="rounded"
          softness={1}
          speed={0.15}
        />
        <FilmGrain strength={0.05} />
      </Shader>
      {/* Subtle bottom fade into the page background */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ivory to-transparent" />
    </div>
  );
}

