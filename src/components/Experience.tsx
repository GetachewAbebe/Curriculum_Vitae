import type { Job } from "../data/schema";
import { formatRange } from "../lib/dates";
import { matches } from "../lib/tech";
import { Tags } from "./Tags";

export function Experience({ jobs, selected }: { jobs: Job[]; selected: ReadonlySet<string> }) {
  return (
    <>
      {jobs.map((j) => {
        const hit = matches(j.tech, selected);
        return (
          <article
            key={j.id}
            className={hit ? "job" : "job dim"}
            data-testid={`job-${j.id}`}
            data-match={hit}
          >
            <div>
              <h3>{j.role}</h3>
              <p className="o">{j.org}</p>
              <p className="dates">
                {formatRange(j.start, j.end)}, {j.type}
              </p>
            </div>
            <div>
              <ul>
                {j.highlights.map((h) => (
                  <li key={h.title}>
                    <b>{h.title}</b>
                    {h.text}
                  </li>
                ))}
              </ul>
              <Tags tech={j.tech} selected={selected} />
            </div>
          </article>
        );
      })}
    </>
  );
}
