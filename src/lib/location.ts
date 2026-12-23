import type { CV } from "../data/schema";

/** { city, country, note } -> "Addis Ababa, Ethiopia · open to remote" */
export function formatLocation(loc: NonNullable<CV["location"]>): string {
  return `${loc.city}, ${loc.country}${loc.note ? ` · ${loc.note}` : ""}`;
}
