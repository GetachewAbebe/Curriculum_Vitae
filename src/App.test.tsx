import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { App } from "./App";
import { cv } from "./data/cv";

const updated = { iso: "2026-12-23", text: "23 December 2026" };

describe("App", () => {
  it("renders the CV", () => {
    render(<App cv={cv} updated={updated} />);
    expect(screen.getByRole("heading", { level: 1, name: cv.name })).toBeInTheDocument();
    for (const j of cv.jobs)
      expect(screen.getAllByRole("heading", { name: j.role }).length).toBeGreaterThan(0);
    expect(screen.getByText("23 December 2026")).toHaveAttribute("datetime", "2026-12-23");
  });

  it("filters experience and projects by technology", async () => {
    const user = userEvent.setup();
    render(<App cv={cv} updated={updated} />);
    const group = screen.getByRole("group", { name: /filter by technology/i });
    const chip = within(group).getByRole("button", { name: /^Playwright/ });

    await user.click(chip);
    expect(chip).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("job-deeplearningintelligence")).toHaveAttribute("data-match", "true");
    expect(screen.getByTestId("job-mint")).toHaveAttribute("data-match", "false");
    expect(screen.getByTestId("project-athena")).toHaveAttribute("data-match", "true");
    expect(screen.getByText(/Highlighting 1 role and 1 project using Playwright/)).toBeInTheDocument();

    await user.click(within(group).getByRole("button", { name: "Clear filter" }));
    expect(chip).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByTestId("job-mint")).toHaveAttribute("data-match", "true");
  });

  it("shows the most used technologies first, and all on request", async () => {
    const user = userEvent.setup();
    render(<App cv={cv} updated={updated} />);
    const group = screen.getByRole("group", { name: /filter by technology/i });
    expect(within(group).queryByRole("button", { name: /^Tableau/ })).toBeNull();

    const more = within(group).getByRole("button", { name: /Show all/ });
    await user.click(more);
    expect(more).toHaveAttribute("aria-expanded", "true");
    expect(within(group).getByRole("button", { name: /^Tableau/ })).toBeInTheDocument();
  });
});
