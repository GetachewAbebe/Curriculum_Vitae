// Prints the built site to dist/Getachew_Abebe_CV.pdf with Playwright's Chromium
// and fails if it runs past MAX_PAGES (default 3).
import { readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { PDFDocument } from "pdf-lib";
import { preview } from "vite";

const FILE = "dist/Getachew_Abebe_CV.pdf";
const MAX_PAGES = Number(process.env.MAX_PAGES ?? 3);

const server = await preview({ preview: { port: 4174, strictPort: true }, logLevel: "warn" });
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.emulateMedia({ media: "print", reducedMotion: "reduce" });
  await page.goto("http://localhost:4174/", { waitUntil: "networkidle" });
  await page.evaluate(() => globalThis.document.fonts.ready);
  await page.pdf({ path: FILE, format: "A4", printBackground: true, preferCSSPageSize: true });
} finally {
  await browser.close();
  await server.close();
}

const pages = (await PDFDocument.load(await readFile(FILE))).getPageCount();
console.log(`${FILE}: ${pages} page(s), limit ${MAX_PAGES}`);
if (pages > MAX_PAGES) {
  console.error(`::error::The PDF has ${pages} pages; the limit is ${MAX_PAGES}.`);
  process.exit(1);
}
