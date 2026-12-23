import { describe, expect, it } from "vitest";
import { cv } from "./cv";
import { cvSchema } from "./schema";

describe("CV data", () => {
  it("matches the schema", () => {
    const result = cvSchema.safeParse(cv);
    expect(result.success, JSON.stringify(result.error?.issues, null, 2)).toBe(true);
  });

  it("has unique job and project ids", () => {
    const ids = [...cv.jobs.map((j) => j.id), ...cv.projects.map((p) => p.id)];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("lists jobs newest first, each ending after it starts", () => {
    for (const j of cv.jobs) if (j.end) expect(j.end >= j.start, j.id).toBe(true);
    const starts = cv.jobs.map((j) => j.start);
    expect(starts).toEqual([...starts].sort().reverse());
  });

  it("lists education newest first", () => {
    const ends = cv.education.map((e) => e.end);
    expect(ends).toEqual([...ends].sort().reverse());
  });

  it("lists every technology used in roles and projects under Skills", () => {
    // Applicant tracking systems match keywords against the skills section.
    const skills = new Set(cv.skills.flatMap((s) => s.items.map((i) => i.toLowerCase())));
    const missing = [...cv.jobs, ...cv.projects]
      .flatMap((x) => x.tech)
      .filter((t) => !skills.has(t.toLowerCase()));
    expect([...new Set(missing)], "add these to skills in src/data/cv.ts").toEqual([]);
  });

  it("has no duplicate skills", () => {
    const all = cv.skills.flatMap((s) => s.items.map((i) => i.toLowerCase()));
    expect(all.length).toBe(new Set(all).size);
  });

  it("has no duplicate tech tags within an item", () => {
    for (const item of [...cv.jobs, ...cv.projects]) {
      expect(new Set(item.tech).size, item.id).toBe(item.tech.length);
    }
  });
});
