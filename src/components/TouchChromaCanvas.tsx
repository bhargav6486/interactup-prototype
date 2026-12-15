"use client";

import React, { useMemo } from "react";
import { Shader, Swirl, ChromaFlow, FilmGrain } from "shaders/react";
import { readCssToken } from "@/lib/cssTokens";

/**
 * Touch-driven ChromaFlow for phones.
 *
 * Mirrors the desktop hero (HeroShaderBackground) without the FlutedGlass pass,
 * which is the most expensive one and reads as noise at 390px.
 *
 * ChromaFlow only paints the moving plume; it needs a base layer under it, so
 * the Swirl pass stays even though it is static.
 *
 * Mounted only while a finger is down (the controller owns that), so an idle
 * phone never runs this canvas.
 */
export default function TouchChromaCanvas() {
  const palette = useMemo(() => {
    const ground = readCssToken("--ground");
    const surface = readCssToken("--surface");
    const chroma = readCssToken("--chroma");
    return { ground, surface, chroma };
  }, []);

  return (
    <Shader className="h-full w-full">
      <Swirl colorA={palette.ground} colorB={palette.surface} detail={1.7} />
      <ChromaFlow
        baseColor={palette.ground}
        downColor={palette.chroma}
        leftColor={palette.chroma}
        rightColor={palette.chroma}
        upColor={palette.chroma}
        momentum={45}
        radius={5}
        intensity={1.5}
      />
      <FilmGrain strength={0.05} />
    </Shader>
  );
}
