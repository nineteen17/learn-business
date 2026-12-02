"use client";

/**
 * The Economics course's graph engine: an SVG with axes, curves, shaded areas, guide lines,
 * labelled points and draggable handles. Each interactive (the market sandbox, elasticity, cost curves) is built from these.
 *
 * Phone-friendly: the SVG scales to its box, handles have a large touch target, and every handle
 * also moves with the arrow keys. Colours are a colour-blind-checked set; every line also has a text label.
 */
import { createContext, useContext, useId, useRef, type ReactNode, type KeyboardEvent, type PointerEvent } from "react";

export const INK = {
  demand: "#0284c7", // sky-600
  supply: "#d97706", // amber-600
  third: "#7c3aed", // violet-600
  muted: "#a8a29e", // stone-400
  text: "#44403c", // stone-700
};
export const FILL = {
  consumer: "rgba(14,165,233,0.22)",
  producer: "rgba(245,158,11,0.25)",
  tax: "rgba(124,58,237,0.20)",
  loss: "rgba(225,29,72,0.28)",
  profit: "rgba(16,185,129,0.25)",
};

interface Axis { min: number; max: number; label: string; ticks: number[]; fmt?: (n: number) => string }
interface Ctx { sx: (x: number) => number; sy: (y: number) => number; x: Axis; y: Axis; svg: React.RefObject<SVGSVGElement | null> }
const G = createContext<Ctx | null>(null);
const useG = () => useContext(G)!;

const W = 600, H = 400, ML = 62, MR = 20, MT = 14, MB = 48;

/** the frame: axes, tick labels and gridlines; children draw in data units */
export function Graph({ x, y, title, children, desc }: { x: Axis; y: Axis; title: string; desc?: string; children: ReactNode }) {
  const svg = useRef<SVGSVGElement>(null);
  const clip = `plot${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const sx = (v: number) => ML + ((v - x.min) / (x.max - x.min)) * (W - ML - MR);
  const sy = (v: number) => H - MB - ((v - y.min) / (y.max - y.min)) * (H - MT - MB);
  const fx = x.fmt ?? String, fy = y.fmt ?? String;
  return (
    <svg ref={svg} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} className="h-auto w-full select-none overflow-visible rounded-xl bg-white">
      <title>{title}</title>
      {desc && <desc>{desc}</desc>}
      <defs>
        <clipPath id={clip}><rect x={ML} y={MT} width={W - ML - MR} height={H - MT - MB} /></clipPath>
      </defs>
      {y.ticks.map((t) => <line key={`gy${t}`} x1={ML} x2={W - MR} y1={sy(t)} y2={sy(t)} stroke="#f5f5f4" strokeWidth={1} />)}
      {x.ticks.map((t) => <line key={`gx${t}`} y1={MT} y2={H - MB} x1={sx(t)} x2={sx(t)} stroke="#f5f5f4" strokeWidth={1} />)}
      <line x1={ML} x2={W - MR} y1={H - MB} y2={H - MB} stroke={INK.muted} strokeWidth={1.5} />
      <line x1={ML} x2={ML} y1={MT} y2={H - MB} stroke={INK.muted} strokeWidth={1.5} />
      {x.ticks.map((t) => <text key={`tx${t}`} x={sx(t)} y={H - MB + 18} textAnchor="middle" fontSize={13} fill={INK.text} className="num">{fx(t)}</text>)}
      {y.ticks.map((t) => <text key={`ty${t}`} x={ML - 8} y={sy(t) + 4} textAnchor="end" fontSize={13} fill={INK.text} className="num">{fy(t)}</text>)}
      <text x={(ML + W - MR) / 2} y={H - 8} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.text}>{x.label}</text>
      <text x={16} y={(MT + H - MB) / 2} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.text} transform={`rotate(-90 16 ${(MT + H - MB) / 2})`}>{y.label}</text>
      <G.Provider value={{ sx, sy, x, y, svg }}>
        <g clipPath={`url(#${clip})`}>{children}</g>
      </G.Provider>
    </svg>
  );
}

/** a curve y = f(x), drawn over [from, to] */
export function Curve({ f, from, to, color, label, labelAt, dashed, width = 2.5 }: { f: (x: number) => number; from?: number; to?: number; color: string; label?: string; labelAt?: number; dashed?: boolean; width?: number }) {
  const { sx, sy, x } = useG();
  const a = from ?? x.min, b = to ?? x.max;
  const n = 80;
  const pts = Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n).map((v) => [v, f(v)] as const).filter(([, y]) => Number.isFinite(y));
  const d = pts.map(([px, py], i) => `${i ? "L" : "M"}${sx(px).toFixed(1)},${sy(py).toFixed(1)}`).join("");
  const lx = labelAt ?? b - (b - a) * 0.04;
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dashed ? "7 6" : undefined} />
      {/* near the right edge the label sits to the left of its point, so it isn't cut off */}
      {label && (lx > x.min + 0.8 * (x.max - x.min)
        ? <Tag x={lx} y={f(lx)} color={color} anchor="end" dx={-6}>{label}</Tag>
        : <Tag x={lx} y={f(lx)} color={color}>{label}</Tag>)}
    </g>
  );
}

/** a line through points given in data units (for curves that aren't y = f(x), such as a frontier traced by a weight) */
export function Path({ points, color, dashed, width = 2.5 }: { points: [number, number][]; color: string; dashed?: boolean; width?: number }) {
  const { sx, sy } = useG();
  if (points.length < 2) return null;
  const d = points.map(([px, py], i) => `${i ? "L" : "M"}${sx(px).toFixed(1)},${sy(py).toFixed(1)}`).join("");
  return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dashed ? "7 6" : undefined} />;
}

/** a text tag at a point, with a white halo so it reads over lines */
export function Tag({ x, y, children, color = INK.text, dx = 6, dy = -8, anchor = "start" }: { x: number; y: number; children: ReactNode; color?: string; dx?: number; dy?: number; anchor?: "start" | "middle" | "end" }) {
  const { sx, sy } = useG();
  return (
    <text x={sx(x) + dx} y={sy(y) + dy} fontSize={14} fontWeight={700} fill={color} textAnchor={anchor} paintOrder="stroke" stroke="white" strokeWidth={4} strokeLinejoin="round">{children}</text>
  );
}

/** a shaded polygon, in data units */
export function Area({ points, fill }: { points: [number, number][]; fill: string }) {
  const { sx, sy } = useG();
  if (points.length < 3) return null;
  return <polygon points={points.map(([x, y]) => `${sx(x)},${sy(y)}`).join(" ")} fill={fill} stroke="white" strokeWidth={1} />;
}

/** dashed lines from a point down to the x axis and across to the y axis */
export function Guides({ x, y, color = INK.muted }: { x: number; y: number; color?: string }) {
  const { sx, sy, x: X, y: Y } = useG();
  return (
    <g stroke={color} strokeWidth={1.25} strokeDasharray="4 4">
      <line x1={sx(x)} x2={sx(x)} y1={sy(y)} y2={sy(Y.min)} />
      <line x1={sx(X.min)} x2={sx(x)} y1={sy(y)} y2={sy(y)} />
    </g>
  );
}

/** a horizontal line across the plot (a price, a ceiling) */
export function HLine({ y, color, label, dashed = true }: { y: number; color: string; label?: string; dashed?: boolean }) {
  const { sx, sy, x } = useG();
  return (
    <g>
      <line x1={sx(x.min)} x2={sx(x.max)} y1={sy(y)} y2={sy(y)} stroke={color} strokeWidth={2} strokeDasharray={dashed ? "8 5" : undefined} />
      {label && <Tag x={x.max} y={y} color={color} anchor="end" dx={-4}>{label}</Tag>}
    </g>
  );
}

/** a vertical line up the plot (a threshold, a quantity) */
export function VLine({ x, color, label, dashed = true }: { x: number; color: string; label?: string; dashed?: boolean }) {
  const { sx, sy, y } = useG();
  return (
    <g>
      <line x1={sx(x)} x2={sx(x)} y1={sy(y.min)} y2={sy(y.max)} stroke={color} strokeWidth={2} strokeDasharray={dashed ? "8 5" : undefined} />
      {label && <Tag x={x} y={y.max} color={color} dy={18}>{label}</Tag>}
    </g>
  );
}

export function Dot({ x, y, color = INK.text, label, r = 5.5 }: { x: number; y: number; color?: string; label?: string; r?: number }) {
  const { sx, sy } = useG();
  return (
    <g>
      <circle cx={sx(x)} cy={sy(y)} r={r} fill={color} stroke="white" strokeWidth={2} />
      {label && <Tag x={x} y={y} dx={9} dy={-9}>{label}</Tag>}
    </g>
  );
}

/**
 * A draggable handle. `axis` limits it to sliding along x or y; onMove gets the new value(s) in data units.
 * Arrow keys move it by `step` (shift: ten steps).
 */
export function Handle({ x, y, onMove, axis = "both", color = INK.text, label, step = 1 }: {
  x: number; y: number; onMove: (x: number, y: number) => void; axis?: "x" | "y" | "both"; color?: string; label: string; step?: number;
}) {
  const { sx, sy, x: X, y: Y, svg } = useG();
  const toData = (e: PointerEvent) => {
    const el = svg.current;
    if (!el) return null;
    const pt = el.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const m = el.getScreenCTM();
    if (!m) return null;
    const p = pt.matrixTransform(m.inverse());
    const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
    return {
      x: clamp(X.min + ((p.x - ML) / (W - ML - MR)) * (X.max - X.min), X.min, X.max),
      y: clamp(Y.min + ((H - MB - p.y) / (H - MT - MB)) * (Y.max - Y.min), Y.min, Y.max),
    };
  };
  const move = (e: PointerEvent<SVGGElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const d = toData(e);
    if (d) onMove(axis === "y" ? x : d.x, axis === "x" ? y : d.y);
  };
  const key = (e: KeyboardEvent) => {
    const s = e.shiftKey ? step * 10 : step;
    const k = e.key;
    let nx = x, ny = y;
    if (axis !== "y" && (k === "ArrowRight" || k === "ArrowLeft")) nx += k === "ArrowRight" ? s : -s;
    else if (axis !== "x" && (k === "ArrowUp" || k === "ArrowDown")) ny += k === "ArrowUp" ? s : -s;
    else if (axis === "y" && (k === "ArrowRight" || k === "ArrowLeft")) ny += k === "ArrowRight" ? s : -s;
    else if (axis === "x" && (k === "ArrowUp" || k === "ArrowDown")) nx += k === "ArrowUp" ? s : -s;
    else return;
    e.preventDefault();
    onMove(Math.min(X.max, Math.max(X.min, nx)), Math.min(Y.max, Math.max(Y.min, ny)));
  };
  return (
    <g role="slider" tabIndex={0} aria-label={label} aria-valuenow={axis === "y" ? y : x} aria-valuemin={axis === "y" ? Y.min : X.min} aria-valuemax={axis === "y" ? Y.max : X.max}
      onKeyDown={key}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); e.preventDefault(); }}
      onPointerMove={move}
      onPointerUp={(e) => e.currentTarget.releasePointerCapture(e.pointerId)}
      className="cursor-grab outline-none focus-visible:[&>circle:last-child]:stroke-ink active:cursor-grabbing"
      style={{ touchAction: "none" }}>
      <circle cx={sx(x)} cy={sy(y)} r={22} fill="transparent" />
      <circle cx={sx(x)} cy={sy(y)} r={9} fill="white" stroke={color} strokeWidth={3.5} />
    </g>
  );
}

/** a labelled range slider under a graph */
export function Slider({ label, value, min, max, step, onChange, fmt = String, hint }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; fmt?: (n: number) => string; hint?: string }) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3 text-sm font-semibold">
        <span>{label}</span>
        <span className="num text-base">{fmt(value)}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-1 w-full accent-kowhai-500" />
      {hint && <span className="block text-xs text-stone-500">{hint}</span>}
    </label>
  );
}

/** a line of the "what the graph shows" key, with the colour sample beside the words */
export function Key({ color, fill, children }: { color?: string; fill?: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <span aria-hidden className="mt-1.5 inline-block h-3 w-5 shrink-0 rounded-sm" style={fill ? { background: fill } : { borderTop: `3px solid ${color}`, marginTop: 10, height: 0 }} />
      <span>{children}</span>
    </li>
  );
}

export const money = (n: number, dp = 2) => `$${n.toLocaleString("en-NZ", { minimumFractionDigits: dp, maximumFractionDigits: dp })}`;
export const whole = (n: number) => Math.round(n).toLocaleString("en-NZ");
