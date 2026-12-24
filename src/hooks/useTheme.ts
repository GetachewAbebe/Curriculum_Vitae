import { useCallback, useSyncExternalStore } from "react";
import { isPalette, type PaletteId } from "../lib/palettes";

export type Theme = "light" | "dark";
const KEY = "theme";
const PALETTE_KEY = "palette";
const EVENT = "themechange";
const DARK = "(prefers-color-scheme: dark)";

function getTheme(): Theme {
  const set = document.documentElement.dataset.theme;
  if (set === "light" || set === "dark") return set;
  return matchMedia(DARK).matches ? "dark" : "light";
}

function getPalette(): PaletteId {
  const set = document.documentElement.dataset.palette;
  return isPalette(set) ? set : "teal";
}

function subscribe(onChange: () => void) {
  const media = matchMedia(DARK);
  media.addEventListener("change", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    media.removeEventListener("change", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function remember(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* storage blocked: the choice lasts for this visit only */
  }
}

/** Keeps the browser's toolbar colour (mobile) in step with the theme. */
export function syncThemeColor() {
  const deep = getComputedStyle(document.documentElement).getPropertyValue("--deep").trim();
  if (deep) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", deep);
}

/**
 * Light/dark mode, following the system until the visitor picks one, and the
 * colour theme (palette), defaulting to the one in cv.json. index.html applies
 * saved choices before first paint. null while prerendering.
 */
export function useTheme() {
  const theme = useSyncExternalStore<Theme | null>(subscribe, getTheme, () => null);
  const palette = useSyncExternalStore<PaletteId | null>(subscribe, getPalette, () => null);

  const setTheme = useCallback((next: Theme) => {
    document.documentElement.dataset.theme = next;
    remember(KEY, next);
    window.dispatchEvent(new Event(EVENT));
  }, []);

  const toggle = useCallback(() => setTheme(getTheme() === "dark" ? "light" : "dark"), [setTheme]);

  /** A visitor's pick, remembered in their browser. */
  const setPalette = useCallback((next: PaletteId) => {
    document.documentElement.dataset.palette = next;
    remember(PALETTE_KEY, next);
    syncThemeColor();
    window.dispatchEvent(new Event(EVENT));
  }, []);

  /** The site default changed (editor): show it and forget this browser's own pick. */
  const setDefaultPalette = useCallback((next: PaletteId) => {
    document.documentElement.dataset.palette = next;
    document.documentElement.dataset.defaultPalette = next;
    remember(PALETTE_KEY, null);
    syncThemeColor();
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { theme, toggle, setTheme, palette, setPalette, setDefaultPalette };
}
