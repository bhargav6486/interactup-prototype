/**
 * Builds every site image from the four AI source sheets in assets-source/ai/.
 *
 *   npm run images                 # full run, Real-ESRGAN if available
 *   npm run images -- --no-esrgan  # force the Lanczos fallback
 *   npm run images -- --only=gallery-theatre,immersion-hero
 *   npm run images -- --force      # ignore the 2x cache and redo the upscale
 *
 * Steps per entry (see src/data/images.manifest.json):
 *   1. detect the ivory gutters in the sheet (they are NOT equal thirds),
 *   2. trim 1% inside each cell and crop to the target ratio with the anchor,
 *   3. upscale: Real-ESRGAN x4 -> Lanczos to 2x native (the "2x base"),
 *      or plain Lanczos when the tool is unavailable,
 *   4. Lanczos from the 2x base to each export width (total scale <= 2.5x
 *      native) and encode WebP at q82 (q78-80 only when a size budget
 *      demands it), inside the size budget,
 *   5. write src/data/images.generated.json + docs/image-preview.png.
 *
 * The originals are never modified. The Real-ESRGAN build is fetched once into
 * .cache/realesrgan (git-ignored) and upscaled crops are cached in .cache/images.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import sharp from "sharp";

const run = promisify(execFile);

const ROOT = process.cwd();
const MANIFEST_PATH = path.join(ROOT, "src/data/images.manifest.json");
const GENERATED_PATH = path.join(ROOT, "src/data/images.generated.json");
const GENERATED_TS_PATH = path.join(ROOT, "src/data/images.generated.ts");
const PREVIEW_PATH = path.join(ROOT, "docs/image-preview.png");
const CACHE_DIR = path.join(ROOT, ".cache/images");
const TOOL_DIR = path.join(ROOT, ".cache/realesrgan");

const IVORY = [250, 248, 245]; // #FAF8F5
const IVORY_TOLERANCE = 14;
const GUTTER_SCORE = 0.92;
const MIN_GUTTER_PX = 3;

const MAX_SCALE = 2.5; // hard ceiling for native -> export
const ESRGAN_SCALE = 2; // Real-ESRGAN result is reduced to 2x native
const QUALITY = 82;
const MIN_QUALITY = 78;

const BUDGETS_KB = {
  gallery: [120, 45],
  landscape: [220, 220],
  hero: [350, 120],
};

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const option = (name) => {
  const hit = args.find((arg) => arg.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : null;
};

const FORCE = flag("force");
const ONLY = option("only")?.split(",").map((id) => id.trim()) ?? null;
const SKIP_ESRGAN = flag("no-esrgan") || process.env.IMAGES_NO_ESRGAN === "1";

const manifest = JSON.parse(await fs.readFile(MANIFEST_PATH, "utf8"))
  .filter((entry) => !ONLY || ONLY.includes(entry.id));

const rawCache = new Map();
const detectedCells = new Map();

const nearIvory = (r, g, b) =>
  Math.abs(r - IVORY[0]) <= IVORY_TOLERANCE &&
  Math.abs(g - IVORY[1]) <= IVORY_TOLERANCE &&
  Math.abs(b - IVORY[2]) <= IVORY_TOLERANCE;

function runs(flags) {
  const out = [];
  let start = -1;
  for (let i = 0; i < flags.length; i += 1) {
    if (flags[i] && start === -1) start = i;
    if ((!flags[i] || i === flags.length - 1) && start !== -1) {
      const end = flags[i] ? i : i - 1;
      if (end - start + 1 >= MIN_GUTTER_PX) out.push([start, end]);
      start = -1;
    }
  }
  return out;
}

async function loadRaw(source) {
  if (rawCache.has(source)) return rawCache.get(source);
  const { data, info } = await sharp(path.join(ROOT, source))
    .rotate()
    .removeAlpha()
    .toColourspace("srgb")
    .raw()
    .toBuffer({ resolveWithObject: true });
  const cached = { data, width: info.width, height: info.height, channels: info.channels };
  rawCache.set(source, cached);
  return cached;
}

async function detectCells(source) {
  if (detectedCells.has(source)) return detectedCells.get(source);
  const { data, width, height, channels } = await loadRaw(source);

  const colScore = new Float64Array(width);
  for (let x = 0; x < width; x += 1) {
    let hit = 0;
    for (let y = 0; y < height; y += 1) {
      const i = (y * width + x) * channels;
      if (nearIvory(data[i], data[i + 1], data[i + 2])) hit += 1;
    }
    colScore[x] = hit / height;
  }

  const rowScore = new Float64Array(height);
  for (let y = 0; y < height; y += 1) {
    let hit = 0;
    for (let x = 0; x < width; x += 1) {
      const i = (y * width + x) * channels;
      if (nearIvory(data[i], data[i + 1], data[i + 2])) hit += 1;
    }
    rowScore[y] = hit / width;
  }

  const gutterCols = runs(Array.from(colScore, (s) => s >= GUTTER_SCORE));
  const gutterRows = runs(Array.from(rowScore, (s) => s >= GUTTER_SCORE));

  const contentRanges = (gutters, total) => {
    const ranges = [];
    let cursor = 0;
    for (const [start, end] of gutters) {
      if (start - cursor >= 60) ranges.push([cursor, start - 1]);
      cursor = end + 1;
    }
    if (total - cursor >= 60) ranges.push([cursor, total - 1]);
    return ranges;
  };

  const xRanges = contentRanges(gutterCols, width);
  const yRanges = contentRanges(gutterRows, height);

  const cells = [];
  for (const [y0, y1] of yRanges) {
    for (const [x0, x1] of xRanges) {
      cells.push({ x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 });
    }
  }

  const result = { width, height, gutterCols, gutterRows, cells };
  detectedCells.set(source, result);
  console.log(
    `  ${path.basename(source)}: ${width}x${height}, ${cells.length} cells, ` +
      `gutters x=${JSON.stringify(gutterCols)} y=${JSON.stringify(gutterRows)}`
  );
  for (const [i, c] of cells.entries()) {
    console.log(`    cell ${i}: ${c.x},${c.y} ${c.w}x${c.h}`);
  }
  return result;
}

function trimBox(box) {
  const insetX = Math.max(2, Math.round(box.w * 0.01));
  const insetY = Math.max(2, Math.round(box.h * 0.01));
  return {
    x: box.x + insetX,
    y: box.y + insetY,
    w: box.w - insetX * 2,
    h: box.h - insetY * 2,
  };
}

function cropToRatio(box, ratio, anchor) {
  const [ax, ay] = anchor;
  let { x, y, w, h } = box;
  if (w / h > ratio) {
    const nextW = Math.round(h * ratio);
    x += Math.round((w - nextW) * ax);
    w = nextW;
  } else {
    const nextH = Math.round(w / ratio);
    y += Math.round((h - nextH) * ay);
    h = nextH;
  }
  return { x, y, w, h };
}

function budgetFor(entry, index) {
  const table = BUDGETS_KB[entry.kind] ?? BUDGETS_KB.landscape;
  return table[Math.min(index, table.length - 1)];
}

function assetName() {
  const base = "realesrgan-ncnn-vulkan-20220424";
  if (process.platform === "win32") return `${base}-windows.zip`;
  if (process.platform === "darwin") return `${base}-macos.zip`;
  return `${base}-ubuntu.zip`;
}

async function ensureEsrgan() {
  if (SKIP_ESRGAN) return null;

  const exe = path.join(
    TOOL_DIR,
    process.platform === "win32" ? "realesrgan-ncnn-vulkan.exe" : "realesrgan-ncnn-vulkan"
  );
  try {
    await fs.access(exe);
    await fs.access(path.join(TOOL_DIR, "models/realesrgan-x4plus.param"));
    return exe;
  } catch {
    // not downloaded yet
  }

  const asset = assetName();
  const url = `https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/${asset}`;
  console.log(`Real-ESRGAN not cached; fetching ${asset} (~45 MB, one time)`);
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(180_000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const zip = path.join(TOOL_DIR, "tool.zip");
    await fs.mkdir(TOOL_DIR, { recursive: true });
    await fs.writeFile(zip, Buffer.from(await response.arrayBuffer()));
    await run("tar", ["-xf", zip, "-C", TOOL_DIR]);
    await fs.rm(zip, { force: true });
    if (process.platform === "darwin") {
      await run("xattr", ["-dr", "com.apple.quarantine", TOOL_DIR]).catch(() => {});
    }
    await fs.chmod(exe, 0o755).catch(() => {});
    await fs.access(exe);
    return exe;
  } catch (error) {
    console.warn(`  Real-ESRGAN unavailable (${error.message}); using Lanczos fallback.`);
    console.warn("  Re-run `npm run images` with network access to retry the download.");
    return null;
  }
}

async function upscaleTo2x(entry, crop, exe) {
  const key = createHash("sha1")
    .update(`${entry.id}:${crop.x},${crop.y}:${crop.w}x${crop.h}:${entry.source}`)
    .digest("hex")
    .slice(0, 12);
  const basePath = path.join(CACHE_DIR, "2x", `${entry.id}-${key}.png`);

  if (!FORCE) {
    try {
      await fs.access(basePath);
      return { basePath, method: "esrgan" };
    } catch {
      // cache miss
    }
  }

  const targetWidth = Math.round(crop.w * ESRGAN_SCALE);
  await fs.mkdir(path.dirname(basePath), { recursive: true });

  if (exe) {
    const cropPath = path.join(CACHE_DIR, "crops", `${entry.id}-${key}.png`);
    const upPath = path.join(CACHE_DIR, "4x", `${entry.id}-${key}.png`);
    await fs.mkdir(path.dirname(cropPath), { recursive: true });
    await fs.mkdir(path.dirname(upPath), { recursive: true });
    await sharp(path.join(ROOT, entry.source))
      .rotate()
      .extract({ left: crop.x, top: crop.y, width: crop.w, height: crop.h })
      .png()
      .toFile(cropPath);
    try {
      await run(
        exe,
        [
          "-i", cropPath,
          "-o", upPath,
          "-n", "realesrgan-x4plus",
          "-s", "4",
          "-m", path.join(TOOL_DIR, "models"),
          "-t", "256",
          "-f", "png",
        ],
        { timeout: 30 * 60 * 1000, maxBuffer: 16 * 1024 * 1024 }
      );
      await sharp(upPath)
        .resize({ width: targetWidth, kernel: "lanczos3" })
        .png()
        .toFile(basePath);
      await fs.rm(cropPath, { force: true });
      await fs.rm(upPath, { force: true });
      return { basePath, method: "esrgan" };
    } catch (error) {
      console.warn(`  ${entry.id}: Real-ESRGAN failed (${error.message.split("\n")[0]})`);
      console.warn("  continuing with Lanczos for the rest of this run.");
      exeBroken = true;
    }
  }

  await sharp(path.join(ROOT, entry.source))
    .rotate()
    .extract({ left: crop.x, top: crop.y, width: crop.w, height: crop.h })
    .resize({ width: targetWidth, kernel: "lanczos3" })
    .png()
    .toFile(basePath);
  return { basePath, method: "lanczos" };
}

async function buildEntry(entry, exe) {
  const ratio = entry.ratio[0] / entry.ratio[1];
  let nativeBox;

  if (entry.sheet) {
    const sheet = await detectCells(entry.source);
    const cell = sheet.cells[entry.cell];
    if (!cell) throw new Error(`${entry.id}: sheet has no cell ${entry.cell}`);
    nativeBox = trimBox(cell);
  } else {
    const meta = await sharp(path.join(ROOT, entry.source)).metadata();
    nativeBox = trimBox({ x: 0, y: 0, w: meta.width, h: meta.height });
  }

  const crop = cropToRatio(nativeBox, ratio, entry.anchor);
  const nativeWidth = crop.w;
  const cap = Math.floor(nativeWidth * MAX_SCALE);
  const targetWidths = entry.widths.map((width) => Math.min(width, cap));
  const limited = targetWidths[0] < entry.widths[0];

  const { basePath, method } = await upscaleTo2x(entry, crop, exe);
  const baseMeta = await sharp(basePath).metadata();

  const outputDir = path.dirname(path.join(ROOT, "public", entry.out));
  await fs.mkdir(outputDir, { recursive: true });
  // Remove variants from earlier runs (e.g. a different width cap) so the
  // folder always matches what the manifest currently produces.
  const prefix = `${path.basename(entry.out)}-`;
  for (const name of await fs.readdir(outputDir)) {
    if (name.startsWith(prefix)) await fs.rm(path.join(outputDir, name), { force: true });
  }

  const variants = [];
  for (const [index, targetWidth] of targetWidths.entries()) {
    const budget = budgetFor(entry, index) * 1024;
    const encode = (width, quality, kernel = "lanczos3") =>
      sharp(basePath)
        .resize({ width, height: Math.round(width / ratio), fit: "cover", kernel })
        .toColourspace("srgb")
        .webp({ quality, effort: 6 })
        .toBuffer();

    let width = targetWidth;
    let quality = QUALITY;
    let kernel = "lanczos3";
    let buffer = await encode(width, quality);

    for (let step = 0; step < 8 && buffer.length > budget; step += 1) {
      if (quality > MIN_QUALITY) {
        quality -= 2;
      } else if (width === targetWidth && width < baseMeta.width) {
        // A smoother downsample beats dropping below the quality floor or
        // losing the requested width (this is what the 1200w hero needs).
        const smoother = await encode(width, 80, "mitchell");
        if (smoother.length <= budget) {
          buffer = smoother;
          quality = 80;
          kernel = "mitchell";
          break;
        }
        width = Math.round(width * 0.9);
      } else {
        width = Math.round(width * 0.9);
      }
      buffer = await encode(width, quality);
    }

    const height = Math.round(width / ratio);
    const relative = `${entry.out}-${width}.webp`.replace(/\\/g, "/");
    const absolute = path.join(ROOT, "public", relative);
    await fs.writeFile(absolute, buffer);
    variants.push({
      file: `/${path.relative(path.join(ROOT, "public"), absolute).replace(/\\/g, "/")}`,
      width,
      height,
      bytes: buffer.length,
      quality,
      kernel,
      withinBudget: buffer.length <= budget,
    });
  }

  variants.sort((a, b) => b.width - a.width);
  const largest = variants[0];

  console.log(
    `  ${entry.id}: ${method === "esrgan" ? "ESRGAN" : "Lanczos"} crop ${crop.w}x${crop.h} ` +
      `-> base ${baseMeta.width}x${baseMeta.height} -> ` +
      variants
        .map(
          (v) =>
            `${v.width}w (${(v.bytes / 1024).toFixed(0)}KB q${v.quality}${
              v.kernel === "mitchell" ? " mitchell" : ""
            }${v.withinBudget ? "" : " OVER"})`
        )
        .join(", ") +
      (limited ? ` [capped from ${entry.widths[0]}w: max ${MAX_SCALE}x native]` : "")
  );

  return {
    id: entry.id,
    method,
    src: largest.file,
    srcSet: variants.map((v) => `${v.file} ${v.width}w`).join(", "),
    width: largest.width,
    height: largest.height,
    nativeWidth,
    nativeHeight: Math.round(nativeWidth / ratio),
    limited,
    variants,
  };
}

async function buildPreview(generated) {
  const THUMB_W = 300;
  const GAP = 20;
  const PAD = 24;
  const LABEL_H = 40;
  const HEADER_H = 64;
  const COLS = 3;

  const items = [];
  for (const entry of generated) {
    const largest = entry.variants[0];
    const buffer = await sharp(path.join(ROOT, "public", largest.file))
      .resize({ width: THUMB_W, height: 380, fit: "inside", kernel: "lanczos3" })
      .png()
      .toBuffer();
    const meta = await sharp(buffer).metadata();
    items.push({
      id: entry.id,
      width: largest.width,
      height: largest.height,
      method: entry.method,
      buffer,
      w: meta.width,
      h: meta.height,
    });
  }

  const rows = [];
  for (let i = 0; i < items.length; i += COLS) rows.push(items.slice(i, i + COLS));
  const rowHeights = rows.map((row) => Math.max(...row.map((item) => item.h)) + LABEL_H);
  const canvasW = PAD * 2 + COLS * THUMB_W + (COLS - 1) * GAP;
  const canvasH = HEADER_H + PAD + rowHeights.reduce((sum, h) => sum + h + GAP, 0);

  const composites = [];
  const labels = [];
  let top = HEADER_H + PAD;

  rows.forEach((row, rowIndex) => {
    row.forEach((item, colIndex) => {
      const left = PAD + colIndex * (THUMB_W + GAP);
      composites.push({ input: item.buffer, left, top });
      labels.push(
        `<text x="${left}" y="${top + item.h + 18}">${item.id}</text>` +
          `<text class="sub" x="${left}" y="${top + item.h + 33}">` +
          `${item.width}×${item.height} · ${item.method === "esrgan" ? "Real-ESRGAN" : "Lanczos"}</text>`
      );
    });
    top += rowHeights[rowIndex] + GAP;
  });

  const svg = Buffer.from(
    `<svg width="${canvasW}" height="${canvasH}" xmlns="http://www.w3.org/2000/svg">` +
      `<style>text{font-family:Arial,Helvetica,sans-serif;font-size:13px;fill:#111827}` +
      `.head{font-size:19px;font-weight:bold}.sub{font-size:11px;fill:#4B5563}</style>` +
      `<text class="head" x="${PAD}" y="28">InteractUp image cuts — AI-generated illustrations</text>` +
      `<text class="sub" x="${PAD}" y="48">Generated ${new Date().toISOString().slice(0, 10)} · largest exported width per slot</text>` +
      labels.join("") +
      `</svg>`
  );

  await sharp({
    create: { width: canvasW, height: canvasH, channels: 3, background: "#FAF8F5" },
  })
    .composite([...composites, { input: svg, left: 0, top: 0 }])
    .png()
    .toFile(PREVIEW_PATH);

  console.log(`  preview: docs/image-preview.png (${canvasW}x${canvasH})`);
}

let exeBroken = false;

async function main() {
  console.log("InteractUp image pipeline");
  console.log("sources:");
  for (const source of [...new Set(manifest.map((entry) => entry.source))]) {
    const meta = await sharp(path.join(ROOT, source)).metadata();
    const bytes = (await fs.stat(path.join(ROOT, source))).size;
    console.log(
      `  ${path.basename(source)}: ${meta.width}x${meta.height} ${meta.format} ${(
        bytes / 1024
      ).toFixed(0)}KB`
    );
  }

  let exe = await ensureEsrgan();
  console.log(`upscale: ${exe ? "Real-ESRGAN x4 -> Lanczos 2x base" : "Lanczos only"}`);

  console.log("building:");
  const generated = [];
  for (const entry of manifest) {
    generated.push(await buildEntry(entry, exeBroken ? null : exe));
  }

  // Keep entries that were built in a --only run instead of dropping them.
  let previous = {};
  if (ONLY) {
    try {
      previous = JSON.parse(await fs.readFile(GENERATED_PATH, "utf8"));
    } catch {
      previous = {};
    }
  }

  const next = { ...previous };
  for (const entry of generated) {
    next[entry.id] = {
      src: entry.src,
      srcSet: entry.srcSet,
      width: entry.width,
      height: entry.height,
      nativeWidth: entry.nativeWidth,
      nativeHeight: entry.nativeHeight,
      method: entry.method,
      limited: entry.limited,
      variants: entry.variants.map((variant) => ({
        file: variant.file,
        width: variant.width,
        height: variant.height,
        bytes: variant.bytes,
      })),
    };
  }

  await fs.writeFile(GENERATED_PATH, `${JSON.stringify(next, null, 2)}\n`);
  await fs.writeFile(
    GENERATED_TS_PATH,
    "// Generated by scripts/build-images.mjs — do not edit.\n" +
      "// Run `npm run images` after changing src/data/images.manifest.json.\n" +
      `export const GENERATED_IMAGES = ${JSON.stringify(next, null, 2)} as const;\n`
  );
  await buildPreview(generated);

  const limited = generated.filter((entry) => entry.limited);
  const overBudget = generated.flatMap((entry) =>
    entry.variants
      .filter((variant) => !variant.withinBudget)
      .map((variant) => `${entry.id}@${variant.width}w`)
  );

  console.log("done.");
  if (limited.length > 0) {
    console.log(`capped at ${MAX_SCALE}x native: ${limited.map((e) => `${e.id} (${e.width}w)`).join(", ")}`);
  }
  console.log(overBudget.length ? `OVER BUDGET: ${overBudget.join(", ")}` : "all variants within budget");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
