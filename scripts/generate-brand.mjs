#!/usr/bin/env node
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, ".research", "originals");
const CREAM = { r: 255, g: 244, b: 228, alpha: 1 };

async function icon(size, out) {
  const logo = await sharp(path.join(SRC, "Logo-Principal-original.png"))
    .resize({ width: Math.round(size * 0.86) })
    .toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: CREAM } })
    .composite([{ input: logo, gravity: "center" }])
    .png({ compressionLevel: 9, palette: true })
    .toFile(path.join(ROOT, out));
  console.log("wrote", out);
}

async function og() {
  const paper = await sharp(path.join(SRC, "Cases-site-final-31.jpg"))
    .resize({ width: 1200, height: 630, fit: "cover" })
    .toBuffer();

  const logo = await sharp(path.join(SRC, "Logo-Principal-original.png"))
    .resize({ width: 720 })
    .toBuffer();

  const star = await sharp(path.join(SRC, "elementos-58.png"))
    .resize({ width: 120 })
    .toBuffer();

  await sharp(paper)
    .composite([
      {
        input: Buffer.from(
          `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
             <rect width="1200" height="630" fill="#FFF4E4" fill-opacity="0.82"/>
           </svg>`,
        ),
        top: 0,
        left: 0,
      },
      { input: logo, gravity: "center" },
      { input: star, top: 78, left: 96 },
      { input: star, top: 470, left: 1020 },
    ])
    .jpeg({ quality: 88, chromaSubsampling: "4:4:4" })
    .toFile(path.join(ROOT, "public", "og.jpg"));

  console.log("wrote public/og.jpg");
}

await icon(512, "app/icon.png");
await icon(180, "app/apple-icon.png");
await og();
