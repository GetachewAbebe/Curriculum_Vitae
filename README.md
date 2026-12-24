# Getachew Abebe: CV

[![CI](https://github.com/GetachewAbebe/Curriculum_Vitae/actions/workflows/ci.yml/badge.svg)](https://github.com/GetachewAbebe/Curriculum_Vitae/actions/workflows/ci.yml)

My CV as an interactive React site, prerendered to static HTML and published to
GitHub Pages with a PDF printed from the same page.

**Live:** <https://getachewabebe.github.io/Curriculum_Vitae/>
**PDF:** <https://getachewabebe.github.io/Curriculum_Vitae/Getachew_Abebe_CV.pdf>
**JSON Resume:** <https://getachewabebe.github.io/Curriculum_Vitae/resume.json>

## Updating the CV

All content lives in **`src/data/cv.json`**. Edit it and push: the website, PDF,
JSON Resume, contact card and structured data are all generated from it. Its
shape is defined in `src/data/schema.ts`, and the build fails with a clear
message if the content does not match.

**Editing in the browser:** run `npm run dev`, open the page and press
**✎ Edit CV** (bottom right). Click any text to change it; use ↑ ↓ ✕ to move or
delete items, **+ Add** to add roles, highlights, projects, skills, education or
whole new sections (awards, publications...). **Save** checks the CV against the
schema and writes `src/data/cv.json`; then commit and push. The editor exists
only on the dev server: the published site has no Edit button and no way to save.

**Colour themes:** Teal & Brass (default), Navy & Gold, Burgundy & Cream,
Forest & Copper and Charcoal & Coral, each in light and dark. Visitors pick one
from the theme button in the top bar (remembered in their browser). The site's
default, which the PDF also uses, is `theme` in `cv.json`; set it from
**Site theme** in the editor toolbar. The colours live in `src/styles/main.css`
under `[data-palette="…"]`, and the accessibility tests check every theme.

Optional fields: `phone` (international format, e.g. `+251910214944`) and
`location` (`{ city, country, note }`, e.g. note `"open to remote"`), both shown
in the header and the PDF when set. A unit test fails if a technology in a job
or project is missing from `skills`, since screening systems match keywords
against the skills section.

Each job and project has a `tech` list, which feeds the technology filter.
Projects take an optional `caseStudy` (problem, approach, result), shown as an
expandable section on the site and in full in the PDF.

## Features

- **Technology filter:** pick technologies to see the roles and projects that used them.
- **Light and dark themes,** following the system until the visitor chooses.
- **Sticky section navigation** that marks the section in view.
- **Contact icons:** email opens a new message, phone shows the number on click, LinkedIn and GitHub open in a new tab.
- **Animated key results**, switched off for visitors who prefer reduced motion.
- **Works without JavaScript:** the page is prerendered, so search engines,
  applicant tracking systems and link previews see the full CV.
- **SEO:** canonical URL, Open Graph card, schema.org `Person` data, sitemap.

## Stack

| Area                         | Tools                                                                                       |
| ---------------------------- | ------------------------------------------------------------------------------------------- |
| UI                           | React 19, TypeScript (strict), hand-written CSS, self-hosted Source Serif 4 and Inter fonts |
| Build                        | Vite, server-side prerendering, Playwright for the PDF                                      |
| Content                      | Typed data file validated with Zod; JSON Resume export                                      |
| Unit and component tests     | Vitest, Testing Library                                                                     |
| End-to-end and accessibility | Playwright, axe-core (WCAG 2.2 AA, light and dark, desktop and mobile)                      |
| Code quality                 | ESLint (typescript-eslint, react-hooks, jsx-a11y), Prettier, html-validate, linkinator      |
| CI/CD                        | GitHub Actions, GitHub Pages, Dependabot                                                    |

## Working on it

Requires Node 22+.

```bash
npm ci                         # install
npx playwright install chromium  # once, for the PDF and browser tests
npm run dev                    # live-reloading dev server
npm run build                  # dist/: prerendered site, PDF, resume.json
npm run preview                # serve dist/ locally
npm run check                  # everything CI runs
```

| Script                         | What it does                                          |
| ------------------------------ | ----------------------------------------------------- |
| `npm test`                     | Unit and component tests                              |
| `npm run test:e2e`             | Browser tests and accessibility scans against `dist/` |
| `npm run lint`                 | ESLint, plus HTML validation of the built page        |
| `npm run typecheck` / `format` | TypeScript, Prettier                                  |
| `npm run images`               | Regenerate the link preview card and touch icon       |

The PDF build fails if it runs past 3 pages (`MAX_PAGES=2 npm run build` to
tighten it). Print styles are in the `@media print` block of
`src/styles/main.css`.

## Project layout

```
src/
  data/cv.json        The CV content: edit this (or in the browser, see above)
  edit/               The browser editor (dev server only)
  data/schema.ts      Its shape and validation rules
  components/         Hero, Nav, Metrics, TechFilter, Experience, Projects, ...
  hooks/              Theme and active-section hooks
  lib/                Dates, metrics, filter logic, JSON Resume / JSON-LD, phone format
  styles/main.css     Screen and print styles
  main.tsx            Browser entry (hydrates the prerendered page)
  entry-server.tsx    Prerender entry
e2e/                  Playwright tests
public/               Portrait, icons, link preview card, robots.txt, sitemap
scripts/              Prerender, PDF and image scripts
assets/source/        Original photo and templates for generated images
```

## Pre-commit check

`npm install` sets up a Git pre-commit hook (`.githooks/pre-commit`) that:

1. stops the commit if a new file in `src/`, `e2e/`, `scripts/` or `public/`
   isn't staged, so CI never builds without it,
2. formats staged files with Prettier and re-stages them,
3. runs the type check and unit tests.

Skip it once with `git commit --no-verify`.

## Continuous integration

Every push and pull request runs type checking, formatting, unit tests, the
build, ESLint, HTML validation, browser and accessibility tests, and a link
check. Pull requests get the printed PDF as a downloadable artifact. Pushes to
`main` deploy to GitHub Pages only when everything passes.
