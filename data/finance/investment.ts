/**
 * Part 2's worked figures for the second site: the sensitivity (tornado) cases, the sales break-even, and the value of waiting a year.
 * All built from siteCashFlows() in kowhai.ts; the ranges and probabilities are assumed and labelled on the pages.
 */
import { npv } from "@/lib/finance/tvm";
import { OWNERS_RATE, SITE, siteCashFlows, type SiteInputs } from "./kowhai";

export const siteNpv = (o: SiteInputs = {}, rate = OWNERS_RATE) => npv(rate, siteCashFlows(o).flows);

/** each input's low and high case for the tornado chart */
export interface Swing { key: string; label: string; low: string; high: string; lowNpv: number; highNpv: number }
export function tornado(salesRange = 0.2): Swing[] {
  const rows: Swing[] = [
    { key: "sales", label: "Sales", low: `−${Math.round(salesRange * 100)}%`, high: `+${Math.round(salesRange * 100)}%`, lowNpv: siteNpv({ salesScale: 1 - salesRange }), highNpv: siteNpv({ salesScale: 1 + salesRange }) },
    { key: "margin", label: "Contribution margin", low: `${Math.round((SITE.ratio - 0.03) * 100)}%`, high: `${Math.round((SITE.ratio + 0.03) * 100)}%`, lowNpv: siteNpv({ ratio: SITE.ratio - 0.03 }), highNpv: siteNpv({ ratio: SITE.ratio + 0.03 }) },
    { key: "fixed", label: "Cash costs (rent, wages…)", low: "+10%", high: "−10%", lowNpv: siteNpv({ fixedCash: SITE.fixedCash * 1.1 }), highNpv: siteNpv({ fixedCash: SITE.fixedCash * 0.9 }) },
    { key: "rate", label: "Required return", low: "14%", high: "10%", lowNpv: siteNpv({}, 0.14), highNpv: siteNpv({}, 0.1) },
    { key: "invest", label: "Fit-out cost", low: "+20%", high: "−20%", lowNpv: siteNpv({ invest: SITE.invest * 1.2 }), highNpv: siteNpv({ invest: SITE.invest * 0.8 }) },
  ];
  return rows.sort((a, b) => Math.abs(b.highNpv - b.lowNpv) - Math.abs(a.highNpv - a.lowNpv));
}

/** the share of forecast sales at which the second site's NPV is zero */
function breakEvenScale() {
  let lo = 0, hi = 1.5;
  for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (siteNpv({ salesScale: m }) > 0) hi = m; else lo = m; }
  return (lo + hi) / 2;
}

/** build now, or wait a year until it's known whether the offices open (50/50: sales 20% above or below the forecast) */
export const WAIT = (() => {
  const good = siteNpv({ salesScale: 1.2 }), bad = siteNpv({ salesScale: 0.8 });
  const buildNow = 0.5 * good + 0.5 * bad;
  // waiting: decide in a year, build only if it's worth it; the same project, one year later, discounted back a year
  const wait = (0.5 * Math.max(good, 0) + 0.5 * Math.max(bad, 0)) / (1 + OWNERS_RATE);
  return { good, bad, buildNow, wait, breakEvenScale: breakEvenScale() };
})();
