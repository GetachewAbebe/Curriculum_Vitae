import type { Job } from "../data/schema";
import { useEdit } from "../edit/context";
import { AddButton, Ed, EdDates, EdList, ItemTools, newId, thisMonth } from "../edit/fields";
import { formatRange } from "../lib/dates";
import { matches } from "../lib/tech";
import { Tags } from "./Tags";

export function Experience({ jobs, selected }: { jobs: Job[]; selected: ReadonlySet<string> }) {
  const { editing, insert } = useEdit();
  const newJob: Job = {
    id: newId("job"),
    role: "New role",
    org: "Organization",
    start: thisMonth(),
    end: null,
    type: "full-time",
    highlights: [{ title: "Highlight", text: "What you did and the result." }],
    tech: ["Skill"],
  };
  return (
    <>
      <AddButton label="role (at the top)" onAdd={() => insert(["jobs"], newJob, 0)} />
      <ol className="timeline">
        {jobs.map((j, i) => {
          const hit = matches(j.tech, selected);
          const at = ["jobs", i] as const;
          return (
            <li key={j.id} className={hit ? "job" : "job dim"} data-testid={`job-${j.id}`} data-match={hit}>
              <div className="when">
                {editing ? (
                  <EdDates path={at} start={j.start} end={j.end} allowPresent />
                ) : (
                  <p className="dates">{formatRange(j.start, j.end)}</p>
                )}
                <p className="kind">
                  <Ed path={[...at, "type"]} value={j.type} label="Kind of work" />
                </p>
              </div>
              <article>
                <h3>
                  <Ed path={[...at, "role"]} value={j.role} label="Role" />
                </h3>
                <p className="org">
                  <Ed path={[...at, "org"]} value={j.org} label="Organization" />
                </p>
                <div className="more">
                  <ul className="hl">
                    {j.highlights.map((h, k) => (
                      <li key={k}>
                        <b>
                          <Ed
                            path={[...at, "highlights", k, "title"]}
                            value={h.title}
                            label="Highlight title"
                          />
                          .
                        </b>{" "}
                        <Ed path={[...at, "highlights", k, "text"]} value={h.text} label="Highlight text" />
                        <ItemTools
                          path={[...at, "highlights", k]}
                          label="highlight"
                          count={j.highlights.length}
                        />
                      </li>
                    ))}
                  </ul>
                  <AddButton
                    label="highlight"
                    onAdd={() =>
                      insert([...at, "highlights"], {
                        title: "Highlight",
                        text: "What you did and the result.",
                      })
                    }
                  />
                  {editing ? (
                    <EdList path={[...at, "tech"]} value={j.tech} label="Technologies" />
                  ) : (
                    <Tags tech={j.tech} selected={selected} />
                  )}
                  <ItemTools path={at} label="role" count={jobs.length} />
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </>
  );
}
