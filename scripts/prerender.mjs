// Renders the React app to static HTML in dist/index.html, so the CV reads
// without JavaScript (search engines, applicant tracking systems, the PDF).
// Also validates the CV data and writes resume.json.
import { readdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = `${root}dist/`;
const ssr = `${root}dist-ssr/entry-server.js`;

const { render, cv, cvSchema, toJsonLd, toJsonResume } = await import(ssr);

const check = cvSchema.safeParse(cv);
if (!check.success) {
  console.error("src/data/cv.json does not match the schema:");
  for (const issue of check.error.issues) console.error(`  ${issue.path.join(".")}: ${issue.message}`);
  process.exit(1);
}

const template = await readFile(`${dist}index.html`, "utf8");
if (!template.includes("<!--app-->") || !template.includes("<!--jsonld-->")) {
  throw new Error("index.html is missing the <!--app--> or <!--jsonld--> placeholder");
}
// Preload the two Latin fonts the first screen uses, so text doesn't flash in a fallback.
const PRELOAD = [/^inter-latin-wght-normal-.*\.woff2$/, /^source-serif-4-latin-opsz-normal-.*\.woff2$/];
const assets = await readdir(`${dist}assets`);
const fonts = PRELOAD.map((re) => assets.find((f) => re.test(f)));
if (fonts.includes(undefined))
  throw new Error(`Font to preload not found in dist/assets: ${PRELOAD.join(", ")}`);
const preload = fonts
  .map((f) => `<link rel="preload" href="./assets/${f}" as="font" type="font/woff2" crossorigin>`)
  .join("\n    ");

const jsonLd = JSON.stringify(toJsonLd(cv), null, 2).replace(/</g, "\\u003c");
const html = template
  .replace("<!--app-->", render())
  .replace("<!--jsonld-->", `${preload}\n    <script type="application/ld+json">\n${jsonLd}\n</script>`);

await writeFile(`${dist}index.html`, html);
await writeFile(`${dist}resume.json`, `${JSON.stringify(toJsonResume(cv), null, 2)}\n`);
await rm(`${root}dist-ssr`, { recursive: true, force: true });
console.log("Prerendered dist/index.html, wrote resume.json");
