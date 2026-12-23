import type { CV } from "../data/schema";

/** Exports the CV in the JSON Resume format (https://jsonresume.org/schema). */
export function toJsonResume(cv: CV) {
  return {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: cv.name,
      label: cv.headline,
      email: cv.email,
      ...(cv.phone ? { phone: cv.phone } : {}),
      url: cv.siteUrl,
      summary: cv.summary,
      ...(cv.location ? { location: { city: cv.location.city, region: cv.location.country } } : {}),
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
    ...(cv.phone ? { telephone: cv.phone } : {}),
    ...(cv.location
      ? {
          homeLocation: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              addressLocality: cv.location.city,
              addressCountry: cv.location.country,
            },
          },
        }
      : {}),
    sameAs: cv.profiles.map((p) => p.url),
    alumniOf: cv.education
      .filter((e) => e.kind === "degree")
      .map((e) => ({ "@type": "CollegeOrUniversity", name: e.org })),
    knowsAbout: cv.skills.flatMap((s) => s.items),
  };
}
