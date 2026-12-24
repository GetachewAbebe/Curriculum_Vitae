import type { Project } from "../data/schema";
import { useEdit } from "../edit/context";
import { AddButton, EditWrap, Ed, EdList, EdRow, ItemTools, newId } from "../edit/fields";
import { matches } from "../lib/tech";
import { SectionClear } from "./SectionClear";
import { Tags } from "./Tags";

export function Projects({ projects, selected }: { projects: Project[]; selected: ReadonlySet<string> }) {
  const { editing, insert, set } = useEdit();
  return (
    <EditWrap>
      <SectionClear path={["projects"]} name="Selected projects" empty={projects.length === 0} />
      <div className="cards">
        {projects.map((p, i) => {
          const hit = matches(p.tech, selected);
          const at = ["projects", i] as const;
          const name = <Ed path={[...at, "name"]} value={p.name} label="Project name" />;
          return (
            <article
              key={p.id}
              className={hit ? "card" : "card dim"}
              data-testid={`project-${p.id}`}
              data-match={hit}
            >
              <h3>{p.url && !editing ? <a href={p.url}>{name}</a> : name}</h3>
              <EdRow path={[...at, "url"]} value={p.url} label="Link" type="url" optional />
              <div className="more">
                <p>
                  <Ed path={[...at, "summary"]} value={p.summary} label="Project summary" />
                </p>
                {p.caseStudy && (
                  <details className="case" open={editing || undefined}>
                    <summary>Case study</summary>
                    <dl>
                      <dt>Problem</dt>
                      <dd>
                        <Ed
                          path={[...at, "caseStudy", "problem"]}
                          value={p.caseStudy.problem}
                          label="Problem"
                        />
                      </dd>
                      <dt>Approach</dt>
                      <dd>
                        <Ed
                          path={[...at, "caseStudy", "approach"]}
                          value={p.caseStudy.approach}
                          label="Approach"
                        />
                      </dd>
                      <dt>Result</dt>
                      <dd>
                        <Ed path={[...at, "caseStudy", "result"]} value={p.caseStudy.result} label="Result" />
                      </dd>
                    </dl>
                  </details>
                )}
                {editing &&
                  (p.caseStudy ? (
                    <button
                      type="button"
                      className="ed-link"
                      onClick={() => set([...at, "caseStudy"], undefined)}
                    >
                      Remove case study
                    </button>
                  ) : (
                    <AddButton
                      label="case study"
                      onAdd={() =>
                        set([...at, "caseStudy"], {
                          problem: "What was the problem?",
                          approach: "How did you solve it?",
                          result: "What changed?",
                        })
                      }
                    />
                  ))}
                {editing ? (
                  <EdList path={[...at, "tech"]} value={p.tech} label="Technologies" />
                ) : (
                  <Tags tech={p.tech} selected={selected} />
                )}
                <ItemTools path={at} label="project" count={projects.length} />
              </div>
            </article>
          );
        })}
      </div>
      <AddButton
        label="project"
        onAdd={() =>
          insert(["projects"], {
            id: newId("project"),
            name: "New project",
            summary: "One or two sentences about what it does.",
            tech: ["Skill"],
          })
        }
      />
    </EditWrap>
  );
}
