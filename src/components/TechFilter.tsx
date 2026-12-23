import type { TechCount } from "../lib/tech";

interface Props {
  tech: TechCount[];
  selected: ReadonlySet<string>;
  onToggle: (name: string) => void;
  onClear: () => void;
  summary: string;
}

export function TechFilter({ tech, selected, onToggle, onClear, summary }: Props) {
  return (
    <div className="filter" role="group" aria-labelledby="filter-label">
      <p id="filter-label" className="filter-label">
        Filter experience and projects by technology
      </p>
      <ul className="chips">
        {tech.map((t) => (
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
