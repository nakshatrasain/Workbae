/**
 * Renders the static 3D posters (shown before / instead of the live canvas) and the OG image.
 * Usage: `npm run dev` in one terminal, then `node scripts/render-posters.mjs`.
 */
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
// uses the project's playwright if installed, else a global one (NODE_PATH)
const { chromium } = require("playwright");
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const OUT = new URL("../public/poster/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const shots = [
  { name: "hero-desktop", w: 1440, h: 900, q: "explode=0&shift=0.2&framing=hero" },
  { name: "hero-mobile", w: 390, h: 472, q: "explode=0&shift=0&framing=hero" },
  { name: "floor-0", w: 720, h: 640, q: "explode=1&focus=0&framing=focus" },
  { name: "floor-1", w: 720, h: 640, q: "explode=1&focus=1&framing=focus" },
  { name: "floor-2", w: 720, h: 640, q: "explode=1&focus=2&framing=focus" },
];

const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
for (const s of shots) {
  const page = await browser.newPage({ viewport: { width: s.w, height: s.h }, deviceScaleFactor: 2 });
  await page.goto(`${BASE}/dev/poster?${s.q}`, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "html,body{background:transparent!important}" });
  await page.waitForSelector("body[data-ready='1']", { state: "attached", timeout: 120000 });
  const png = await page.screenshot({ omitBackground: true, timeout: 180000 });
  await sharp(png).webp({ quality: 78, alphaQuality: 80, effort: 6 }).toFile(`${OUT}${s.name}.webp`);
  console.log("✓", s.name);
  await page.close();
}
// Open Graph card (WhatsApp / Instagram / email link previews)
{
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(`${BASE}/dev/og`, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "nextjs-portal{display:none!important}" });
  await page.waitForTimeout(800);
  const png = await page.screenshot({ clip: { x: 0, y: 0, width: 1200, height: 630 } });
  await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toFile(new URL("../public/og.jpg", import.meta.url).pathname);
  console.log("✓ og.jpg");
  await page.close();
}
// Apple touch icon from the SVG favicon
await sharp(new URL("../public/icon.svg", import.meta.url).pathname, { density: 400 })
  .resize(180, 180)
  .png()
  .toFile(new URL("../public/apple-icon.png", import.meta.url).pathname);
console.log("✓ apple-icon.png");
await browser.close();
