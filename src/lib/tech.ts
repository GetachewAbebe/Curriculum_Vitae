import type { CV } from "../data/schema";

export interface TechCount {
  name: string;
  count: number;
}

/** Every technology used in jobs and projects, most used first, then alphabetical. */
export function techIndex(cv: CV): TechCount[] {
  const counts = new Map<string, number>();
  for (const item of [...cv.jobs, ...cv.projects]) {
    for (const t of new Set(item.tech)) counts.set(t, (counts.get(t) ?? 0) + 1);
  }
  return [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** True when nothing is selected, or the item uses every selected technology. */
export function matches(tech: readonly string[], selected: ReadonlySet<string>): boolean {
  for (const s of selected) if (!tech.includes(s)) return false;
  return true;
}
