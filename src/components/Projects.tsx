import type { Project } from "../data/schema";
import { matches } from "../lib/tech";
import { Tags } from "./Tags";

export function Projects({ projects, selected }: { projects: Project[]; selected: ReadonlySet<string> }) {
  return (
    <div className="cards">
      {projects.map((p) => {
        const hit = matches(p.tech, selected);
        return (
          <article
            key={p.id}
            className={hit ? "card" : "card dim"}
            data-testid={`project-${p.id}`}
            data-match={hit}
          >
            <h3>{p.url ? <a href={p.url}>{p.name}</a> : p.name}</h3>
            <div className="more">
              <p>{p.summary}</p>
              {p.caseStudy && (
                <details className="case">
                  <summary>Case study</summary>
                  <dl>
                    <dt>Problem</dt>
                    <dd>{p.caseStudy.problem}</dd>
                    <dt>Approach</dt>
                    <dd>{p.caseStudy.approach}</dd>
                    <dt>Result</dt>
                    <dd>{p.caseStudy.result}</dd>
                  </dl>
                </details>
              )}
              <Tags tech={p.tech} selected={selected} />
            </div>
          </article>
        );
      })}
    </div>
  );
}
