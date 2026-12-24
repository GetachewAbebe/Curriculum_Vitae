import { z } from "zod";
import { PALETTE_IDS } from "../lib/palettes";

/** "YYYY-MM" month, or null for "Present". */
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Use YYYY-MM");

const highlight = z.object({
  title: z.string().min(1),
  text: z.string().min(1),
});

export const jobSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  role: z.string().min(1),
  org: z.string().min(1),
  start: month,
  end: month.nullable(),
  type: z.string().min(1),
  highlights: z.array(highlight).min(1),
  /** Technologies named in the highlights. Drives the technology filter. */
  tech: z.array(z.string().min(1)).min(1),
});

export const projectSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  summary: z.string().min(1),
  tech: z.array(z.string().min(1)).min(1),
  /** Optional case study, shown when the project is expanded and in print. */
  caseStudy: z
    .object({
      problem: z.string().min(1),
      approach: z.string().min(1),
      result: z.string().min(1),
    })
    .optional(),
  url: z.url().optional(),
});

/** A section you add yourself (awards, publications, languages...), shown after Education. */
export const customSectionSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  items: z.array(
    z.object({
      title: z.string().min(1),
      /** Short line beside the title, e.g. a date or an organization. */
      meta: z.string().min(1).optional(),
      text: z.string().min(1).optional(),
    }),
  ),
});

export const cvSchema = z.object({
  name: z.string().min(1),
  headline: z.string().min(1),
  summary: z.string().min(1),
  siteUrl: z.url(),
  email: z.email(),
  /** Short badge above the closing heading, e.g. what you're open to. Leave out to hide it. */
  availability: z.string().min(1).optional(),
  /** One or two sentences under the closing heading at the end of the page. */
  contactLine: z.string().min(1),
  /** E.164, e.g. "+251910214944". */
  phone: z
    .string()
    .regex(/^\+[1-9]\d{7,14}$/, "Use E.164, e.g. +251910214944")
    .optional(),
  /** Shown beside the contact links, e.g. { city: "Addis Ababa", country: "Ethiopia", note: "open to remote" }. */
  location: z
    .object({ city: z.string().min(1), country: z.string().min(1), note: z.string().min(1).optional() })
    .optional(),
  profiles: z.array(z.object({ network: z.string(), url: z.url(), username: z.string() })),
  metrics: z
    .array(z.object({ value: z.string().min(1), label: z.string().min(1) }))
    .min(1)
    .max(4),
  jobs: z.array(jobSchema).min(1),
  projects: z.array(projectSchema),
  skills: z.array(z.object({ group: z.string(), items: z.array(z.string()).min(1) })),
  education: z.array(
    z.object({
      title: z.string(),
      org: z.string(),
      start: month,
      end: month,
      kind: z.enum(["degree", "training"]),
    }),
  ),
  /** The site's default colour theme (visitors can switch). Default "teal". */
  theme: z.enum(PALETTE_IDS).optional(),
  /** Extra sections of your own, after Education. */
  sections: z.array(customSectionSchema).optional(),
});

export type CV = z.infer<typeof cvSchema>;
export type Job = z.infer<typeof jobSchema>;
export type Project = z.infer<typeof projectSchema>;
export type CustomSection = z.infer<typeof customSectionSchema>;
