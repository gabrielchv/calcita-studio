#!/usr/bin/env node
/**
 * Adds a `color` field (average, alpha flattened onto cream) to every entry of
 * content/media.json. Used as the matte behind artwork shown with `contain`,
 * so letterboxing reads as a deliberate passe-partout instead of a gap.
 *
 *   node scripts/derive-colors.mjs
 */
import path from "node:path";
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { assets } from "./assets.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const MANIFEST = path.join(ROOT, "content", "media.json");
const SRC = path.join(ROOT, ".research", "originals");
const CREAM = { r: 255, g: 244, b: 228 };

const hex = ({ r, g, b }) =>
  `#${[r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

const manifest = JSON.parse(await readFile(MANIFEST, "utf8"));

for (const asset of assets) {
  const entry = manifest[asset.id];
  if (!entry) continue;
  // Average colour: resize to 1x1 and read the pixel. `stats().dominant` is a
  // histogram heuristic and returns near-black for transparent artwork.
  // `flatten` removes alpha against cream, matching how marks sit on the page.
  const { data } = await sharp(path.join(SRC, asset.src))
    .flatten({ background: CREAM })
    .resize(1, 1, { fit: "fill" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  entry.color = hex({ r: data[0], g: data[1], b: data[2] });
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`colours derived for ${Object.keys(manifest).length} assets`);
