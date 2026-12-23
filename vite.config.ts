/// <reference types="vitest/config" />
import { execSync } from "node:child_process";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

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

export default defineConfig({
  // Relative URLs, so the build works at /Curriculum_Vitae/ on GitHub Pages and anywhere else.
  base: "./",
  plugins: [react()],
  define: { __UPDATED__: JSON.stringify(lastUpdated()) },
  build: { target: "es2022", sourcemap: false },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    css: false,
  },
});
