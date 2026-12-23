export interface ParsedMetric {
  prefix: string;
  number: number;
  decimals: number;
  suffix: string;
}

/** Splits "~80%" into { prefix: "~", number: 80, suffix: "%" } for count-up animation. */
export function parseMetric(value: string): ParsedMetric | null {
  const match = /^(\D*?)(\d+(?:\.\d+)?)(.*)$/.exec(value);
  if (!match) return null;
  const [, prefix = "", num = "0", suffix = ""] = match;
  return { prefix, number: Number(num), decimals: num.split(".")[1]?.length ?? 0, suffix };
}

export function formatMetric(m: ParsedMetric, n: number): string {
  return `${m.prefix}${n.toFixed(m.decimals)}${m.suffix}`;
}
