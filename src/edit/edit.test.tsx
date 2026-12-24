import { act, fireEvent, render, renderHook, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";
import { cv } from "../data/cv";
import { cvSchema } from "../data/schema";
import { EditContext } from "./context";
import { Ed } from "./fields";
import { insertAt, moveAt, removeAt, setIn } from "./paths";
import { useCvEditor } from "./useCvEditor";

describe("path updates", () => {
  const doc = { a: [{ t: "x" }, { t: "y" }, { t: "z" }], o: { k: "v" } };

  it("set a value without touching the input", () => {
    const next = setIn(doc, ["a", 1, "t"], "Y");
    expect(next.a[1]?.t).toBe("Y");
    expect(doc.a[1]?.t).toBe("y");
  });

  it("delete an optional key when set to undefined, and create missing parents", () => {
    expect(setIn(doc, ["o", "k"], undefined).o).toEqual({});
    expect(setIn({} as Record<string, unknown>, ["loc", "city"], "Addis")).toEqual({
      loc: { city: "Addis" },
    });
  });

  it("remove, move and insert list items", () => {
    expect(removeAt(doc, ["a", 0]).a.map((i) => i.t)).toEqual(["y", "z"]);
    expect(moveAt(doc, ["a", 2], -1).a.map((i) => i.t)).toEqual(["x", "z", "y"]);
    expect(moveAt(doc, ["a", 0], -1)).toBe(doc); // already first
    expect(insertAt(doc, ["a"], { t: "new" }, 0).a.map((i) => i.t)).toEqual(["new", "x", "y", "z"]);
  });
});

describe("useCvEditor", () => {
  it("tracks unsaved changes, undo and discard", () => {
    const { result } = renderHook(() => useCvEditor(cv));
    expect(result.current.dirty).toBe(false);

    act(() => result.current.api.set(["name"], "New Name"));
    expect(result.current.data.name).toBe("New Name");
    expect(result.current.dirty).toBe(true);

    act(() => result.current.undo());
    expect(result.current.data.name).toBe(cv.name);
    expect(result.current.dirty).toBe(false);

    act(() => result.current.api.remove(["projects", 0]));
    act(() => result.current.discard());
    expect(result.current.data.projects).toHaveLength(cv.projects.length);
  });

  it("keeps the CV valid after adding a custom section", () => {
    const { result } = renderHook(() => useCvEditor(cv));
    act(() =>
      result.current.api.insert(["sections"], {
        id: "awards",
        title: "Awards",
        items: [{ title: "Best paper" }],
      }),
    );
    expect(cvSchema.safeParse(result.current.data).success).toBe(true);
  });
});

describe("Ed", () => {
  const wrap = (editing: boolean, set: (path: unknown, value: unknown) => void) =>
    function Wrapper({ children }: { children: ReactNode }) {
      const noop = () => {};
      return (
        <EditContext.Provider value={{ editing, set, remove: noop, move: noop, insert: noop }}>
          {children}
        </EditContext.Provider>
      );
    };

  it("renders plain text outside edit mode", () => {
    const { container } = render(<Ed path={["name"]} value="Plain" label="Name" />, {
      wrapper: wrap(false, () => {}),
    });
    expect(container.innerHTML).toBe("Plain");
  });

  it("saves the new text on blur, and removes an optional field left empty", () => {
    const calls: unknown[][] = [];
    render(
      <>
        <Ed path={["name"]} value="Old" label="Name" />
        <Ed path={["availability"]} value="Open" label="Badge" optional />
      </>,
      { wrapper: wrap(true, (p, v) => calls.push([p, v])) },
    );
    const name = screen.getByRole("textbox", { name: "Name" });
    name.textContent = "  New   text ";
    fireEvent.blur(name);
    const badge = screen.getByRole("textbox", { name: "Badge" });
    badge.textContent = "";
    fireEvent.blur(badge);
    expect(calls).toEqual([
      [["name"], "New text"],
      [["availability"], undefined],
    ]);
  });
});
