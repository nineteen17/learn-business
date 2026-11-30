import Link from "next/link";
import { BadgeChips } from "@/components/economics/Badges";
import { BADGES, LATER_PARTS, PARTS, topicHref, type Badge } from "@/data/economics/course";

export const metadata = { title: "Economics for business – Kōwhai" };

export default function EconomicsHome() {
  const first = PARTS[0];
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <section className="max-w-3xl">
        <div className="text-sm font-semibold uppercase tracking-wider text-kowhai-700">🔬 Economics for business</div>
        <h1 className="mt-1 text-4xl font-black tracking-tight sm:text-5xl">Why do markets, prices and the economy behave as they do?</h1>
        <p className="mt-4 text-lg leading-relaxed text-stone-700">
          Accounting tells you what happened. Economics tells you <strong>why</strong>: why a price rise loses some customers but not others, why the cost of each coffee falls and then rises, why café profits attract new cafés, and (in later Parts) why interest rates rise with inflation and why recessions happen.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={topicHref(first, first.topics[0])} className="rounded-xl bg-kowhai-400 px-5 py-3 font-bold hover:bg-kowhai-300">Start with Part 1 →</Link>
          <Link href="/economics/study" className="rounded-xl bg-white px-5 py-3 font-bold ring-1 ring-stone-300 hover:bg-stone-100">Study</Link>
        </div>
      </section>

      <section aria-labelledby="how" className="mt-12 grid gap-4 md:grid-cols-3">
        <h2 id="how" className="sr-only">How this course works</h2>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="font-bold">📘 The mainstream, in depth</div>
          <p className="mt-1 text-[15px] text-stone-600">The economics that textbooks, central banks and most economists use, explained without calculus: algebra, graphs, tables and sliders. Other schools of thought get a fair page each in Part 8, and their ideas that are now in the mainstream are taught in full where they belong.</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="font-bold">🟢🟡🔴 A badge on every claim</div>
          <ul className="mt-1 space-y-1 text-[15px] text-stone-600">
            {(Object.keys(BADGES) as Badge[]).map((b) => <li key={b}><strong>{BADGES[b].icon} {BADGES[b].label}</strong>: {BADGES[b].means}</li>)}
          </ul>
          <Link href="/economics/thinking/consensus-badges" className="mt-2 inline-block text-sm font-semibold text-kowhai-700 underline">Where the badges come from</Link>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="font-bold">🧩 Models, with their limits</div>
          <p className="mt-1 text-[15px] text-stone-600">Every model has an interactive version to play with and a &ldquo;Where this model breaks&rdquo; box. Kōwhai Café is the example where it genuinely helps (costs, prices, staffing); elsewhere the best example wins.</p>
        </div>
      </section>

      <section aria-labelledby="parts" className="mt-12">
        <h2 id="parts" className="text-2xl font-bold">The course</h2>
        <div className="mt-4 space-y-4">
          {PARTS.map((p) => (
            <div key={p.slug} className="rounded-2xl border border-stone-200 bg-white p-5">
              <Link href={`/economics/${p.slug}`} className="group">
                <div className="text-xs font-semibold uppercase tracking-wider text-stone-500">Part {p.n}</div>
                <div className="text-xl font-bold group-hover:underline">{p.icon} {p.title}</div>
              </Link>
              <p className="text-[15px] text-stone-600">{p.blurb}</p>
              <ol className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                {p.topics.map((t, i) => (
                  <li key={t.slug} className="flex flex-wrap items-baseline gap-x-2 text-[15px]">
                    <Link href={topicHref(p, t)} className="hover:underline"><span className="num mr-1 text-stone-400">{i + 1}.</span>{t.title}</Link>
                    <BadgeChips topic={t} className="hidden sm:inline-flex [&>span]:px-1.5 [&>span]:py-0 [&>span]:text-[11px]" />
                  </li>
                ))}
              </ol>
            </div>
          ))}
          <div className="rounded-2xl border border-dashed border-stone-300 p-5">
            <div className="font-bold">On the way</div>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {LATER_PARTS.map((p) => (
                <li key={p.n} className="text-[15px] text-stone-600"><strong className="text-stone-800">Part {p.n} · {p.icon} {p.title}</strong>: {p.blurb}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
