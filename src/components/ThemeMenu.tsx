import { useEffect, useId, useRef, useState } from "react";
import { syncThemeColor, useTheme } from "../hooks/useTheme";
import { PALETTES } from "../lib/palettes";
import { Icon } from "./Icon";

/**
 * Theme button in the top bar: opens a small menu with the colour themes and
 * light/dark mode. Clicking elsewhere or pressing Escape closes it.
 */
export function ThemeMenu() {
  const { theme, setTheme, palette, setPalette } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(syncThemeColor, [palette, theme]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="theme-menu">
      <button
        ref={button}
        type="button"
        className="theme"
        aria-expanded={open}
        aria-controls={id}
        aria-label="Theme"
        title="Theme"
        onClick={() => setOpen(!open)}
      >
        <Icon name="theme" size={18} />
      </button>
      <div id={id} className="theme-pop" hidden={!open}>
        <p className="theme-label" id={`${id}-colour`}>
          Colour
        </p>
        <ul className="theme-list" aria-labelledby={`${id}-colour`}>
          {PALETTES.map((p) => (
            <li key={p.id}>
              <button type="button" aria-pressed={palette === p.id} onClick={() => setPalette(p.id)}>
                <span className="swatch" data-palette={p.id} aria-hidden="true" />
                {p.name}
              </button>
            </li>
          ))}
        </ul>
        <p className="theme-label" id={`${id}-mode`}>
          Mode
        </p>
        <div className="theme-mode" role="group" aria-labelledby={`${id}-mode`}>
          {(["light", "dark"] as const).map((m) => (
            <button key={m} type="button" aria-pressed={theme === m} onClick={() => setTheme(m)}>
              {m === "light" ? "Light" : "Dark"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
