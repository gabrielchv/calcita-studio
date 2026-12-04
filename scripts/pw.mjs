/**
 * Resolves Playwright for the local scripts without pinning a machine path.
 *
 * Order: a local `playwright` install, then `PLAYWRIGHT_MODULE`, then the
 * npx cache that `npx playwright` creates. The scripts only need a browser,
 * so a shared install is fine.
 */
import { existsSync } from "node:fs";
import { glob } from "node:fs/promises";

const candidates = [];

if (process.env.PLAYWRIGHT_MODULE) candidates.push(process.env.PLAYWRIGHT_MODULE);

const npxCache = `${process.env.HOME}/.npm/_npx`;
if (existsSync(npxCache)) {
  for await (const match of glob(`${npxCache}/*/node_modules/playwright/index.js`)) {
    candidates.push(match);
  }
}

let mod;
for (const candidate of ["playwright", ...candidates]) {
  try {
    mod = await import(candidate);
    break;
  } catch {}
}

if (!mod) {
  throw new Error(
    "Playwright not found. Run `npm i -D playwright && npx playwright install chromium`, " +
      "or point PLAYWRIGHT_MODULE at an existing playwright/index.js.",
  );
}

// CJS interop: the npx build exposes the API on the default export.
export const chromium = mod.chromium ?? mod.default?.chromium;
