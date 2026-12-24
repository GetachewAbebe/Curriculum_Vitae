import type { CV } from "../data/schema";
import { useEdit } from "../edit/context";
import { AddButton, EditWrap, Ed, EdDates, ItemTools, thisMonth } from "../edit/fields";
import { formatRange } from "../lib/dates";
import { SectionClear } from "./SectionClear";

export function Education({ education }: { education: CV["education"] }) {
  const { editing, insert, set } = useEdit();
  return (
    <EditWrap>
      <SectionClear path={["education"]} name="Education" empty={education.length === 0} />
      <ol className="edu">
        {education.map((e, i) => (
          <li key={i}>
            {editing ? (
              <div className="ed-when">
                <EdDates path={["education", i]} start={e.start} end={e.end} />
                <select
                  value={e.kind}
                  aria-label="Kind"
                  onChange={(ev) => set(["education", i, "kind"], ev.currentTarget.value)}
                >
                  <option value="degree">Degree</option>
                  <option value="training">Training</option>
                </select>
              </div>
            ) : (
              <p className="dates">{formatRange(e.start, e.end)}</p>
            )}
            <div>
              <h3>
                <Ed path={["education", i, "title"]} value={e.title} label="Qualification" />
              </h3>
              <p className="org">
                <Ed path={["education", i, "org"]} value={e.org} label="School or provider" />
              </p>
              <ItemTools path={["education", i]} label="education entry" count={education.length} />
            </div>
          </li>
        ))}
      </ol>
      <AddButton
        label="education"
        onAdd={() =>
          insert(
            ["education"],
            {
              title: "New qualification",
              org: "School",
              start: thisMonth(),
              end: thisMonth(),
              kind: "degree",
            },
            0,
          )
        }
      />
    </EditWrap>
  );
}
