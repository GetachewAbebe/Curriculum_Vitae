import { useEffect, useState } from "react";
import { useTheme } from "../hooks/useTheme";
import { isPalette, PALETTES } from "../lib/palettes";
import type { CvEditor } from "./useCvEditor";

const KEY = "cv-editing";

interface Issue {
  path: string;
  message: string;
}

/**
 * The floating "Edit CV" toolbar. Loaded only by the dev server (`npm run dev`):
 * Save posts the CV to the dev server, which checks it against the schema and
 * writes src/data/cv.json. The built site has no toolbar and no save endpoint.
 */
export default function EditBar({ editor }: { editor: CvEditor }) {
  const { editing, setEditing, dirty, canUndo, undo, discard, markSaved, data, api } = editor;
  const { setDefaultPalette } = useTheme();
  const siteTheme = data.theme ?? "teal";

  // While editing, show the site's default theme (also after Undo or Discard).
  useEffect(() => {
    if (editing) setDefaultPalette(siteTheme);
  }, [editing, siteTheme, setDefaultPalette]);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [issues, setIssues] = useState<Issue[]>([]);

  // Stay in edit mode across the reload that follows a save.
  useEffect(() => {
    if (sessionStorage.getItem(KEY) === "1") setEditing(true);
  }, [setEditing]);
  useEffect(() => {
    sessionStorage.setItem(KEY, editing ? "1" : "0");
    document.documentElement.toggleAttribute("data-editing", editing);
  }, [editing]);

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener("beforeunload", warn);
    return () => removeEventListener("beforeunload", warn);
  }, [dirty]);

  // "Saved" lasts until the next change.
  const shown = status === "saved" && dirty ? "idle" : status;

  const save = async () => {
    setStatus("saving");
    setIssues([]);
    try {
      const res = await fetch("/__cv/save", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-CV-Editor": "1" },
        body: JSON.stringify(data),
      });
      const body = (await res.json()) as { ok: boolean; issues?: Issue[] };
      if (body.ok) {
        markSaved();
        setStatus("saved");
      } else {
        setIssues(body.issues ?? [{ path: "", message: `Save failed (${res.status})` }]);
        setStatus("error");
      }
    } catch (e) {
      setIssues([{ path: "", message: `Could not reach the dev server: ${String(e)}` }]);
      setStatus("error");
    }
  };

  if (!editing) {
    return (
      <div className="edit-bar">
        <button type="button" className="eb-main" onClick={() => setEditing(true)}>
          ✎ Edit CV
        </button>
      </div>
    );
  }

  return (
    <div className="edit-bar open" role="toolbar" aria-label="CV editor">
      {issues.length > 0 && (
        <div className="eb-issues" role="alert">
          <p>Not saved. Fix these first:</p>
          <ul>
            {issues.map((i) => (
              <li key={`${i.path}:${i.message}`}>
                {i.path && <code>{i.path}</code>} {i.message}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="eb-row">
        <span className="eb-status" aria-live="polite">
          {shown === "saving"
            ? "Saving…"
            : shown === "saved"
              ? "Saved to cv.json ✓"
              : dirty
                ? "Unsaved changes"
                : "Click any text to edit it"}
        </span>
        <label className="eb-theme">
          <span>Site theme</span>
          <select
            value={siteTheme}
            onChange={(e) => {
              const v = e.currentTarget.value;
              if (isPalette(v)) api.set(["theme"], v === "teal" ? undefined : v);
            }}
          >
            {PALETTES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={undo} disabled={!canUndo}>
          Undo
        </button>
        <button type="button" onClick={discard} disabled={!dirty}>
          Discard
        </button>
        <button type="button" className="eb-main" onClick={save} disabled={!dirty || status === "saving"}>
          Save
        </button>
        <button
          type="button"
          onClick={() => setEditing(false)}
          title="Leave edit mode (unsaved changes stay)"
        >
          Done
        </button>
      </div>
    </div>
  );
}
