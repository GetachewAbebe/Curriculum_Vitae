import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { PALETTE_IDS } from "../src/lib/palettes";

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
  expect(html).toContain('href="mailto:gechachin@gmail.com"');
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

test("the theme menu switches colour and mode, and remembers both", async ({ page }) => {
  const html = page.locator("html");
  const menu = page.getByRole("button", { name: "Theme" });
  await expect(html).toHaveAttribute("data-palette", "teal");

  await menu.click();
  await page.getByRole("button", { name: "Navy & Gold" }).click();
  await page.getByRole("button", { name: "Dark" }).click();
  await expect(html).toHaveAttribute("data-palette", "navy");
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("button", { name: "Navy & Gold" })).toHaveAttribute("aria-pressed", "true");

  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Navy & Gold" })).toBeHidden();
  await expect(menu).toBeFocused();

  await page.reload();
  await expect(html).toHaveAttribute("data-palette", "navy");
  await expect(html).toHaveAttribute("data-theme", "dark");
});

test("section links scroll and mark the current section", async ({ page }) => {
  await page.getByRole("navigation", { name: "Sections" }).getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.getByRole("heading", { name: "Projects" })).toBeInViewport();
});

test("the email icon opens a new email", async ({ page }) => {
  const email = page.getByRole("banner").getByRole("link", { name: "Email gechachin@gmail.com" });
  await expect(email).toHaveAttribute("href", "mailto:gechachin@gmail.com");
});

test("the phone icon shows the number until something else is clicked", async ({ page }) => {
  const header = page.getByRole("banner");
  const number = header.getByText("+251 91 021 4944");
  const button = header.getByRole("button", { name: /phone number/ });
  await expect(number).toBeHidden();

  await button.click();
  await expect(number).toBeVisible();
  await expect(button).toHaveAttribute("aria-expanded", "true");

  // Another icon: pressing it (without following the link) closes the number.
  await header.getByRole("link", { name: /^Email/ }).dispatchEvent("pointerdown");
  await expect(number).toBeHidden();
  await expect(button).toHaveAttribute("aria-expanded", "false");

  await button.click();
  await page.keyboard.press("Escape");
  await expect(number).toBeHidden();

  await button.click();
  await page.getByRole("heading", { level: 1 }).click();
  await expect(number).toBeHidden();
});

test("Portfolio, LinkedIn and GitHub open in a new tab", async ({ page }) => {
  for (const area of [page.getByRole("banner"), page.getByRole("contentinfo")]) {
    for (const name of ["Portfolio", "LinkedIn", "GitHub"]) {
      const link = area.getByRole("link", { name: new RegExp(`^${name}`) });
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
      await expect(link).toHaveAccessibleName(`${name} (opens in a new tab)`);
    }
  }
});

test("the footer offers email, the CV and a way back to the top", async ({ page }) => {
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("heading", { name: "Contact" })).toBeVisible();
  await expect(footer.getByRole("link", { name: "Email me" })).toHaveAttribute(
    "href",
    "mailto:gechachin@gmail.com",
  );
  await expect(footer.getByRole("link", { name: "Download CV" })).toHaveAttribute("download", "");
  await footer.getByRole("link", { name: "Back to top" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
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
  test(`no WCAG violations with a filter active, ${theme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
    await page.reload();
    await page.getByRole("button", { name: /^Docker/ }).click();
    const results = await new AxeBuilder({ page }).withTags(["wcag2aa", "wcag22aa"]).analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
}

// Every colour theme, in light and dark, must pass (contrast especially).
for (const palette of PALETTE_IDS) {
  for (const theme of ["light", "dark"] as const) {
    test(`no WCAG 2.2 AA violations: ${palette}, ${theme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
      await page.evaluate((p) => localStorage.setItem("palette", p), palette);
      await page.reload();
      await expect(page.locator("html")).toHaveAttribute("data-palette", palette);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual(
        [],
      );
    });
  }
}
