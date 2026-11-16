// UK 2026/27 indicative calculators — logic mirrors the approved draft exactly.
export function salary(gross: number) {
  const g = Math.max(0, gross || 0);
  const pa = Math.max(0, 12570 - Math.max(0, (g - 100000) / 2));
  const ti = Math.max(0, g - pa);
  const basic = Math.min(ti, 37700);
  const higher = Math.max(0, Math.min(ti, 125140) - 37700);
  const additional = Math.max(0, ti - 125140);
  const tax = 0.2 * basic + 0.4 * higher + 0.45 * additional;
  const ni = 0.08 * Math.max(0, Math.min(g, 50270) - 12570) + 0.02 * Math.max(0, g - 50270);
  const net = g - tax - ni;
  return { pa, tax, ni, net, monthly: net / 12 };
}

export function sdltNonResidential(price: number) {
  const p = Math.max(0, price || 0);
  const tax = 0.02 * Math.max(0, Math.min(p, 250000) - 150000) + 0.05 * Math.max(0, p - 250000);
  return { tax, effective: p ? (tax / p) * 100 : 0 };
}

export type ResidencyOutcome = "resident" | "nonresident" | "ties";
export function residency(days: number, priorResident: boolean): { outcome: ResidencyOutcome; threshold: number } {
  const threshold = priorResident ? 16 : 46;
  if (days >= 183) return { outcome: "resident", threshold };
  if (days < threshold) return { outcome: "nonresident", threshold };
  return { outcome: "ties", threshold };
}

export const gbp = (n: number) => "£" + Math.round(n).toLocaleString("en-GB");
