import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

let errors: string[] = [];

test.beforeEach(async ({ page }) => {
  errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("./");
});

// Any console error (a hydration mismatch, a missing file) fails the test.
test.afterEach(() => {
  expect(errors, "console errors").toEqual([]);
});

test("content is in the HTML before JavaScript runs", async ({ request }) => {
  const html = await (await request.get("./")).text();
  expect(html).toContain("<h1>Getachew Abebe</h1>");
  expect(html).toContain("Relevance Lab");
  expect(html).toContain('href="tel:+251910214944"');
  expect(html).toContain('"@type": "Person"');
});

test("the technology filter highlights matching work", async ({ page }) => {
  const chip = page.getByRole("button", { name: /^LangGraph/ });
  await chip.click();
  await expect(chip).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("job-relevance-lab")).toHaveAttribute("data-match", "true");
  await expect(page.getByTestId("job-mint")).toHaveClass(/dim/);
  await expect(page.getByRole("status").filter({ hasText: "Highlighting" })).toContainText("LangGraph");
  await page.getByRole("button", { name: "Clear filter" }).click();
  await expect(page.getByTestId("job-mint")).not.toHaveClass(/dim/);
});

test("the theme toggle switches and remembers the theme", async ({ page }) => {
  const html = page.locator("html");
  await page.getByRole("button", { name: /switch to dark theme/i }).click();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: /switch to light theme/i }).click();
  await expect(html).toHaveAttribute("data-theme", "light");
});

test("section links scroll and mark the current section", async ({ page }) => {
  await page.getByRole("navigation", { name: "Sections" }).getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.getByRole("heading", { name: "Projects" })).toBeInViewport();
});

test("copy email puts the address on the clipboard", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium", "clipboard permissions are Chromium-only");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("banner").getByRole("button", { name: "Show email address" }).click();
  await page.getByRole("banner").getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByText("Email address copied")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("gechachin@gmail.com");
});

test("email and phone are revealed on click", async ({ page }) => {
  const header = page.getByRole("banner");
  const phone = header.getByRole("link", { name: "+251 91 021 4944" });
  await expect(phone).toBeHidden();
  const show = header.getByRole("button", { name: "Show phone number" });
  await show.click();
  await expect(phone).toBeVisible();
  await expect(phone).toHaveAttribute("href", "tel:+251910214944");
  await expect(header.getByRole("button", { name: "Hide phone number" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await header.getByRole("button", { name: "Hide phone number" }).click();
  await expect(phone).toBeHidden();
});

test("downloads are served", async ({ request }) => {
  for (const path of ["Getachew_Abebe_CV.pdf", "resume.json", "portrait.webp", "og-image.png"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
  }
  const resume = await (await request.get("resume.json")).json();
  expect(resume.basics.name).toBe("Getachew Abebe");
});

test("no horizontal scrolling on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

for (const theme of ["light", "dark"] as const) {
  test(`no WCAG 2.2 AA violations in the ${theme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
    await page.reload();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
  });

  test(`no WCAG violations with a filter active, ${theme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
    await page.reload();
    await page.getByRole("button", { name: /^Docker/ }).click();
    const results = await new AxeBuilder({ page }).withTags(["wcag2aa", "wcag22aa"]).analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
}
