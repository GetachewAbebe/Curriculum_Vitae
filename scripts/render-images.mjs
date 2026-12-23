// Regenerates the link preview card and touch icon from assets/source/*.html
// with Playwright's Chromium. Run after changing the portrait, name or headline:
//   npm run images
import { stat } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";

const root = fileURLToPath(new URL("..", import.meta.url));
const SHOTS = [
  { src: "assets/source/og-card.html", out: "public/og-image.png", width: 1200, height: 630 },
  { src: "assets/source/touch-icon.html", out: "public/apple-touch-icon.png", width: 180, height: 180 },
];

const browser = await chromium.launch();
try {
  for (const { src, out, width, height } of SHOTS) {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto(pathToFileURL(`${root}${src}`).href, { waitUntil: "networkidle" });
    await page.evaluate(() => globalThis.document.fonts.ready);
    await page.screenshot({ path: `${root}${out}` });
    if (!(await stat(`${root}${out}`)).size) throw new Error(`${out} is empty`);
    console.log(`Rendered ${out}`);
  }
} finally {
  await browser.close();
}
