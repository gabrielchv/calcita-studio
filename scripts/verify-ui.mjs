/**
 * Interaction + accessibility checks against a running build.
 *   node scripts/verify-ui.mjs [baseUrl]
 * Exits non-zero when an assertion fails.
 */
import pw from "/home/gazerah/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/index.js";
import path from "node:path";
import { mkdir } from "node:fs/promises";

const { chromium } = pw;
const BASE = process.argv[2] || "http://127.0.0.1:4321";
const OUT = path.resolve(import.meta.dirname, "..", ".research", "shots");
await mkdir(OUT, { recursive: true });

let failures = 0;
const check = (name, ok, detail = "") => {
  if (!ok) failures += 1;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
};

const browser = await chromium.launch({ args: ["--no-sandbox"] });

// ---------------------------------------------------------------- desktop
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });

  // One h1 per document, and it carries the page's main idea.
  check("home has exactly one h1", (await page.locator("h1").count()) === 1);
  check(
    "home h1 is descriptive",
    (await page.locator("h1").innerText()).toLowerCase().includes("narrativas"),
  );

  // Every content image has alt text (decorative ones are explicitly empty).
  const missingAlt = await page.$$eval("img", (imgs) =>
    imgs.filter((i) => i.getAttribute("alt") === null).map((i) => i.currentSrc),
  );
  check("all images declare alt", missingAlt.length === 0, missingAlt.join(", "));

  // Images actually loaded.
  const broken = await page.$$eval("img", (imgs) =>
    imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc),
  );
  check("no broken images on home", broken.length === 0, broken.slice(0, 3).join(", "));

  // Modern formats are actually being served.
  const formats = await page.$$eval("picture source", (s) => [...new Set(s.map((x) => x.type))]);
  check("serves avif + webp sources", formats.includes("image/avif") && formats.includes("image/webp"), formats.join("/"));

  // Keyboard: skip link is the first tab stop.
  await page.keyboard.press("Tab");
  const firstFocus = await page.evaluate(() => document.activeElement?.className || "");
  check("first tab stop is skip link", firstFocus.includes("skip-link"), firstFocus);

  // Reveal observer works after scrolling.
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 500) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    await page.waitForTimeout(70);
  }
  const hidden = await page.$$eval("[data-reveal]", (els) =>
    els.filter((el) => !el.classList.contains("is-in")).length,
  );
  check("all reveal blocks become visible", hidden === 0, `${hidden} still hidden`);

  // Header hides on scroll down, returns on scroll up.
  await page.evaluate(() => window.scrollTo({ top: 2000, behavior: "instant" }));
  await page.waitForTimeout(250);
  await page.evaluate(() => window.scrollTo({ top: 2200, behavior: "instant" }));
  await page.waitForTimeout(400);
  const hiddenHeader = await page.getAttribute(".site-header", "data-hidden");
  await page.evaluate(() => window.scrollTo({ top: 1200, behavior: "instant" }));
  await page.waitForTimeout(400);
  const shownHeader = await page.getAttribute(".site-header", "data-hidden");
  check("header hides on scroll down / returns on up", hiddenHeader === "true" && shownHeader === "false");

  // No console noise.
  check("no console errors on home", errors.length === 0, errors[0]);

  await ctx.close();
}

// ------------------------------------------------------- portfolio filtering
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/servicos`, { waitUntil: "networkidle" });

  const total = await page.locator(".case-card").count();
  check("portfolio lists every case", total === 7, String(total));

  await page.getByRole("button", { name: "Ilustração", exact: true }).click();
  await page.waitForTimeout(250);
  const visible = await page.locator(".case-card:visible").count();
  const countLabel = await page.locator(".filters__count").innerText();
  check("filter narrows the grid", visible === 3, `${visible} visible`);
  check("filter announces result count", countLabel.includes("3"), countLabel);
  await page.screenshot({ path: path.join(OUT, "filter-ilustracao.png"), fullPage: false });

  await page.getByRole("button", { name: "Todos", exact: true }).click();
  await page.waitForTimeout(250);
  check("filter resets", (await page.locator(".case-card:visible").count()) === total);

  await ctx.close();
}

// ---------------------------------------------------------------- lightbox
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/servicos/she-wolf`, { waitUntil: "networkidle" });

  const triggers = page.locator(".case-gallery__item");
  const count = await triggers.count();
  check("case gallery renders", count >= 3, String(count));

  await triggers.first().click();
  await page.waitForTimeout(400);
  const dialogOpen = await page.evaluate(() => document.querySelector("dialog.lightbox")?.open);
  check("lightbox opens as modal dialog", dialogOpen === true);
  const firstCaption = await page.locator(".lightbox__caption").innerText();
  check("lightbox shows a caption", firstCaption.length > 20);

  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(250);
  const secondCaption = await page.locator(".lightbox__caption").innerText();
  check("arrow keys move through the gallery", secondCaption !== firstCaption);

  await page.waitForFunction(
    () => {
      const img = document.querySelector(".lightbox__stage img");
      return img && img.complete && img.naturalWidth > 0;
    },
    { timeout: 10000 },
  );
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(OUT, "lightbox.png") });

  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  check("escape closes the lightbox", (await page.evaluate(() => document.querySelector("dialog.lightbox")?.open)) === false);
  const focusBack = await page.evaluate(() => document.activeElement?.className || "");
  check("focus returns to the trigger", focusBack.includes("case-gallery__item"), focusBack);

  await ctx.close();
}

// -------------------------------------------------------------- mobile menu
{
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });

  const toggle = page.locator(".menu-toggle");
  check("hamburger replaces desktop nav", await toggle.isVisible());
  check("toggle is labelled", (await toggle.getAttribute("aria-label")) === "Abrir menu");

  await toggle.click();
  await page.waitForTimeout(450);
  check("drawer opens", (await page.locator("#menu-mobile").getAttribute("data-open")) === "true");
  check(
    "toggle reports expanded state",
    (await toggle.getAttribute("aria-expanded")) === "true",
  );
  const bodyLocked = await page.evaluate(() => getComputedStyle(document.body).overflow);
  check("page scroll is locked while the drawer is open", bodyLocked === "hidden", bodyLocked);
  await page.screenshot({ path: path.join(OUT, "menu-mobile.png") });

  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  check("escape closes the drawer", (await page.locator("#menu-mobile").getAttribute("data-open")) === "false");
  check(
    "toggle label flips back",
    (await page.locator(".menu-toggle").getAttribute("aria-label")) === "Abrir menu",
  );

  await ctx.close();
}

// ------------------------------------------------------------- contact form
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.addInitScript(() => {
    window.__opened = null;
    window.open = (url) => {
      window.__opened = url;
      return null;
    };
  });
  await page.goto(`${BASE}/contato`, { waitUntil: "networkidle" });

  check("contact page has one h1", (await page.locator("h1").count()) === 1);
  check(
    "contact form is reachable by label",
    await page.getByLabel("Seu nome *").isVisible(),
  );

  await page.getByLabel("Seu nome *").fill("Maria Teste");
  await page.getByLabel("Marca ou empresa").fill("Ateliê Teste");
  await page.getByLabel("O que você precisa").selectOption({ label: "Comunicação & branding" });
  await page.getByLabel("Conte um pouco do projeto").fill("Preciso de identidade visual para uma marca de cerâmica.");

  await page.getByRole("button", { name: "Enviar pelo WhatsApp" }).click();
  await page.waitForTimeout(200);
  const opened = await page.evaluate(() => window.__opened);
  check("form builds a wa.me link", typeof opened === "string" && opened.startsWith("https://wa.me/"));
  check(
    "brief carries the answers",
    decodeURIComponent(opened || "").includes("Maria Teste") &&
      decodeURIComponent(opened).includes("Comunicação & branding"),
  );
  await page.screenshot({ path: path.join(OUT, "contato.png"), fullPage: false });

  await ctx.close();
}

// ------------------------------------------------------------- no-x-overflow
{
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 } });
  const page = await ctx.newPage();
  for (const route of ["/", "/servicos", "/servicos/feira-garimpa", "/sobre-nos", "/processo-criativo", "/contato"]) {
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    check(`no horizontal overflow ${route}`, overflow <= 1, `${overflow}px`);
  }
  await ctx.close();
}

await browser.close();
console.log(`\n${failures === 0 ? "all checks passed" : `${failures} check(s) failed`}`);
process.exit(failures === 0 ? 0 : 1);
