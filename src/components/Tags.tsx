export function Tags({ tech, selected }: { tech: string[]; selected: ReadonlySet<string> }) {
  return (
    <p className="tags">
      <span className="tags-label">Stack: </span>
      {tech.map((t, i) => (
        <span key={t}>
          <span className={selected.has(t) ? "tag on" : "tag"}>{t}</span>
          {i < tech.length - 1 && <span className="sep">, </span>}
        </span>
      ))}
    </p>
  );
}
