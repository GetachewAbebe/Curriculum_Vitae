import { lazy, Suspense, useCallback, useMemo, useState } from "react";
import { CustomSection } from "./components/CustomSection";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Metrics } from "./components/Metrics";
import { Nav, type NavSection } from "./components/Nav";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { TechFilter } from "./components/TechFilter";
import type { CV } from "./data/schema";
import { EditContext } from "./edit/context";
import { AddButton, newId } from "./edit/fields";
import { useCvEditor } from "./edit/useCvEditor";
import { matches, techIndex } from "./lib/tech";

export interface AppProps {
  cv: CV;
  updated: { iso: string; text: string };
}

// The editor toolbar exists only on the dev server; the build drops it entirely.
const EditBar =
  import.meta.env.DEV && import.meta.env.MODE !== "test" ? lazy(() => import("./edit/EditBar")) : null;

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function App({ cv: initial, updated }: AppProps) {
  const editor = useCvEditor(initial);
  const { data: cv, api, editing } = editor;

  const tech = useMemo(() => techIndex(cv), [cv]);
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set());

  const toggle = useCallback((name: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  }, []);
  const clear = useCallback(() => setSelected(new Set()), []);

  const summary = useMemo(() => {
    if (selected.size === 0) return "";
    const jobs = cv.jobs.filter((j) => matches(j.tech, selected)).length;
    const projects = cv.projects.filter((p) => matches(p.tech, selected)).length;
    return `Highlighting ${plural(jobs, "role", "roles")} and ${plural(projects, "project", "projects")} using ${[...selected].join(" + ")}.`;
  }, [cv, selected]);

  // Empty sections are hidden, except while editing so they can be filled again.
  const show = (list: unknown[]) => editing || list.length > 0;
  const custom = cv.sections ?? [];
  const sections: NavSection[] = [
    { id: "experience", label: "Experience" },
    ...(show(cv.projects) ? [{ id: "projects", label: "Projects" }] : []),
    ...(show(cv.skills) ? [{ id: "skills", label: "Skills" }] : []),
    ...(show(cv.education) ? [{ id: "education", label: "Education" }] : []),
    ...custom.map((s) => ({ id: s.id, label: s.title })),
  ];

  return (
    <EditContext.Provider value={api}>
      <a className="skip" href="#experience">
        Skip to experience
      </a>
      <Nav name={cv.name} sections={sections} />
      <Hero cv={cv} asOf={updated.iso} />
      <Metrics metrics={cv.metrics} />
      <main>
        <section className="band" id="experience" aria-labelledby="h-experience">
          <div className="w rail">
            <h2 id="h-experience">Experience</h2>
            <div>
              <TechFilter
                tech={tech}
                selected={selected}
                onToggle={toggle}
                onClear={clear}
                summary={summary}
              />
              <Experience jobs={cv.jobs} selected={selected} />
            </div>
          </div>
        </section>

        {show(cv.projects) && (
          <section className="band proj" id="projects" aria-labelledby="h-projects">
            <div className="w rail">
              <h2 id="h-projects">Selected projects</h2>
              <Projects projects={cv.projects} selected={selected} />
            </div>
          </section>
        )}

        {show(cv.skills) && (
          <section className="band" id="skills" aria-labelledby="h-skills">
            <div className="w rail">
              <h2 id="h-skills">Skills</h2>
              <Skills skills={cv.skills} />
            </div>
          </section>
        )}

        {show(cv.education) && (
          <section className="band tint" id="education" aria-labelledby="h-education">
            <div className="w rail">
              <h2 id="h-education">Education</h2>
              <Education education={cv.education} />
            </div>
          </section>
        )}

        {custom.map((s, i) => (
          <CustomSection key={s.id} section={s} index={i} count={custom.length} />
        ))}

        {editing && (
          <div className="w ed-new-section">
            <AddButton
              label="section"
              onAdd={() =>
                api.insert(["sections"], {
                  id: newId("section"),
                  title: "New section",
                  items: [{ title: "First item" }],
                })
              }
            />
          </div>
        )}
      </main>
      <Footer cv={cv} updated={updated} />
      {EditBar && (
        <Suspense fallback={null}>
          <EditBar editor={editor} />
        </Suspense>
      )}
    </EditContext.Provider>
  );
}
