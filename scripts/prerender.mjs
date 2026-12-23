// Renders the React app to static HTML in dist/index.html, so the CV reads
// without JavaScript (search engines, applicant tracking systems, the PDF).
// Also validates the CV data and writes resume.json and the vCard.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = `${root}dist/`;
const ssr = `${root}dist-ssr/entry-server.js`;

const { render, cv, cvSchema, toJsonLd, toJsonResume, toVCard, VCARD_FILE } = await import(ssr);

const check = cvSchema.safeParse(cv);
if (!check.success) {
  console.error("src/data/cv.ts does not match the schema:");
  for (const issue of check.error.issues) console.error(`  ${issue.path.join(".")}: ${issue.message}`);
  process.exit(1);
}

const template = await readFile(`${dist}index.html`, "utf8");
if (!template.includes("<!--app-->") || !template.includes("<!--jsonld-->")) {
  throw new Error("index.html is missing the <!--app--> or <!--jsonld--> placeholder");
}
const jsonLd = JSON.stringify(toJsonLd(cv), null, 2).replace(/</g, "\\u003c");
const html = template
  .replace("<!--app-->", render())
  .replace("<!--jsonld-->", `<script type="application/ld+json">\n${jsonLd}\n</script>`);

await writeFile(`${dist}index.html`, html);
await writeFile(`${dist}resume.json`, `${JSON.stringify(toJsonResume(cv), null, 2)}\n`);
await writeFile(`${dist}${VCARD_FILE}`, toVCard(cv));
await rm(`${root}dist-ssr`, { recursive: true, force: true });
console.log("Prerendered dist/index.html, wrote resume.json and the vCard");
