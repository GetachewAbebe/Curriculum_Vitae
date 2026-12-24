import type { CV } from "../data/schema";

/** Whole years from a "YYYY-MM" month to an ISO date ("2026-12-23"). */
export function yearsSince(start: string, asOf: string): number {
  const [sy = 0, sm = 1] = start.split("-").map(Number);
  const [ay = 0, am = 1] = asOf.split("-").map(Number);
  return Math.floor((ay * 12 + am - (sy * 12 + sm)) / 12);
}

/** Org name without the client note: "Relevance Lab (client: EthSwitch)" -> "Relevance Lab". */
export const baseOrg = (org: string) => org.replace(/\s*\(.*\)\s*$/, "");

/** "Relevance Lab (client: EthSwitch)" -> "Relevance Lab, working with EthSwitch" */
export const readableOrg = (org: string) => org.replace(/\s*\(client:\s*([^)]+)\)\s*$/, ", working with $1");

/** First title of a combined role: "AI Engineer / Data Scientist" -> "AI Engineer". */
export const mainRole = (role: string) => role.split(" / ")[0] ?? role;

export interface HeroFacts {
  current: string | null;
  years: number;
  roles: number;
  orgs: number;
}

/** Figures for the header, all derived from the CV data and the build date. */
export function heroFacts(cv: CV, asOf: string): HeroFacts {
  const now = cv.jobs.find((j) => j.end === null);
  const first = cv.jobs.map((j) => j.start).sort()[0];
  return {
    current: now ? `${mainRole(now.role)} at ${readableOrg(now.org)}` : null,
    years: first ? yearsSince(first, asOf) : 0,
    roles: cv.jobs.length,
    orgs: new Set(cv.jobs.map((j) => baseOrg(j.org))).size,
  };
}
