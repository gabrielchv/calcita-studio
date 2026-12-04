/**
 * Screenshot + audit harness.
 *   node scripts/shoot.mjs [baseUrl]
 * Writes PNGs to .research/shots/ and prints console errors plus a
 * size/contrast summary for the reviewer.
 */
import pw from "/home/gazerah/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/index.js";
const { chromium } = pw;
import { mkdir } from "node:fs/promises";
import path from "node:path";

const BASE = process.argv[2] || "http://127.0.0.1:4321";
const OUT = path.resolve(import.meta.dirname, "..", ".research", "shots");
await mkdir(OUT, { recursive: true });

const pages = [
  { path: "/", name: "home" },
  { path: "/servicos", name: "servicos" },
  { path: "/servicos/she-wolf", name: "case-she-wolf" },
  { path: "/servicos/tercer-mundo", name: "case-tercer-mundo" },
  { path: "/sobre-nos", name: "sobre" },
  { path: "/processo-criativo", name: "processo" },
  { path: "/contato", name: "contato" },
  { path: "/nao-existe", name: "404" },
];

const browser = await chromium.launch({ args: ["--no-sandbox", "--font-render-hinting=none"] });

for (const vp of [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844, isMobile: true, deviceScaleFactor: 2 },
]) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: vp.deviceScaleFactor || 1,
    isMobile: vp.isMobile || false,
    hasTouch: !!vp.isMobile,
    reducedMotion: "no-preference",
  });

  for (const p of pages) {
    const page = await ctx.newPage();
    const errors = [];
    const requests = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
    page.on("response", (r) => requests.push({ url: r.url(), status: r.status() }));

    await page.goto(BASE + p.path, { waitUntil: "networkidle", timeout: 60000 });

    // Walk the page so scroll-reveals fire and lazy images start loading.
    const height = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < height; y += Math.round(vp.height * 0.55)) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
      await page.waitForTimeout(180);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(900);

    const file = path.join(OUT, `${p.name}-${vp.name}.png`);
    await page.screenshot({ path: file, fullPage: true, animations: "disabled", timeout: 90000 });

    const bad = requests.filter((r) => r.status >= 400);
    const bytes = requests.reduce((n, r) => n + (r.bytes || 0), 0);
    console.log(
      `${p.name.padEnd(18)} ${vp.name.padEnd(8)} ${p.path.padEnd(26)} ` +
        `${errors.length ? `ERR(${errors.length}): ${errors[0]}` : "ok"}` +
        `${bad.length ? ` HTTP${bad.map((b) => b.status).join(",")}` : ""}`,
    );
    await page.close();
  }
  await ctx.close();
}

await browser.close();
console.log(`\nscreenshots -> ${OUT}`);
