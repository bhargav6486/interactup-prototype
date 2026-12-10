"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { HUB_PINS, type HubId, type HubPin } from "@/data/hubs";
import {
  INDIA_DOTS_PATH,
  INDIA_LAND_PATH,
  MAP_LABELS,
  MAP_VIEWBOX_HEIGHT,
  MAP_VIEWBOX_WIDTH,
  MERCATOR_SCALE,
  MERCATOR_TRANSLATE_X,
  MERCATOR_TRANSLATE_Y,
  NEIGHBOR_DOTS_PATH,
  NEIGHBOR_LAND_PATH,
} from "@/data/indiaMapData";
import { mapTheme } from "@/lib/mapTheme";

export interface HubMapProps {
  active: HubId;
  onActiveChange: (id: HubId) => void;
}

const DESKTOP_ZOOM = 2.6;
const MOBILE_ZOOM = 2.2;
const DESKTOP_DURATION_MS = 1200;
const MOBILE_DURATION_MS = 800;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const clamp01 = (v: number) => clamp(v, 0, 1);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function projectLngLat(lng: number, lat: number) {
  const lam = (lng * Math.PI) / 180;
  const phi = (lat * Math.PI) / 180;
  return {
    x: MERCATOR_SCALE * lam + MERCATOR_TRANSLATE_X,
    y:
      MERCATOR_TRANSLATE_Y -
      MERCATOR_SCALE * Math.log(Math.tan(Math.PI / 4 + phi / 2)),
  };
}

const PROJECTED_HUBS = HUB_PINS.map((hub) => ({
  ...hub,
  ...projectLngLat(hub.lng, hub.lat),
}));

interface Flight {
  fromZoom: number;
  toZoom: number;
  fromPanX: number;
  toPanX: number;
  fromPanY: number;
  toPanY: number;
  start: number;
  duration: number;
}

export default function HubMap({ active, onActiveChange }: HubMapProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const svgGroupRef = useRef<SVGGElement | null>(null);
  const labelsGroupRef = useRef<SVGGElement | null>(null);
  const pinRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const kickRef = useRef<() => void>(() => {});

  const [pannedAway, setPannedAway] = useState(false);
  const [prevActive, setPrevActive] = useState<HubId>(active);
  const [hoverId, setHoverId] = useState<HubPin["id"] | null>(null);

  if (active !== prevActive) {
    setPrevActive(active);
    setPannedAway(false);
  }

  const camRef = useRef({
    zoom: 1,
    panX: 0,
    panY: 0,
    flight: null as Flight | null,
    dragging: false,
    pointerId: -1,
    lastX: 0,
    lastY: 0,
    cardW: 680,
    cardH: 440,
    onScreen: true,
    reduced: false,
  });

  // Apply camera state directly to SVG <g>, region labels opacity, and HTML overlay pins
  const applyTransform = useCallback(() => {
    const c = camRef.current;
    const g = svgGroupRef.current;
    if (g) {
      g.setAttribute(
        "transform",
        `translate(${c.panX.toFixed(2)}, ${c.panY.toFixed(2)}) scale(${c.zoom.toFixed(4)})`
      );
    }

    const lg = labelsGroupRef.current;
    if (lg) {
      // Fade out country and water labels past zoom 1.8 so city view stays clean
      const labelAlpha = c.zoom >= 1.8 ? 0 : clamp01(1 - (c.zoom - 1.25) / 0.55);
      lg.style.opacity = labelAlpha.toFixed(3);
    }

    const baseScale = Math.min(
      c.cardW / MAP_VIEWBOX_WIDTH,
      c.cardH / MAP_VIEWBOX_HEIGHT
    );
    const baseX = (c.cardW - MAP_VIEWBOX_WIDTH * baseScale) / 2;
    const baseY = (c.cardH - MAP_VIEWBOX_HEIGHT * baseScale) / 2;

    for (let i = 0; i < PROJECTED_HUBS.length; i++) {
      const hub = PROJECTED_HUBS[i];
      const el = pinRefs.current[i];
      if (!hub || !el) continue;

      const sx = baseX + (c.panX + hub.x * c.zoom) * baseScale;
      const sy = baseY + (c.panY + hub.y * c.zoom) * baseScale;
      el.style.transform = `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, 0) translate(-50%, -50%)`;
    }
  }, []);

  // ResizeObserver, reduced-motion, IntersectionObserver, and rAF animation loop
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const c = camRef.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      c.reduced = mq.matches;
    };
    syncMotion();
    mq.addEventListener("change", syncMotion);

    const measure = () => {
      c.cardW = card.clientWidth || 680;
      c.cardH = card.clientHeight || 440;
      applyTransform();
    };
    const ro = new ResizeObserver(measure);
    ro.observe(card);
    measure();

    let raf = 0;
    const tick = (now: number) => {
      raf = 0;
      const f = c.flight;
      if (f) {
        const t = c.reduced || f.duration <= 0 ? 1 : clamp01((now - f.start) / f.duration);
        const e = easeInOutCubic(t);
        c.zoom = f.fromZoom + (f.toZoom - f.fromZoom) * e;
        c.panX = f.fromPanX + (f.toPanX - f.fromPanX) * e;
        c.panY = f.fromPanY + (f.toPanY - f.fromPanY) * e;
        if (t >= 1) {
          c.zoom = f.toZoom;
          c.panX = f.toPanX;
          c.panY = f.toPanY;
          c.flight = null;
        }
      }

      applyTransform();

      if (c.flight && c.onScreen && !document.hidden) {
        raf = requestAnimationFrame(tick);
      }
    };

    kickRef.current = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      c.onScreen = entry?.isIntersecting ?? true;
      if (c.onScreen && c.flight) kickRef.current();
    });
    io.observe(card);

    const onVisibility = () => {
      if (!document.hidden && c.flight) kickRef.current();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      kickRef.current = () => {};
      ro.disconnect();
      io.disconnect();
      mq.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [applyTransform]);

  // Trigger camera flight whenever `active` changes
  useEffect(() => {
    const c = camRef.current;
    const isMobile = window.innerWidth < 768;
    const duration = c.reduced ? 0 : isMobile ? MOBILE_DURATION_MS : DESKTOP_DURATION_MS;

    let toZoom = 1;
    let toPanX = 0;
    let toPanY = 0;

    if (active !== "overview") {
      const hub = PROJECTED_HUBS.find((h) => h.id === active);
      if (hub) {
        toZoom = isMobile ? MOBILE_ZOOM : DESKTOP_ZOOM;
        toPanX = MAP_VIEWBOX_WIDTH / 2 - hub.x * toZoom;
        toPanY = MAP_VIEWBOX_HEIGHT / 2 - hub.y * toZoom;
      }
    }

    if (duration === 0) {
      c.zoom = toZoom;
      c.panX = toPanX;
      c.panY = toPanY;
      c.flight = null;
      applyTransform();
      return;
    }

    c.flight = {
      fromZoom: c.zoom,
      toZoom,
      fromPanX: c.panX,
      toPanX,
      fromPanY: c.panY,
      toPanY,
      start: performance.now(),
      duration,
    };
    kickRef.current();
  }, [active, applyTransform]);

  // Escape returns to overview
  useEffect(() => {
    if (active === "overview" && !pannedAway) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPannedAway(false);
        onActiveChange("overview");
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [active, pannedAway, onActiveChange]);

  const handlePinKey = (index: number, e: React.KeyboardEvent) => {
    const total = PROJECTED_HUBS.length;
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % total;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (index - 1 + total) % total;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = total - 1;
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const target = PROJECTED_HUBS[index];
      if (target) onActiveChange(target.id);
      return;
    }

    if (next !== null) {
      e.preventDefault();
      const target = PROJECTED_HUBS[next];
      if (!target) return;
      onActiveChange(target.id);
      pinRefs.current[next]?.focus({ preventScroll: true });
    }
  };

  const showReset = active !== "overview" || pannedAway;

  return (
    <div
      ref={cardRef}
      data-slot="hub-map"
      data-active={active}
      className="relative h-full w-full select-none overflow-hidden rounded-2xl touch-pan-y"
      style={{ backgroundColor: mapTheme.mapSurface }}
      onPointerDown={(e) => {
        // Desktop click-drag pan only (never trap touch scrolling)
        if (e.pointerType === "touch" || e.button !== 0) return;
        const c = camRef.current;
        if (c.zoom <= 1.05 && !c.flight) return;
        if ((e.target as Element).closest("[data-pin]")) return;
        c.flight = null;
        c.dragging = true;
        c.pointerId = e.pointerId;
        c.lastX = e.clientX;
        c.lastY = e.clientY;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const c = camRef.current;
        if (!c.dragging || e.pointerId !== c.pointerId || e.pointerType === "touch") return;
        const baseScale = Math.min(
          c.cardW / MAP_VIEWBOX_WIDTH,
          c.cardH / MAP_VIEWBOX_HEIGHT
        );
        const dx = (e.clientX - c.lastX) / Math.max(baseScale, 0.1);
        const dy = (e.clientY - c.lastY) / Math.max(baseScale, 0.1);
        c.lastX = e.clientX;
        c.lastY = e.clientY;

        const minPanX = MAP_VIEWBOX_WIDTH * (1 - c.zoom) - 60;
        const maxPanX = 60;
        const minPanY = MAP_VIEWBOX_HEIGHT * (1 - c.zoom) - 60;
        const maxPanY = 60;

        c.panX = clamp(c.panX + dx, minPanX, maxPanX);
        c.panY = clamp(c.panY + dy, minPanY, maxPanY);
        setPannedAway(true);
        applyTransform();
      }}
      onPointerUp={(e) => {
        const c = camRef.current;
        if (e.pointerId !== c.pointerId) return;
        c.dragging = false;
        c.pointerId = -1;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
      onPointerCancel={() => {
        camRef.current.dragging = false;
        camRef.current.pointerId = -1;
      }}
    >
      {/* Pure Bundled SVG Dot-Matrix Map (zero network requests) */}
      <svg
        viewBox={`0 0 ${MAP_VIEWBOX_WIDTH} ${MAP_VIEWBOX_HEIGHT}`}
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
        aria-hidden="true"
      >
        <rect
          width={MAP_VIEWBOX_WIDTH}
          height={MAP_VIEWBOX_HEIGHT}
          fill={mapTheme.water}
        />

        <g ref={svgGroupRef}>
          {/* Filled Land + Subtle Coastline */}
          <path
            d={NEIGHBOR_LAND_PATH}
            fill={mapTheme.land}
            stroke={mapTheme.coastline}
            strokeWidth="1.2"
          />
          <path
            d={INDIA_LAND_PATH}
            fill={mapTheme.land}
            stroke={mapTheme.coastline}
            strokeWidth="1.2"
          />

          {/* Single-Path Hex-Offset Dot-Matrix Texture */}
          <path
            d={NEIGHBOR_DOTS_PATH}
            fill="none"
            stroke={mapTheme.landDot}
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity={mapTheme.neighborDotOpacity}
          />
          <path
            d={INDIA_DOTS_PATH}
            fill="none"
            stroke={mapTheme.landDot}
            strokeWidth="3.1"
            strokeLinecap="round"
          />

          {/* Country-Level Borders Only */}
          <path
            d={NEIGHBOR_LAND_PATH}
            fill="none"
            stroke={mapTheme.countryBorder}
            strokeWidth="0.85"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={INDIA_LAND_PATH}
            fill="none"
            stroke={mapTheme.countryBorder}
            strokeWidth="1.15"
            vectorEffect="non-scaling-stroke"
          />

          {/* Country & Water Labels (above dots, fade when zoomed > 1.8) */}
          <g ref={labelsGroupRef} className="pointer-events-none select-none">
            {MAP_LABELS.map((lbl) => (
              <text
                key={lbl.name}
                x={lbl.x}
                y={lbl.y}
                textAnchor="middle"
                fill={lbl.kind === "water" ? mapTheme.waterLabel : mapTheme.countryLabel}
                fontSize={lbl.kind === "india" ? 11.5 : 9.5}
                fontWeight={lbl.kind === "india" ? 700 : 500}
                fontStyle={lbl.kind === "water" ? "italic" : "normal"}
                letterSpacing={lbl.kind === "india" ? "0.14em" : "0.04em"}
                opacity={lbl.kind === "neighbor" ? 0.82 : 0.95}
              >
                {lbl.name}
              </text>
            ))}
          </g>
        </g>
      </svg>

      {/* HTML Overlay Pins (constant screen size, glued to coordinates) */}
      <div className="pointer-events-none absolute inset-0">
        {PROJECTED_HUBS.map((hub, idx) => {
          const selected = hub.id === active;
          const showLabel = selected || hoverId === hub.id;
          return (
            <button
              key={hub.id}
              ref={(el) => {
                pinRefs.current[idx] = el;
              }}
              type="button"
              data-pin={hub.id}
              aria-label={`Show hub: ${hub.name}`}
              aria-pressed={selected}
              className="pointer-events-auto absolute left-0 top-0 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
              onPointerEnter={(e) => {
                if (e.pointerType !== "touch") setHoverId(hub.id);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== "touch") setHoverId((cur) => (cur === hub.id ? null : cur));
              }}
              onClick={() => onActiveChange(hub.id)}
              onKeyDown={(e) => handlePinKey(idx, e)}
            >
              {selected && (
                <span
                  aria-hidden="true"
                  className="hub-pin-ping pointer-events-none absolute h-[18px] w-[18px] rounded-full border-2 motion-reduce:hidden"
                  style={{ borderColor: mapTheme.pingRing }}
                />
              )}
              <span
                aria-hidden="true"
                className="block rounded-full transition-transform duration-150"
                style={{
                  width: selected ? 18 : 12,
                  height: selected ? 18 : 12,
                  backgroundColor: selected ? mapTheme.pinSelectedFill : mapTheme.pinFill,
                  border: selected
                    ? `3px solid ${mapTheme.pinSelectedRing}`
                    : `2px solid ${mapTheme.pinRing}`,
                  boxShadow: `0 2px 6px ${mapTheme.pinShadow}`,
                }}
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-semibold transition-opacity duration-150 ${
                  hub.labelSide === "left" ? "right-full mr-1" : "left-full ml-1"
                } ${showLabel ? "opacity-100" : "opacity-0"}`}
                style={{
                  backgroundColor: mapTheme.hubLabelBg,
                  borderColor: mapTheme.hubLabelBorder,
                  color: mapTheme.hubLabelText,
                }}
              >
                {hub.name}
              </span>
            </button>
          );
        })}
      </div>

      {showReset && (
        <button
          type="button"
          onClick={() => {
            setPannedAway(false);
            onActiveChange("overview");
          }}
          className="absolute right-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-xs transition-colors"
          style={{
            backgroundColor: mapTheme.captionBg,
            borderColor: mapTheme.captionBorder,
            color: mapTheme.captionText,
          }}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Show all of India
        </button>
      )}

      <div
        className="pointer-events-none absolute bottom-3 left-3 z-20 rounded-full border px-3 py-1 text-xs font-medium"
        style={{
          backgroundColor: mapTheme.captionBg,
          borderColor: mapTheme.captionBorder,
          color: mapTheme.captionText,
        }}
      >
        <span className="md:hidden">Select a hub to zoom in.</span>
        <span className="hidden md:inline">Drag to pan once zoomed in. Select a hub to zoom in.</span>
      </div>

      <p
        className="pointer-events-none absolute bottom-2 right-3 z-20 text-[11px]"
        style={{ color: mapTheme.footnoteText }}
      >
        Map is illustrative and not to scale.
      </p>
    </div>
  );
}
