import type { CV } from "../data/schema";

/** Exports the CV in the JSON Resume format (https://jsonresume.org/schema). */
export function toJsonResume(cv: CV) {
  return {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: cv.name,
      label: cv.headline,
      email: cv.email,
      url: cv.siteUrl,
      summary: cv.summary,
      profiles: cv.profiles,
    },
    work: cv.jobs.map((j) => ({
      name: j.org,
      position: j.role,
      startDate: j.start,
      ...(j.end ? { endDate: j.end } : {}),
      summary: j.type,
      highlights: j.highlights.map((h) => `${h.title}: ${h.text}`),
    })),
    projects: cv.projects.map((p) => ({
      name: p.name,
      description: p.summary,
      keywords: p.tech,
      ...(p.url ? { url: p.url } : {}),
    })),
    skills: cv.skills.map((s) => ({ name: s.group, keywords: s.items })),
    education: cv.education.map((e) => ({
      institution: e.org,
      studyType: e.title,
      startDate: e.start,
      endDate: e.end,
    })),
    meta: { canonical: `${cv.siteUrl}resume.json` },
  };
}

const esc = (s: string) => s.replace(/[\\,;]/g, (c) => `\\${c}`);

/** A vCard 4.0 contact card. */
export function toVCard(cv: CV): string {
  const [first = "", ...rest] = cv.name.split(" ");
  return [
    "BEGIN:VCARD",
    "VERSION:4.0",
    `FN:${esc(cv.name)}`,
    `N:${esc(rest.join(" "))};${esc(first)};;;`,
    `TITLE:${esc(cv.headline)}`,
    `EMAIL:${cv.email}`,
    `URL:${cv.siteUrl}`,
    ...cv.profiles.map((p) => `URL;TYPE=${p.network.toLowerCase()}:${p.url}`),
    "END:VCARD",
    "",
  ].join("\r\n");
}

/** schema.org Person, for the page's JSON-LD block. */
export function toJsonLd(cv: CV) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: cv.name,
    jobTitle: cv.headline,
    url: cv.siteUrl,
    image: `${cv.siteUrl}portrait.webp`,
    email: `mailto:${cv.email}`,
    sameAs: cv.profiles.map((p) => p.url),
    alumniOf: cv.education
      .filter((e) => e.kind === "degree")
      .map((e) => ({ "@type": "CollegeOrUniversity", name: e.org })),
    knowsAbout: cv.skills.flatMap((s) => s.items),
  };
}
