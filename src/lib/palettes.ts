/** The colour themes. Their colours live in main.css under [data-palette="…"]. */
export const PALETTES = [
  { id: "teal", name: "Teal & Brass" },
  { id: "navy", name: "Navy & Gold" },
  { id: "burgundy", name: "Burgundy & Cream" },
  { id: "forest", name: "Forest & Copper" },
  { id: "charcoal", name: "Charcoal & Coral" },
] as const;

export type PaletteId = (typeof PALETTES)[number]["id"];

export const PALETTE_IDS = PALETTES.map((p) => p.id) as [PaletteId, ...PaletteId[]];

export const isPalette = (v: unknown): v is PaletteId => PALETTE_IDS.includes(v as PaletteId);
