/**
 * Immutable updates by path, e.g. ["jobs", 0, "highlights", 2, "text"].
 * Each returns a new object and leaves the input untouched.
 */
export type Path = readonly (string | number)[];

type Node = Record<string | number, unknown>;

function cloneAlong<T>(root: T, path: Path): { copy: T; parent: Node; key: string | number } {
  const copy = structuredClone(root);
  let node = copy as unknown as Node;
  for (let i = 0; i < path.length - 1; i++) {
    const k = path[i] as string | number;
    if (node[k] === undefined || node[k] === null) node[k] = typeof path[i + 1] === "number" ? [] : {};
    node = node[k] as Node;
  }
  return { copy, parent: node, key: path[path.length - 1] as string | number };
}

/** Sets the value at path. undefined deletes an object key (for optional fields). */
export function setIn<T>(root: T, path: Path, value: unknown): T {
  const { copy, parent, key } = cloneAlong(root, path);
  if (value === undefined && !Array.isArray(parent)) Reflect.deleteProperty(parent, key);
  else parent[key] = value;
  return copy;
}

function arrayAt<T>(root: T, path: Path): { copy: T; list: unknown[] } {
  const { copy, parent, key } = cloneAlong(root, path);
  if (!Array.isArray(parent[key])) parent[key] = [];
  return { copy, list: parent[key] as unknown[] };
}

/** Removes the array item that path points to. */
export function removeAt<T>(root: T, path: Path): T {
  const { copy, list } = arrayAt(root, path.slice(0, -1));
  list.splice(path[path.length - 1] as number, 1);
  return copy;
}

/** Moves the array item at path by delta places (−1 up, +1 down), staying inside the array. */
export function moveAt<T>(root: T, path: Path, delta: number): T {
  const { copy, list } = arrayAt(root, path.slice(0, -1));
  const from = path[path.length - 1] as number;
  const to = from + delta;
  if (to < 0 || to >= list.length) return root;
  const [item] = list.splice(from, 1);
  list.splice(to, 0, item);
  return copy;
}

/** Inserts item into the array at path, at index (default: the end). */
export function insertAt<T>(root: T, path: Path, item: unknown, index?: number): T {
  const { copy, list } = arrayAt(root, path);
  list.splice(index ?? list.length, 0, item);
  return copy;
}
