import { useEffect, useRef, useState } from "react";
import type { CV } from "../data/schema";
import { useEdit } from "../edit/context";
import { AddButton, Ed, ItemTools } from "../edit/fields";
import { formatMetric, parseMetric } from "../lib/metric";

const DURATION = 1100;

function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLElement>(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    const parsed = parseMetric(value);
    const el = ref.current;
    if (!parsed || !el || typeof IntersectionObserver === "undefined") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // The real value stays in place until the animation actually starts, so
    // anything that never scrolls or runs frames still reads the true number.
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      setText(formatMetric(parsed, 0));
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / DURATION);
        const eased = 1 - (1 - p) ** 3;
        setText(formatMetric(parsed, parsed.number * eased));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setText(value);
    };
  }, [value]);

  // While animating, screen readers get the final value at once, not every frame.
  // At rest it is plain text, so copying the page doesn't double the number.
  if (text === value) return <b ref={ref}>{value}</b>;
  return (
    <b ref={ref}>
      <span aria-hidden="true">{text}</span>
      <span className="sr-only">{value}</span>
    </b>
  );
}

export function Metrics({ metrics }: { metrics: CV["metrics"] }) {
  const { editing, insert } = useEdit();
  return (
    <section className="key" aria-label="Key results">
      <div className="w">
        {metrics.map((m, i) => (
          <p key={i}>
            {editing ? (
              <b>
                <Ed path={["metrics", i, "value"]} value={m.value} label="Figure" />
              </b>
            ) : (
              <CountUp value={m.value} />
            )}
            <Ed path={["metrics", i, "label"]} value={m.label} label="What the figure measures" />
            <ItemTools path={["metrics", i]} label="key result" count={metrics.length} />
          </p>
        ))}
        {editing && metrics.length < 4 && (
          <AddButton
            label="key result"
            onAdd={() => insert(["metrics"], { value: "10%", label: "What improved" })}
          />
        )}
      </div>
    </section>
  );
}
