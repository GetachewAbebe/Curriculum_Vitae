import { describe, expect, it } from "vitest";
import { cv } from "../data/cv";
import { formatMonth, formatRange } from "./dates";
import { toJsonLd, toJsonResume } from "./exports";
import { formatMetric, parseMetric } from "./metric";
import { heroFacts, yearsSince } from "./facts";
import { formatLocation } from "./location";
import { formatPhone } from "./phone";
import { matches, techIndex } from "./tech";

describe("dates", () => {
  it("formats months and ranges", () => {
    expect(formatMonth("2026-04")).toBe("Apr 2026");
    expect(formatRange("2025-04", "2025-09")).toBe("Apr 2025 – Sep 2025");
    expect(formatRange("2026-04", null)).toBe("Apr 2026 – Present");
  });
  it("rejects bad months", () => {
    expect(() => formatMonth("2026-13")).toThrow();
  });
});

describe("metrics", () => {
  it.each([
    ["~80%", "~", 80, "%"],
    ["75%", "", 75, "%"],
    ["<30 s", "<", 30, " s"],
    ["1.5x", "", 1.5, "x"],
  ])("parses %s", (value, prefix, number, suffix) => {
    const m = parseMetric(value);
    expect(m).toMatchObject({ prefix, number, suffix });
    if (!m) throw new Error("not parsed");
    expect(formatMetric(m, number)).toBe(value);
  });
  it("returns null without a number", () => {
    expect(parseMetric("n/a")).toBeNull();
  });
});

describe("tech filter", () => {
  it("counts each technology once per item, most used first", () => {
    const index = techIndex(cv);
    expect(index[0]).toEqual({ name: "RAG", count: 4 });
    const counts = index.map((t) => t.count);
    expect(counts).toEqual([...counts].sort((a, b) => b - a));
  });
  it("matches all selected technologies", () => {
    expect(matches(["A", "B"], new Set())).toBe(true);
    expect(matches(["A", "B"], new Set(["A"]))).toBe(true);
    expect(matches(["A", "B"], new Set(["A", "C"]))).toBe(false);
  });
});

describe("exports", () => {
  it("builds a JSON Resume with every job", () => {
    const r = toJsonResume(cv);
    expect(r.basics.name).toBe(cv.name);
    expect(r.work).toHaveLength(cv.jobs.length);
    expect(r.work[0]).not.toHaveProperty("endDate");
  });
  it("builds schema.org JSON-LD", () => {
    expect(toJsonLd(cv)).toMatchObject({ "@type": "Person", name: cv.name, telephone: "+251910214944" });
  });
});

describe("location", () => {
  it("formats city, country and an optional note", () => {
    expect(formatLocation({ city: "Addis Ababa", country: "Ethiopia" })).toBe("Addis Ababa, Ethiopia");
    expect(formatLocation({ city: "Addis Ababa", country: "Ethiopia", note: "open to remote" })).toBe(
      "Addis Ababa, Ethiopia · open to remote",
    );
  });
  it("is added to JSON-LD when set", () => {
    const ld = toJsonLd({ ...cv, location: { city: "Addis Ababa", country: "Ethiopia" } });
    expect(ld).toMatchObject({ homeLocation: { address: { addressLocality: "Addis Ababa" } } });
  });
});

describe("phone", () => {
  it("groups Ethiopian mobile numbers", () => {
    expect(formatPhone("+251910214944")).toBe("+251 91 021 4944");
  });
  it("leaves other numbers as given", () => {
    expect(formatPhone("+442071234567")).toBe("+442071234567");
  });
});

describe("hero facts", () => {
  it("counts whole years from the first job", () => {
    expect(yearsSince("2015-04", "2026-12-23")).toBe(11);
    expect(yearsSince("2015-04", "2026-03-01")).toBe(10);
  });
  it("derives the current role, roles and organizations", () => {
    expect(heroFacts(cv, "2026-12-23")).toEqual({
      current: "AI Engineer at Relevance Lab, working with EthSwitch",
      years: 11,
      roles: 5,
      orgs: 4,
    });
  });
  it("leaves out the current role when every job has ended", () => {
    const past = { ...cv, jobs: cv.jobs.map((j) => ({ ...j, end: j.end ?? "2026-11" })) };
    expect(heroFacts(past, "2026-12-23").current).toBeNull();
  });
});
