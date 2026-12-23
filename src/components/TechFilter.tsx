import { useState } from "react";
import type { TechCount } from "../lib/tech";

interface Props {
  tech: TechCount[];
  selected: ReadonlySet<string>;
  onToggle: (name: string) => void;
  onClear: () => void;
  summary: string;
}

/** How many technologies show before "Show all". */
const FIRST = 10;

export function TechFilter({ tech, selected, onToggle, onClear, summary }: Props) {
  const [all, setAll] = useState(false);
  // Selected technologies stay visible even when the list is collapsed.
  const shown = all ? tech : tech.filter((t, i) => i < FIRST || selected.has(t.name));
  const hidden = tech.length - shown.length;

  return (
    <div className="filter" role="group" aria-labelledby="filter-label">
      <p id="filter-label" className="filter-label">
        Filter by technology
      </p>
      <ul className="chips">
        {shown.map((t) => (
          <li key={t.name}>
            <button
              type="button"
              className="chip"
              aria-pressed={selected.has(t.name)}
              onClick={() => onToggle(t.name)}
            >
              {t.name}
              <span className="n" aria-hidden="true">
                {t.count}
              </span>
              <span className="sr-only">, used in {t.count}</span>
            </button>
          </li>
        ))}
        {(hidden > 0 || all) && (
          <li>
            <button type="button" className="chip more-btn" aria-expanded={all} onClick={() => setAll(!all)}>
              {all ? "Show fewer" : `Show all ${tech.length}`}
            </button>
          </li>
        )}
        {selected.size > 0 && (
          <li>
            <button type="button" className="chip clear" onClick={onClear}>
              Clear filter
            </button>
          </li>
        )}
      </ul>
      <p className="filter-status" role="status" aria-live="polite">
        {summary}
      </p>
    </div>
  );
}
