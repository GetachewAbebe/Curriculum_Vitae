/// <reference types="vitest/config" />
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { PALETTE_IDS } from "./src/lib/palettes";

/** Date of the latest commit, shown as "Last updated" in the footer. */
function lastUpdated() {
  let iso: string;
  try {
    iso = execSync("git log -1 --format=%cs", { encoding: "utf8" }).trim();
  } catch {
    iso = new Date().toISOString().slice(0, 10);
  }
  const text = new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return { iso, text };
}

/**
 * The browser editor's save endpoint, on the dev server only (`npm run dev`):
 * POST /__cv/save checks the CV against the schema, formats it with Prettier
 * and writes src/data/cv.json. It does not exist in the built site.
 */
const CV_FILE = fileURLToPath(new URL("./src/data/cv.json", import.meta.url));

/** Writes the default colour theme from cv.json, and the list of themes, into index.html. */
function cvTheme(): Plugin {
  return {
    name: "cv-theme",
    transformIndexHtml(html) {
      const { theme } = JSON.parse(readFileSync(CV_FILE, "utf8")) as { theme?: string };
      return html
        .replaceAll("%CV_THEME%", theme ?? "teal")
        .replace("%CV_THEMES%", JSON.stringify(PALETTE_IDS));
    },
  };
}

function cvEditor(): Plugin {
  const file = CV_FILE;
  return {
    name: "cv-editor",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/__cv/save", (req, res) => {
        const send = (status: number, body: unknown) => {
          res.statusCode = status;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(body));
        };
        // Only the page itself may save: same origin, and a header a plain cross-site form can't send.
        const origin = req.headers.origin;
        if (
          req.method !== "POST" ||
          req.headers["x-cv-editor"] !== "1" ||
          (origin !== undefined && new URL(origin).host !== req.headers.host)
        ) {
          send(403, { ok: false, issues: [{ path: "", message: "Not allowed" }] });
          return;
        }
        let raw = "";
        req.on("data", (chunk: Buffer) => (raw += chunk));
        req.on("end", async () => {
          try {
            const { cvSchema } = await server.ssrLoadModule("/src/data/schema.ts");
            const check = cvSchema.safeParse(JSON.parse(raw));
            if (!check.success) {
              send(422, {
                ok: false,
                issues: check.error.issues.map((i: { path: PropertyKey[]; message: string }) => ({
                  path: i.path.join("."),
                  message: i.message,
                })),
              });
              return;
            }
            const prettier = await import("prettier");
            const options = (await prettier.resolveConfig(file)) ?? {};
            const json = await prettier.format(JSON.stringify(check.data, null, 2), {
              ...options,
              parser: "json",
            });
            await writeFile(file, json);
            send(200, { ok: true });
          } catch (e) {
            send(500, { ok: false, issues: [{ path: "", message: String(e) }] });
          }
        });
      });
    },
  };
}

export default defineConfig({
  // Relative URLs, so the build works at /Curriculum_Vitae/ on GitHub Pages and anywhere else.
  base: "./",
  plugins: [react(), cvTheme(), cvEditor()],
  define: { __UPDATED__: JSON.stringify(lastUpdated()) },
  build: { target: "es2022", sourcemap: false },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    css: false,
  },
});
