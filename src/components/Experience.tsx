import type { Job } from "../data/schema";
import { formatRange } from "../lib/dates";
import { matches } from "../lib/tech";
import { Tags } from "./Tags";

export function Experience({ jobs, selected }: { jobs: Job[]; selected: ReadonlySet<string> }) {
  return (
    <ol className="timeline">
      {jobs.map((j) => {
        const hit = matches(j.tech, selected);
        return (
          <li key={j.id} className={hit ? "job" : "job dim"} data-testid={`job-${j.id}`} data-match={hit}>
            <div className="when">
              <p className="dates">{formatRange(j.start, j.end)}</p>
              <p className="kind">{j.type}</p>
            </div>
            <article>
              <h3>{j.role}</h3>
              <p className="org">{j.org}</p>
              <div className="more">
                <ul className="hl">
                  {j.highlights.map((h) => (
                    <li key={h.title}>
                      <b>{h.title}.</b> {h.text}
                    </li>
                  ))}
                </ul>
                <Tags tech={j.tech} selected={selected} />
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
