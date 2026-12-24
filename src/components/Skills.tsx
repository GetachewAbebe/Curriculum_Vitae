import type { CV } from "../data/schema";
import { useEdit } from "../edit/context";
import { AddButton, EditWrap, Ed, EdList, ItemTools } from "../edit/fields";
import { SectionClear } from "./SectionClear";

export function Skills({ skills }: { skills: CV["skills"] }) {
  const { editing, insert } = useEdit();
  return (
    <EditWrap>
      <SectionClear path={["skills"]} name="Skills" empty={skills.length === 0} />
      <dl className="skills">
        {skills.map((s, i) => (
          <div key={i}>
            <dt>
              <Ed path={["skills", i, "group"]} value={s.group} label="Skill group" />
              <ItemTools path={["skills", i]} label="skill group" count={skills.length} />
            </dt>
            <dd>
              {editing ? (
                <EdList path={["skills", i, "items"]} value={s.items} label="Skills" />
              ) : (
                <ul>
                  {s.items.map((item, k) => (
                    <li key={k}>{item}</li>
                  ))}
                </ul>
              )}
            </dd>
          </div>
        ))}
      </dl>
      <AddButton
        label="skill group"
        onAdd={() => insert(["skills"], { group: "New group", items: ["Skill"] })}
      />
    </EditWrap>
  );
}
