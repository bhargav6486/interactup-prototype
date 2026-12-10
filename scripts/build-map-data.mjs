/**
 * Build-time map data generator for InteractUp's Pan-India dot-matrix map.
 *
 * Reads Natural Earth 10m Admin-0 Countries (India POV, Public Domain),
 * projects to a 680x560 Mercator viewport, simplifies polygons, generates
 * hex-offset dot-matrix paths via 2D even-odd point-in-polygon (winding-independent),
 * and writes src/data/indiaMapData.ts so runtime has zero geometry work or network requests.
 *
 * Usage: node scripts/build-map-data.mjs
 */

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { geoMercator } from "d3-geo";

const INPUT_GEOJSON =
  process.argv[2] ||
  "C:\\Users\\harsh\\.gemini\\antigravity\\brain\\9121c858-1f45-40f1-b566-1a7f0acfb58a\\scratch\\ne_10m_admin_0_countries_ind.geojson";
const OUTPUT_TS = path.resolve("src/data/indiaMapData.ts");

const WIDTH = 680;
const HEIGHT = 560;
const DOT_SPACING = 8.5;
const SIMPLIFY_TOLERANCE = 0.85; // px in 680x560 space

const WINDOW_BOX = {
  type: "MultiPoint",
  coordinates: [
    [62, 5],
    [98, 5],
    [98, 37.5],
    [62, 37.5],
  ],
};

const projection = geoMercator().fitExtent(
  [
    [8, 8],
    [WIDTH - 8, HEIGHT - 8],
  ],
  WINDOW_BOX
);

const TARGET_NEIGHBORS = new Set([
  "Pakistan",
  "China",
  "Nepal",
  "Bhutan",
  "Bangladesh",
  "Myanmar",
  "Sri Lanka",
  "Afghanistan",
  "Tajikistan",
]);

function sqSegDist(p, a, b) {
  let x = a[0];
  let y = a[1];
  const dx = b[0] - x;
  const dy = b[1] - y;
  if (dx !== 0 || dy !== 0) {
    const t = ((p[0] - x) * dx + (p[1] - y) * dy) / (dx * dx + dy * dy);
    if (t > 1) {
      x = b[0];
      y = b[1];
    } else if (t > 0) {
      x += dx * t;
      y += dy * t;
    }
  }
  const ex = p[0] - x;
  const ey = p[1] - y;
  return ex * ex + ey * ey;
}

function simplifyDP(pts, sqTol) {
  if (pts.length <= 2) return pts;
  const markers = new Uint8Array(pts.length);
  markers[0] = 1;
  markers[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length > 0) {
    const [first, last] = stack.pop();
    let maxSqDist = 0;
    let index = -1;
    for (let i = first + 1; i < last; i++) {
      const d = sqSegDist(pts[i], pts[first], pts[last]);
      if (d > maxSqDist) {
        index = i;
        maxSqDist = d;
      }
    }
    if (maxSqDist > sqTol && index !== -1) {
      markers[index] = 1;
      if (index - first > 1) stack.push([first, index]);
      if (last - index > 1) stack.push([index, last]);
    }
  }
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    if (markers[i]) out.push(pts[i]);
  }
  return out;
}

function ringInWindow(projectedRing) {
  let minX = Infinity,
    maxX = -Infinity,
    minY = Infinity,
    maxY = -Infinity;
  for (const [x, y] of projectedRing) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  return maxX >= -20 && minX <= WIDTH + 20 && maxY >= -20 && minY <= HEIGHT + 20;
}

function processGeometry(geometry) {
  const polygons =
    geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
  const rings = [];
  let svgPath = "";

  for (const poly of polygons) {
    for (const rawRing of poly) {
      const projected = rawRing.map((pt) => projection(pt)).filter(Boolean);
      if (projected.length < 3 || !ringInWindow(projected)) continue;
      const simplified = simplifyDP(projected, SIMPLIFY_TOLERANCE * SIMPLIFY_TOLERANCE);
      if (simplified.length < 3) continue;

      let minX = Infinity,
        maxX = -Infinity,
        minY = Infinity,
        maxY = -Infinity;
      for (const [x, y] of simplified) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
      if (maxX - minX < 2.5 && maxY - minY < 2.5) continue;

      rings.push({ pts: simplified, minX, maxX, minY, maxY });
      svgPath +=
        simplified
          .map(([x, y], idx) => `${idx === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`)
          .join("") + "Z";
    }
  }

  return { rings, svgPath };
}

function pointInRings(x, y, rings) {
  let inside = false;
  for (const r of rings) {
    if (x < r.minX || x > r.maxX || y < r.minY || y > r.maxY) continue;
    const pts = r.pts;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i][0],
        yi = pts[i][1];
      const xj = pts[j][0],
        yj = pts[j][1];
      const intersect =
        yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-12) + xi;
      if (intersect) inside = !inside;
    }
  }
  return inside;
}

const raw = JSON.parse(fs.readFileSync(INPUT_GEOJSON, "utf8"));
const indiaFeature = raw.features.find(
  (f) => f.properties?.ISO_A3 === "IND" || f.properties?.NAME === "India"
);
if (!indiaFeature) {
  throw new Error("Could not find India feature in Natural Earth India-POV dataset.");
}

const neighborFeatures = raw.features.filter((f) =>
  TARGET_NEIGHBORS.has(f.properties?.NAME || f.properties?.ADMIN)
);

const indiaProcessed = processGeometry(indiaFeature.geometry);
const neighborRings = [];
let neighborPath = "";
for (const feat of neighborFeatures) {
  const res = processGeometry(feat.geometry);
  neighborRings.push(...res.rings);
  neighborPath += res.svgPath;
}

// Generate hex-offset dot-matrix paths
const dy = (DOT_SPACING * Math.sqrt(3)) / 2;
let indiaDotsPath = "";
let neighborDotsPath = "";
let indiaDotCount = 0;
let neighborDotCount = 0;

for (let row = 0, y = 4; y <= HEIGHT - 4; row++, y += dy) {
  const xOffset = row % 2 === 1 ? DOT_SPACING / 2 : 0;
  for (let x = 4 + xOffset; x <= WIDTH - 4; x += DOT_SPACING) {
    const seg = `M${x.toFixed(1)} ${y.toFixed(1)}h0`;
    if (pointInRings(x, y, indiaProcessed.rings)) {
      indiaDotsPath += seg;
      indiaDotCount++;
    } else if (pointInRings(x, y, neighborRings)) {
      neighborDotsPath += seg;
      neighborDotCount++;
    }
  }
}

// Project static labels using the exact same projection
function labelPos(name, lat, lng, kind) {
  const [x, y] = projection([lng, lat]);
  return { name, x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), kind };
}

const labels = [
  labelPos("INDIA", 22.8, 79.2, "india"),
  labelPos("Pakistan", 29.8, 69.2, "neighbor"),
  labelPos("China", 33.4, 88.5, "neighbor"),
  labelPos("Nepal", 28.2, 84.1, "neighbor"),
  labelPos("Bhutan", 27.4, 90.4, "neighbor"),
  labelPos("Bangladesh", 24.0, 90.2, "neighbor"),
  labelPos("Myanmar", 21.5, 96.0, "neighbor"),
  labelPos("Sri Lanka", 7.8, 80.7, "neighbor"),
  labelPos("Arabian Sea", 15.5, 65.8, "water"),
  labelPos("Bay of Bengal", 14.5, 88.2, "water"),
  labelPos("Indian Ocean", 6.2, 74.5, "water"),
];

const projScale = projection.scale();
const [tx, ty] = projection.translate();

const output = `// AUTO-GENERATED by scripts/build-map-data.mjs — do not edit by hand.
// Source: Natural Earth 10m Admin-0 Countries (India POV: ne_10m_admin_0_countries_ind), Public Domain.

export const MAP_VIEWBOX_WIDTH = ${WIDTH};
export const MAP_VIEWBOX_HEIGHT = ${HEIGHT};
export const MAP_DOT_SPACING = ${DOT_SPACING};

export const MERCATOR_SCALE = ${projScale.toFixed(6)};
export const MERCATOR_TRANSLATE_X = ${tx.toFixed(6)};
export const MERCATOR_TRANSLATE_Y = ${ty.toFixed(6)};

export interface MapRegionLabel {
  name: string;
  x: number;
  y: number;
  kind: "india" | "neighbor" | "water";
}

export const MAP_LABELS: MapRegionLabel[] = ${JSON.stringify(labels, null, 2)};

export const INDIA_LAND_PATH = ${JSON.stringify(indiaProcessed.svgPath)};
export const NEIGHBOR_LAND_PATH = ${JSON.stringify(neighborPath)};
export const INDIA_DOTS_PATH = ${JSON.stringify(indiaDotsPath)};
export const NEIGHBOR_DOTS_PATH = ${JSON.stringify(neighborDotsPath)};
`;

fs.writeFileSync(OUTPUT_TS, output, "utf8");

const rawBytes = Buffer.byteLength(output, "utf8");
const gzBytes = zlib.gzipSync(output).length;
console.log(
  `Generated ${OUTPUT_TS}\n` +
    `  India dots: ${indiaDotCount}, Neighbor dots: ${neighborDotCount}\n` +
    `  Raw size: ${(rawBytes / 1024).toFixed(2)} KB\n` +
    `  Gzipped size: ${(gzBytes / 1024).toFixed(2)} KB`
);
