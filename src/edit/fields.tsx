import { Fragment, type ClipboardEvent, type FocusEvent, type KeyboardEvent, type ReactNode } from "react";
import { useEdit } from "./context";
import type { Path } from "./paths";

/**
 * Text that becomes editable in place in edit mode. Outside edit mode it
 * renders exactly `display ?? value`, so the built page is unchanged.
 * Enter or clicking away keeps the change; Escape cancels it.
 * `optional`: clearing the text removes the field instead of saving "".
 */
export function Ed({
  path,
  value,
  label,
  display,
  placeholder,
  optional = false,
}: {
  path: Path;
  value: string | undefined;
  label: string;
  display?: ReactNode;
  placeholder?: string;
  optional?: boolean;
}) {
  const { editing, set } = useEdit();
  if (!editing) return <>{display ?? value}</>;

  const commit = (e: FocusEvent<HTMLSpanElement>) => {
    const text = (e.currentTarget.textContent ?? "").replace(/\s+/g, " ").trim();
    if (text === (value ?? "")) return;
    set(path, text === "" && optional ? undefined : text);
  };
  const keys = (e: KeyboardEvent<HTMLSpanElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      e.currentTarget.blur();
    } else if (e.key === "Escape") {
      e.currentTarget.textContent = value ?? "";
      e.currentTarget.blur();
    }
  };
  // Paste as plain text, also where "plaintext-only" isn't supported.
  const paste = (e: ClipboardEvent<HTMLSpanElement>) => {
    e.preventDefault();
    document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
  };

  return (
    <span
      key={value ?? ""}
      className="ed"
      role="textbox"
      tabIndex={0}
      aria-label={label}
      data-placeholder={placeholder ?? label}
      contentEditable="plaintext-only"
      suppressContentEditableWarning
      spellCheck
      onBlur={commit}
      onKeyDown={keys}
      onPaste={paste}
    >
      {value ?? ""}
    </span>
  );
}

/** A list of words edited as one comma-separated line, e.g. technologies. Edit mode only. */
export function EdList({ path, value, label }: { path: Path; value: string[]; label: string }) {
  const { editing, set } = useEdit();
  if (!editing) return null;
  return (
    <p className="ed-list">
      <span className="ed-label">{label}</span>
      <input
        key={value.join("|")}
        defaultValue={value.join(", ")}
        aria-label={`${label}, separated by commas`}
        placeholder="Separate with commas"
        onBlur={(e) => {
          const next = e.currentTarget.value
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
          if (next.join("|") !== value.join("|")) set(path, next);
        }}
        onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
      />
    </p>
  );
}

/** A labelled input for a field that isn't shown as text on the page (links, phone...). Edit mode only. */
export function EdRow({
  path,
  value,
  label,
  placeholder,
  optional = false,
  type = "text",
}: {
  path: Path;
  value: string | undefined;
  label: string;
  placeholder?: string;
  optional?: boolean;
  type?: "text" | "email" | "url" | "tel";
}) {
  const { editing, set } = useEdit();
  if (!editing) return null;
  return (
    <label className="ed-row">
      <span className="ed-label">{label}</span>
      <input
        key={value ?? ""}
        type={type}
        defaultValue={value ?? ""}
        placeholder={placeholder ?? (optional ? "Optional" : "")}
        onBlur={(e) => {
          const text = e.currentTarget.value.trim();
          if (text === (value ?? "")) return;
          set(path, text === "" && optional ? undefined : text);
        }}
        onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
      />
    </label>
  );
}

/** Start and end month pickers ("YYYY-MM"). With `allowPresent`, an end can be "Present" (null). */
export function EdDates({
  path,
  start,
  end,
  allowPresent = false,
}: {
  path: Path;
  start: string;
  end: string | null;
  allowPresent?: boolean;
}) {
  const { set } = useEdit();
  return (
    <span className="ed-dates">
      <input
        type="month"
        value={start}
        aria-label="Start month"
        onChange={(e) => e.currentTarget.value && set([...path, "start"], e.currentTarget.value)}
      />
      {end !== null && (
        <input
          type="month"
          value={end}
          aria-label="End month"
          onChange={(e) => e.currentTarget.value && set([...path, "end"], e.currentTarget.value)}
        />
      )}
      {allowPresent && (
        <label className="ed-check">
          <input
            type="checkbox"
            checked={end === null}
            onChange={(e) => set([...path, "end"], e.currentTarget.checked ? null : start)}
          />
          Present
        </label>
      )}
    </span>
  );
}

/** Move up, move down and delete buttons for one item of a list. Edit mode only. */
export function ItemTools({ path, label, count }: { path: Path; label: string; count: number }) {
  const { editing, move, remove } = useEdit();
  if (!editing) return null;
  const index = path[path.length - 1] as number;
  return (
    <span className="ed-tools" role="group" aria-label={`${label} tools`}>
      <button type="button" onClick={() => move(path, -1)} disabled={index === 0} title={`Move ${label} up`}>
        ↑
      </button>
      <button
        type="button"
        onClick={() => move(path, 1)}
        disabled={index === count - 1}
        title={`Move ${label} down`}
      >
        ↓
      </button>
      <button type="button" className="del" onClick={() => remove(path)} title={`Delete ${label}`}>
        ✕
      </button>
    </span>
  );
}

/** A dashed "+ Add …" button. Edit mode only. */
export function AddButton({
  label,
  onAdd,
  disabled = false,
}: {
  label: string;
  onAdd: () => void;
  disabled?: boolean;
}) {
  const { editing } = useEdit();
  if (!editing) return null;
  return (
    <button type="button" className="ed-add" onClick={onAdd} disabled={disabled}>
      + Add {label}
    </button>
  );
}

/** This month as "YYYY-MM", for new entries. */
export const thisMonth = () => new Date().toISOString().slice(0, 7);

/** A short unique id for new entries, matching the schema's [a-z0-9-] rule. */
export const newId = (prefix: string) => `${prefix}-${Date.now().toString(36)}`;

/** A <div> in edit mode (to hold the editing buttons), nothing outside it, so the built page keeps its markup. */
export function EditWrap({ children }: { children: ReactNode }) {
  const { editing } = useEdit();
  return editing ? <div>{children}</div> : <Fragment>{children}</Fragment>;
}
