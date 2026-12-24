import type { Path } from "../edit/paths";
import { useEdit } from "../edit/context";

/** "Remove section" in edit mode: empties the list, which hides the section on the site. */
export function SectionClear({ path, name, empty }: { path: Path; name: string; empty: boolean }) {
  const { editing, set } = useEdit();
  if (!editing) return null;
  if (empty)
    return (
      <p className="ed-note">This section is empty, so it is hidden on the site. Add an item to show it.</p>
    );
  return (
    <button
      type="button"
      className="ed-clear"
      onClick={() => {
        if (confirm(`Remove every item from ${name}? The section will be hidden. You can Undo.`))
          set(path, []);
      }}
    >
      Remove section
    </button>
  );
}
