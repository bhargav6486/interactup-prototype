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
    const ivory = readCssToken("--bg-ivory");
    const stone = readCssToken("--bg-stone");
    const terracotta = readCssToken("--accent-terracotta");
    const onDark = readCssToken("--accent-on-dark") || terracotta;

    // The pale on-dark accent disappears on cream, and terracotta disappears on
    // near-black: pick by the luminance of the surface we are painting over.
    const dark = isDarkColor(ivory);
    return { ivory, stone, accent: dark ? onDark : terracotta };
  }, []);

  return (
    <Shader className="h-full w-full">
      <Swirl colorA={palette.ivory} colorB={palette.stone} detail={1.7} />
      <ChromaFlow
        baseColor={palette.ivory}
        downColor={palette.accent}
        leftColor={palette.accent}
        rightColor={palette.accent}
        upColor={palette.accent}
        momentum={45}
        radius={5}
        intensity={1.5}
      />
      <FilmGrain strength={0.05} />
    </Shader>
  );
}

/** Cheap sRGB luminance check for a #rrggbb token. */
function isDarkColor(value: string): boolean {
  const hex = value.replace("#", "").trim();
  if (hex.length !== 6) return false;
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.5;
}

