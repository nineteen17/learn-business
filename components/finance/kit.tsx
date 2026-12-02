"use client";

import { Area, money } from "@/components/economics/graph";
import { cx } from "@/lib/ui";

/** small shared pieces for the Finance tools */
export const toggle = (on: boolean) => cx("rounded-lg px-3 py-1.5 text-sm font-semibold ring-1", on ? "bg-stone-800 text-white ring-stone-800" : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100");
export const Box = ({ children }: { children: React.ReactNode }) => <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">{children}</div>;
export const $0 = (n: number) => (n < 0 ? `−${money(-n, 0)}` : money(n, 0));
export const pc = (n: number, dp = 1) => `${(n * 100).toFixed(dp)}%`;
/** a tidy axis: ticks every round step, covering lo..hi */
export function axis(lo: number, hi: number, n = 5) {
  const raw = (hi - lo) / n || 1;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw)!;
  const min = Math.floor(lo / step) * step, max = Math.ceil(hi / step) * step;
  return { min, max, ticks: Array.from({ length: Math.round((max - min) / step) + 1 }, (_, i) => +(min + i * step).toFixed(10)) };
}
export const Bar = ({ x0, x1, y0, y1, fill }: { x0: number; x1: number; y0: number; y1: number; fill: string }) => <Area points={[[x0, y0], [x1, y0], [x1, y1], [x0, y1]]} fill={fill} />;

/** a horizontal gauge with a pass/fail limit marked */
export function Gauge({ label, value, max, limit, fmt, ok, note }: { label: string; value: number; max: number; limit: number; fmt: (n: number) => string; ok: boolean; note: string }) {
  const at = (v: number) => `${Math.max(0, Math.min(100, (v / max) * 100))}%`;
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-[15px]">
        <span className="font-semibold">{label}</span>
        <span className="num"><strong>{fmt(value)}</strong> <span className={cx("ml-1 rounded px-1.5 py-0.5 text-xs font-bold", ok ? "bg-emerald-100 text-emerald-900" : "bg-rose-100 text-rose-900")}>{ok ? "passes" : "fails"}</span></span>
      </div>
      <div className="relative mt-1 h-3 rounded bg-stone-200" aria-hidden>
        <div className={cx("absolute inset-y-0 left-0 rounded", ok ? "bg-emerald-500/70" : "bg-rose-500/70")} style={{ width: at(value) }} />
        <div className="absolute -inset-y-1 border-l-2 border-stone-800" style={{ left: at(limit) }} />
      </div>
      <p className="mt-1 text-xs text-stone-500">{note}</p>
    </div>
  );
}
