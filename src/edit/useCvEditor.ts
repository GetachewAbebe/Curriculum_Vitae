import { useCallback, useMemo, useState } from "react";
import type { CV } from "../data/schema";
import type { EditApi } from "./context";
import { insertAt, moveAt, removeAt, setIn } from "./paths";

const HISTORY = 100;

/**
 * The CV as it is being edited, with undo. `saved` is what cv.json holds, so
 * `dirty` says whether Save has anything to write.
 */
export function useCvEditor(initial: CV) {
  const [saved, setSaved] = useState(initial);
  const [data, setData] = useState(initial);
  const [history, setHistory] = useState<CV[]>([]);
  const [editing, setEditing] = useState(false);

  const commit = useCallback(
    (next: CV) => {
      if (next === data) return;
      setHistory((h) => [...h.slice(-HISTORY + 1), data]);
      setData(next);
    },
    [data],
  );

  const api: EditApi = useMemo(
    () => ({
      editing,
      set: (path, value) => commit(setIn(data, path, value)),
      remove: (path) => commit(removeAt(data, path)),
      move: (path, delta) => commit(moveAt(data, path, delta)),
      insert: (path, item, index) => commit(insertAt(data, path, item, index)),
    }),
    [editing, data, commit],
  );

  const undo = useCallback(() => {
    const prev = history[history.length - 1];
    if (!prev) return;
    setHistory(history.slice(0, -1));
    setData(prev);
  }, [history]);

  const discard = useCallback(() => {
    setHistory([]);
    setData(saved);
  }, [saved]);

  const markSaved = useCallback(() => setSaved(data), [data]);

  return {
    data,
    api,
    editing,
    setEditing,
    dirty: data !== saved,
    canUndo: history.length > 0,
    undo,
    discard,
    markSaved,
  };
}

export type CvEditor = ReturnType<typeof useCvEditor>;
