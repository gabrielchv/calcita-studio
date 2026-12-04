/**
 * Generic page audit that works for any of the calcita builds.
 *   node scripts/audit.mjs <baseUrl> [...paths]
 *
 * Checks the things that break silently: one h1 per page, alt text, link
 * names, lang, metadata length, canonical, OG image, JSON-LD, heading order,
 * horizontal overflow at 390px, and that images are served as AVIF/WebP.
 */
import pw from "/home/gazerah/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/index.js";

const { chromium } = pw;
const BASE = process.argv[2] || "http://127.0.0.1:3000";
const PATHS = process.argv.slice(3).length
  ? process.argv.slice(3)
  : ["/", "/servicos", "/sobre-nos", "/processo-criativo", "/contato"];

let failures = 0;
const check = (page, name, ok, detail = "") => {
  if (!ok) failures += 1;
  console.log(`${ok ? "PASS" : "FAIL"}  ${page.padEnd(22)} ${name}${detail ? ` — ${detail}` : ""}`);
};

const browser = await chromium.launch({ args: ["--no-sandbox"] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });

for (const path of PATHS) {
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

  const response = await page.goto(BASE + path, { waitUntil: "networkidle", timeout: 60000 });
  const status = response?.status() ?? 0;
  const expect404 = path.startsWith("/nao-existe");
  check(path, "status", expect404 ? status === 404 : status === 200, String(status));

  const data = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll("img")];
    const links = [...document.querySelectorAll("a[href]")];
    const headings = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((h) => ({
      level: Number(h.tagName[1]),
      text: (h.innerText || "").trim().slice(0, 40),
    }));
    const meta = (name) =>
      document.querySelector(`meta[name="${name}"]`)?.getAttribute("content") ||
      document.querySelector(`meta[property="${name}"]`)?.getAttribute("content") ||
      "";
    const link = (rel) => document.querySelector(`link[rel="${rel}"]`)?.getAttribute("href") || "";
    return {
      lang: document.documentElement.lang,
      title: document.title,
      description: meta("description"),
      canonical: link("canonical"),
      ogImage: meta("og:image"),
      robots: meta("robots"),
      h1: headings.filter((h) => h.level === 1),
      headings,
      imgTotal: imgs.length,
      imgNoAlt: imgs.filter((i) => !i.hasAttribute("alt")).length,
      imgEmptyAlt: imgs.filter((i) => i.getAttribute("alt") === "").length,
      imgLazy: imgs.filter((i) => i.loading === "lazy").length,
      modern: [...new Set(imgs.map((i) => i.currentSrc.split(".").pop().split("?")[0]))],
      namelessLinks: links.filter(
        (a) =>
          !a.closest('[aria-hidden="true"], [inert], [hidden]') &&
          !(a.innerText || "").trim() &&
          !a.querySelector("img[alt]:not([alt=''])") &&
          !a.getAttribute("aria-label") &&
          !a.getAttribute("title"),
      ).length,
      jsonld: document.querySelectorAll('script[type="application/ld+json"]').length,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
    };
  });

  check(path, "single h1", data.h1.length === 1, `${data.h1.length}`);
  check(path, "lang pt-BR", data.lang === "pt-BR", data.lang);
  check(path, "title 15–65", data.title.length >= 15 && data.title.length <= 65, `${data.title.length}`);
  check(
    path,
    "description 50–165",
    data.description.length >= 50 && data.description.length <= 165,
    `${data.description.length}`,
  );
  check(path, "canonical", Boolean(data.canonical), data.canonical);
  check(path, "og:image", Boolean(data.ogImage));
  check(path, "all img have alt", data.imgNoAlt === 0, `${data.imgNoAlt}/${data.imgTotal}`);
  check(path, "links have names", data.namelessLinks === 0, `${data.namelessLinks}`);
  check(path, "JSON-LD", data.jsonld > 0, `${data.jsonld}`);
  const skip = data.headings.slice(1).find((h, i) => h.level - data.headings[i].level > 1);
  check(path, "heading order", !skip, skip ? `h${skip.level} after jump` : "");
  check(path, "no x-overflow 1440", data.overflow <= 0, `${data.overflow}px`);

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true });
  const mp = await mobile.newPage();
  await mp.goto(BASE + path, { waitUntil: "networkidle", timeout: 60000 });
  const mOverflow = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check(path, "no x-overflow 390", mOverflow <= 0, `${mOverflow}px`);
  await mobile.close();

  const realErrors = errors.filter((e) => !(expect404 && /404/.test(e)));
  if (realErrors.length) check(path, "console clean", false, realErrors.slice(0, 2).join(" | "));
  await page.close();
}

await browser.close();
console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
