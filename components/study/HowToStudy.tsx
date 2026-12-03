import Link from "next/link";
import { PageHeader } from "@/components/learn/bits";
import { LOOP, NOT_COVERED, RULES, STRENGTH, TECHNIQUES, type Strength } from "@/data/study/howToStudy";
import { cx, TEXT } from "@/lib/ui";

/**
 * How to study (docs/STUDY-GUIDE.md, G1): the same page in every course, linked from its Study page and the round's end.
 * The page puts it in the shared frame (lib/ui.ts PAGE). Phone-first and short; the evidence sits behind "Why does this work?" for anyone who wants it.
 */
export function HowToStudy({ course, title }: { course: string; title: string }) {
  const study = `/${course}/study`;
  return (
    <>
      <PageHeader eyebrow={`${title} · Study`} title="How to study">
        One button does the work: <strong>Continue</strong>. This page explains what it does for you, and the research behind it, so you can trust it.
      </PageHeader>

      <div className={cx(TEXT, "space-y-10")}>
        <section aria-labelledby="loop">
          <h2 id="loop" className="text-2xl font-bold">The study loop</h2>
          <ol className="mt-3 space-y-3">
            {LOOP.map((x) => (
              <li key={x.when} className="rounded-2xl border border-stone-200 bg-white p-4">
                <div className="text-sm font-semibold uppercase tracking-wider text-kowhai-700">{x.when}</div>
                <p className="mt-1 text-[16px] leading-relaxed">{x.what}</p>
                <p className="mt-1 text-sm text-stone-500">Why: {x.why}.</p>
              </li>
            ))}
          </ol>
          <Link href={`${study}?go=1`} className="mt-4 inline-block rounded-xl bg-kowhai-400 px-6 py-3 text-lg font-bold text-ink hover:bg-kowhai-300">▶ Continue</Link>
        </section>

        <section aria-labelledby="rules">
          <h2 id="rules" className="text-2xl font-bold">Four rules</h2>
          <ol className="mt-3 list-decimal space-y-3 pl-6 text-[16px] leading-relaxed">
            {RULES.map((r) => <li key={r.rule}><strong>{r.rule}</strong> {r.why}</li>)}
          </ol>
        </section>

        <section aria-labelledby="research">
          <h2 id="research" className="text-2xl font-bold">Why this works</h2>
          <p className="mt-2 text-[16px] leading-relaxed text-stone-700">Each technique has a badge for how strong the evidence is:</p>
          <ul className="mt-2 space-y-1 text-[15px]">
            {(Object.keys(STRENGTH) as Strength[]).map((k) => <li key={k}><strong>{STRENGTH[k].icon} {STRENGTH[k].label}</strong>: {STRENGTH[k].means}.</li>)}
          </ul>
          <div className="mt-4 space-y-3">
            {TECHNIQUES.map((t) => (
              <article key={t.name} className="rounded-2xl border border-stone-200 bg-white p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold">{t.name}</h3>
                  <span className={cx("rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1", STRENGTH[t.strength].cls)}>{STRENGTH[t.strength].icon} {STRENGTH[t.strength].label}</span>
                </div>
                <p className="mt-1 text-[16px] leading-relaxed">{t.what}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-stone-600"><strong className="text-stone-700">Here:</strong> {t.here}</p>
                <details className="mt-2 text-[15px]">
                  <summary className="cursor-pointer text-sm font-semibold text-stone-600 hover:underline">Why does this work?</summary>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed text-stone-700">{t.evidence.map((e) => <li key={e}>{e}</li>)}</ul>
                  <p className="mt-2 text-sm">Sources: {t.sources.map((s, n) => <span key={s.href}>{n > 0 && " · "}<a href={s.href} className="font-semibold text-kowhai-700 underline" target="_blank" rel="noreferrer">{s.label}</a></span>)}</p>
                </details>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="not" className="rounded-2xl bg-stone-100 p-4 text-[15px] leading-relaxed text-stone-700">
          <h2 id="not" className="font-bold">Not covered</h2>
          <p className="mt-1">These weren&apos;t researched for this page, so it makes no claims about them: {NOT_COVERED.join(", ")}.</p>
        </section>

        <p><Link href={study} className="font-semibold text-kowhai-700 underline">← Back to Study</Link></p>
      </div>
    </>
  );
}
