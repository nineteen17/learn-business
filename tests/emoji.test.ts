import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * docs/UI-FIX.md and docs/EMOJI-AUDIT.md: an emoji stays only if it serves a real purpose.
 * Allowed: right / wrong (✓ ✗), the badge dots (🟢 🟡 🔴), the ☕ logo (header only), controls (☰ ✕ ▶ ⏸ ⏩ ⬇ ⬆),
 * ↩ marking a reverse flashcard, ★ Featured, ☐ checklist boxes, ™ and ® in the trade-marks lesson, and ⚠ on the ratio status.
 */
const ALLOWED = new Set(["✓", "✗", "🟢", "🟡", "🔴", "☰", "✕", "▶", "⏸", "⏩", "⬇", "⬆", "↩", "★", "☐", "™", "®", "⚠"]);
const LOGO_FILES = new Set(["components/CourseNav.tsx", "components/SiteFrame.tsx"]);
const EMOJI = /\p{Extended_Pictographic}/gu;

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n).replace(/\\/g, "/");
    return statSync(p).isDirectory() ? files(p) : /\.(ts|tsx)$/.test(n) ? [p] : [];
  });
}

describe("no decorative emojis", () => {
  const all = ["app", "components", "data", "lib"].flatMap(files);

  it.each(all)("%s", (f) => {
    const bad = [...readFileSync(f, "utf8").matchAll(EMOJI)]
      .map((m) => m[0])
      .filter((e) => !ALLOWED.has(e) && !(e === "☕" && LOGO_FILES.has(f)));
    expect(bad).toEqual([]);
  });

  it("⚠ is only the ratio status mark", () => {
    const uses = all.filter((f) => readFileSync(f, "utf8").includes("⚠"));
    expect(uses).toEqual(["components/explore/Tools.tsx"]);
  });
});
