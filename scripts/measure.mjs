/**
 * Transfer-weight report per page: HTML, CSS, JS, images, fonts.
 *   node scripts/measure.mjs <baseUrl> [label]
 */
import { chromium } from "./pw.mjs";


const BASE = process.argv[2];
const LABEL = process.argv[3] || BASE;

const browser = await chromium.launch({ args: ["--no-sandbox"] });

async function measure(url, viewport) {
  const ctx = await browser.newContext({ viewport, isMobile: viewport.width < 600 });
  const page = await ctx.newPage();
  const seen = new Map();
  // URL -> resourceType, so preloads (initiatorType "link") are classified right.
  const kind = new Map();

  page.on("response", async (res) => {
    const req = res.request();
    const type = req.resourceType();
    const headers = await res.allHeaders().catch(() => ({}));
    let size = 0;
    try {
      const buf = await res.body();
      size = buf.length;
    } catch {}
    const key = res.url();
    kind.set(key, type);
    const prev = seen.get(key);
    const entry = { size, type, status: res.status(), encoding: headers["content-encoding"] || "identity" };
    if (!prev || prev.size < size) seen.set(key, entry);
  });

  const started = Date.now();
  await page.goto(url, { waitUntil: "networkidle", timeout: 90000 });
  const ttlb = Date.now() - started;

  // Scroll through so lazy images are included in the measurement.
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += viewport.height * 0.9) {
    await page.evaluate((t) => window.scrollTo({ top: t, behavior: "instant" }), y);
    await page.waitForTimeout(120);
  }
  await page.waitForTimeout(600);

  // Wire bytes: what the browser actually downloaded (post-compression).
  const entries = await page.evaluate(() =>
    performance.getEntriesByType("resource").map((e) => ({
      url: e.name,
      initiator: e.initiatorType,
      bytes: e.transferSize || 0,
    })),
  );
  const wire = {};
  for (const e of entries) {
    const t = kind.get(e.url) || e.initiator;
    wire[t] = (wire[t] || 0) + e.bytes;
  }
  const navBytes = await page.evaluate(
    () => performance.getEntriesByType("navigation")[0]?.transferSize || 0,
  );
  wire.document = (wire.document || 0) + navBytes;

  const buckets = {};
  let total = 0;
  let failures = 0;
  for (const { size, type, status } of seen.values()) {
    if (status >= 400) failures += 1;
    const bucket =
      type === "document"
        ? "html"
        : type === "stylesheet"
          ? "css"
          : type === "script"
            ? "js"
            : type === "image"
              ? "img"
              : type === "font"
                ? "font"
                : "other";
    buckets[bucket] = (buckets[bucket] || 0) + size;
    total += size;
  }

  const metrics = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    const lcp = performance.getEntriesByType("largest-contentful-paint").at(-1);
    const fcp = performance.getEntriesByName("first-contentful-paint")[0];
    return {
      domNodes: document.querySelectorAll("*").length,
      lcp: lcp ? Math.round(lcp.startTime) : null,
      fcp: fcp ? Math.round(fcp.startTime) : null,
      dcl: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
    };
  });

  await ctx.close();

  const kb = (n) => `${Math.round((n || 0) / 1024)}KB`;
  const wireTotal = Object.values(wire).reduce((a, b) => a + b, 0);
  return {
    wire: kb(wireTotal),
    wireJs: kb(wire.script),
    wireCss: kb(wire.stylesheet),
    wireImg: kb(wire.image),
    wireFont: kb(wire.font || wire.other),
    label: url.replace(/^https?:\/\//, "").replace(/\/$/, ""),
    vp: `${viewport.width}px`,
    requests: seen.size,
    total: kb(total),
    html: kb(buckets.html),
    css: kb(buckets.css),
    js: kb(buckets.js),
    img: kb(buckets.img),
    font: kb(buckets.font),
    failures,
    ...metrics,
    wallMs: ttlb,
  };
}

const routes = ["/", "/servicos", "/servicos/she-wolf", "/sobre-nos", "/processo-criativo"];
const rows = [];
for (const vp of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]) {
  for (const route of routes) {
    try {
      rows.push(await measure(BASE.replace(/\/$/, "") + route, vp));
    } catch (err) {
      rows.push({ label: route, vp: `${vp.width}px`, error: err.message.split("\n")[0] });
    }
  }
}

console.log(`\n${LABEL} — simulated load, cold cache\n`);
for (const r of rows) {
  if (r.error) {
    console.log(`${r.vp.padEnd(6)} ${r.label.padEnd(28)} ERROR ${r.error}`);
    continue;
  }
  console.log(
    `${r.vp.padEnd(6)} ${r.label.padEnd(34)} wire ${r.wire.padStart(7)}  ` +
      `(js ${r.wireJs} / css ${r.wireCss} / img ${r.wireImg} / font ${r.wireFont})  ` +
      `raw ${r.total.padStart(7)}  req ${String(r.requests).padStart(3)}  ` +
      `fcp ${String(r.fcp).padStart(5)}ms  ` +
      `${r.failures ? `HTTP${r.failures}` : ""}`,
  );
}

await browser.close();
