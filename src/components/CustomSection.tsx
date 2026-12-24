import type { CustomSection as Section } from "../data/schema";
import { useEdit } from "../edit/context";
import { AddButton, Ed, ItemTools } from "../edit/fields";

/** A section you added yourself (awards, publications, languages...), after Education. */
export function CustomSection({ section, index, count }: { section: Section; index: number; count: number }) {
  const { editing, insert } = useEdit();
  const at = ["sections", index] as const;
  return (
    <section className="band custom" id={section.id} aria-labelledby={`h-${section.id}`}>
      <div className="w rail">
        <h2 id={`h-${section.id}`}>
          <Ed path={[...at, "title"]} value={section.title} label="Section title" />
        </h2>
        <div>
          {editing && (
            <p className="ed-section-tools">
              Section <ItemTools path={at} label="section" count={count} />
            </p>
          )}
          <ul className="custom-list">
            {section.items.map((item, i) => (
              <li key={i}>
                <div className="custom-head">
                  <h3>
                    <Ed path={[...at, "items", i, "title"]} value={item.title} label="Item title" />
                  </h3>
                  {(item.meta || editing) && (
                    <p className="custom-meta">
                      <Ed
                        path={[...at, "items", i, "meta"]}
                        value={item.meta}
                        label="Date or place"
                        placeholder="Date or place (optional)"
                        optional
                      />
                    </p>
                  )}
                </div>
                {(item.text || editing) && (
                  <p className="custom-text">
                    <Ed
                      path={[...at, "items", i, "text"]}
                      value={item.text}
                      label="Details"
                      placeholder="Details (optional)"
                      optional
                    />
                  </p>
                )}
                <ItemTools path={[...at, "items", i]} label="item" count={section.items.length} />
              </li>
            ))}
          </ul>
          <AddButton label="item" onAdd={() => insert([...at, "items"], { title: "New item" })} />
        </div>
      </div>
    </section>
  );
}
