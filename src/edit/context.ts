import { createContext, useContext } from "react";
import type { Path } from "./paths";

/** What the editable fields need. Outside edit mode every field renders plain text. */
export interface EditApi {
  editing: boolean;
  set(path: Path, value: unknown): void;
  remove(path: Path): void;
  move(path: Path, delta: number): void;
  insert(path: Path, item: unknown, index?: number): void;
}

const noop = () => {};

export const EditContext = createContext<EditApi>({
  editing: false,
  set: noop,
  remove: noop,
  move: noop,
  insert: noop,
});

export const useEdit = () => useContext(EditContext);
