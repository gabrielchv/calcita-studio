#!/usr/bin/env node
/**
 * Builds every responsive derivative both apps serve.
 *
 *   assets/originals/<file>  ->  apps/v1/public/media/<id>/<id>-<width>.{avif,webp}
 *                                apps/v2/public/media/<id>/<id>-<width>.{avif,webp}
 *                                apps/<app>/content/media.json  (dimensions, widths, blur)
 *
 * The second app is mirrored with hard links, so the 60-odd MB of derivatives
 * exist once on disk and once in git history (media/ is generated, not committed).
 *
 * Quality is per-tier so illustration keeps flat-colour edges (4:4:4 chroma,
 * higher quality) while photography stays lean. Nothing is upscaled.
 */
import { mkdir, readFile, writeFile, rm, stat, link, copyFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { assets, qualityAt, widthsFor } from "./assets.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "assets", "originals");
const APPS = ["v1", "v2"].map((name) => path.join(ROOT, "apps", name));
const OUT = path.join(APPS[0], "public", "media");
const CONCURRENCY = Number(process.env.CONCURRENCY || 4);

const kb = (n) => `${(n / 1024).toFixed(0)}K`;

async function mirror(fromDir) {
  for (const app of APPS.slice(1)) {
    const toDir = path.join(app, "public", "media");
    await rm(toDir, { recursive: true, force: true });
    await crawl(fromDir, toDir);
  }
}

async function crawl(fromDir, toDir) {
  const { readdir } = await import("node:fs/promises");
  await mkdir(toDir, { recursive: true });
  for (const entry of await readdir(fromDir, { withFileTypes: true })) {
    const from = path.join(fromDir, entry.name);
    const to = path.join(toDir, entry.name);
    if (entry.isDirectory()) {
      await crawl(from, to);
    } else {
      try {
        await link(from, to);
      } catch {
        await copyFile(from, to);
      }
    }
  }
}

async function buildOne(asset) {
  const input = path.join(SRC, asset.src);
  if (!existsSync(input)) throw new Error(`missing source: ${input}`);

  const dir = path.join(OUT, asset.id);
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });

  const meta = await sharp(input).metadata();
  const target = widthsFor(asset.tier)
    .filter((w) => w < meta.width)
    .concat(meta.width);
  const widths = [...new Set(target)].sort((a, b) => a - b);
  const maxWidth = widths.at(-1);
  const crisp = asset.tier === "art" || asset.tier === "logo";

  await Promise.all(
    widths.flatMap((w) => {
      const q = qualityAt(asset.tier, w, maxWidth);
      const base = sharp(input).resize({
        width: w,
        withoutEnlargement: true,
        kernel: "lanczos3",
      });
      const avif = base
        .clone()
        .avif({
          quality: q.avif,
          effort: 6,
          chromaSubsampling: crisp ? "4:4:4" : "4:2:0",
        })
        .toFile(path.join(dir, `${asset.id}-${w}.avif`));
      const webp = base
        .clone()
        .webp({ quality: q.webp, effort: 6, smartSubsample: true })
        .toFile(path.join(dir, `${asset.id}-${w}.webp`));
      return [avif, webp];
    }),
  );

  // Inline LQIP: 20px wide, heavily quantised.
  const blurBuf = await sharp(input)
    .resize({ width: 20 })
    .webp({ quality: 35, alphaQuality: 40 })
    .toBuffer();
  const blur = `data:image/webp;base64,${blurBuf.toString("base64")}`;

  // Average colour (alpha flattened on cream) used as the box matte behind the blur.
  const { data: px } = await sharp(input)
    .flatten({ background: { r: 255, g: 244, b: 228 } })
    .resize(1, 1, { fit: "fill" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const color = `#${[px[0], px[1], px[2]]
    .map((v) => v.toString(16).padStart(2, "0"))
    .join("")}`;

  const { size: originalBytes } = await stat(input);
  const { size: largestAvif } = await stat(path.join(dir, `${asset.id}-${widths.at(-1)}.avif`));

  return {
    id: asset.id,
    tier: asset.tier,
    width: meta.width,
    height: meta.height,
    ratio: +(meta.width / meta.height).toFixed(4),
    widths,
    blur,
    color,
    original: originalBytes,
    served: largestAvif,
  };
}

async function readManifest() {
  let merged = {};
  for (const app of APPS) {
    try {
      const file = path.join(app, "content", "media.json");
      merged = { ...merged, ...JSON.parse(await readFile(file, "utf8")) };
    } catch {}
  }
  return merged;
}

async function writeManifest(manifest) {
  const json = JSON.stringify(manifest, null, 2) + "\n";
  for (const app of APPS) {
    const file = path.join(app, "content", "media.json");
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, json);
  }
}

async function main() {
  const only = process.argv.slice(2);
  const queue = only.length
    ? assets.filter((a) => only.includes(a.tier) || only.includes(a.id))
    : assets;

  await mkdir(OUT, { recursive: true });

  const results = [];
  let cursor = 0;
  let savedTotal = 0;
  let originalTotal = 0;

  async function worker(name) {
    while (cursor < queue.length) {
      const asset = queue[cursor++];
      try {
        const r = await buildOne(asset);
        savedTotal += r.original - r.served;
        originalTotal += r.original;
        results.push(r);
        console.log(
          `[${name}] ${asset.id.padEnd(16)} ${r.width}x${r.height}  ${kb(r.original).padStart(6)} -> ${kb(
            r.served,
          ).padStart(5)} avif (${(((r.original - r.served) / r.original) * 100).toFixed(0)}% smaller)`,
        );
      } catch (err) {
        console.error(`[${name}] FAILED ${asset.id}:`, err.message);
        process.exitCode = 1;
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, (_, i) => worker(`w${i + 1}`)));

  results.sort((a, b) => a.id.localeCompare(b.id));

  // Partial runs (e.g. `optimize-images.mjs art`) merge into the existing
  // manifest instead of dropping the assets they did not touch.
  const previous = await readManifest();
  const merged = { ...previous, ...Object.fromEntries(results.map((r) => [r.id, r])) };
  const manifest = Object.fromEntries(
    Object.keys(merged)
      .sort((a, b) => a.localeCompare(b))
      .map((k) => [k, merged[k]]),
  );
  await writeManifest(manifest);

  // Mirror every derivative into the remaining apps.
  await mirror(OUT);

  console.log(
    `\n${results.length} assets · ${(originalTotal / 1024 / 1024).toFixed(1)} MB of originals ` +
      `-> ${((originalTotal - savedTotal) / 1024 / 1024).toFixed(1)} MB at the largest AVIF ` +
      `(${((savedTotal / originalTotal) * 100).toFixed(0)}% smaller)`,
  );
}

main();
