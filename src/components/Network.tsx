/**
 * Faint network of nodes and lines behind the portrait. Points come from a
 * fixed seed, so the prerendered page and the browser draw the same picture.
 */
const W = 600;
const H = 640;

function points(count: number, seed: number) {
  let s = seed;
  const rand = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  return Array.from({ length: count }, () => ({ x: Math.round(rand() * W), y: Math.round(rand() * H) }));
}

const NODES = points(34, 20261223);
const EDGES = NODES.flatMap((a, i) =>
  NODES.slice(i + 1)
    .filter((b) => Math.hypot(a.x - b.x, a.y - b.y) < 135)
    .map((b) => [a, b] as const),
);

export function Network({ className = "net" }: { className?: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="1.1" opacity="0.6">
        {EDGES.map(([a, b]) => (
          <line key={`${a.x},${a.y}-${b.x},${b.y}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
        ))}
      </g>
      {NODES.map((n, i) => (
        <circle
          key={`${n.x},${n.y}`}
          cx={n.x}
          cy={n.y}
          r={i % 7 === 0 ? 4 : 2.4}
          className={i % 7 === 0 ? "net-hub" : undefined}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}
