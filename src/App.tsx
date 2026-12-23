import { useCallback, useMemo, useState } from "react";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Metrics } from "./components/Metrics";
import { Nav } from "./components/Nav";
import { Projects } from "./components/Projects";
import { TechFilter } from "./components/TechFilter";
import type { CV } from "./data/schema";
import { formatRange } from "./lib/dates";
import { matches, techIndex } from "./lib/tech";

export interface AppProps {
  cv: CV;
  updated: { iso: string; text: string };
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function App({ cv, updated }: AppProps) {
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

  return (
    <>
      <a className="skip" href="#experience">
        Skip to experience
      </a>
      <Nav name={cv.name} />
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

        <section className="band proj" id="projects" aria-labelledby="h-projects">
          <div className="w rail">
            <h2 id="h-projects">Selected projects</h2>
            <Projects projects={cv.projects} selected={selected} />
          </div>
        </section>

        <section className="band" id="skills" aria-labelledby="h-skills">
          <div className="w rail">
            <h2 id="h-skills">Skills</h2>
            <dl className="skills">
              {cv.skills.map((s) => (
                <div key={s.group}>
                  <dt>{s.group}</dt>
                  <dd>
                    <ul>
                      {s.items.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="band tint" id="education" aria-labelledby="h-education">
          <div className="w rail">
            <h2 id="h-education">Education</h2>
            <ol className="edu">
              {cv.education.map((e) => (
                <li key={e.title}>
                  <p className="dates">{formatRange(e.start, e.end)}</p>
                  <div>
                    <h3>{e.title}</h3>
                    <p className="org">{e.org}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer cv={cv} updated={updated} />
    </>
  );
}
