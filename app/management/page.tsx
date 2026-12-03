import Link from "next/link";
import { BadgeChips } from "@/components/management/Badges";
import { BADGES, LATER_PARTS, PARTS, topicHref, type Badge } from "@/data/management/course";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "Management – Kōwhai" };

export default function ManagementHome() {
  const first = PARTS[0];
  return (
    <div className={PAGE}>
      <section className="max-w-3xl">
        <div className="text-sm font-semibold uppercase tracking-wider text-kowhai-700">🧭 Management</div>
        <h1 className="mt-1 text-4xl font-black tracking-tight sm:text-5xl">How do we run it well, day to day?</h1>
        <p className="mt-4 text-lg leading-relaxed text-stone-700">
          Accounting tells you what happened. Management is what you do with it: what each item really costs and what to charge, whether a job is worth taking, whether you beat the budget, how many staff to roster, how much milk to order, and which numbers to watch every week.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={topicHref(first, first.topics[0])} className="rounded-xl bg-kowhai-400 px-5 py-3 font-bold hover:bg-kowhai-300">Start with Part 1 →</Link>
          <Link href="/management/study" className="rounded-xl bg-white px-5 py-3 font-bold ring-1 ring-stone-300 hover:bg-stone-100">Study</Link>
        </div>
      </section>

      <section aria-labelledby="how" className="mt-12 grid gap-4 md:grid-cols-3">
        <h2 id="how" className="sr-only">How this course works</h2>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="font-bold">☕ Kōwhai&apos;s real numbers</div>
          <p className="mt-1 text-[15px] text-stone-600">Kōwhai Café is the running case. Its costs, wages, prices and sales come from the books you built in the Accounting course, and every figure is checked against them. Where a manufacturer teaches a technique better, Kōwhai&apos;s coffee roaster steps in.</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="font-bold">🟢🟡🔴 An evidence badge on every claim</div>
          <ul className="mt-1 space-y-1 text-[15px] text-stone-600">
            {(Object.keys(BADGES) as Badge[]).map((b) => <li key={b}><strong>{BADGES[b].icon} {BADGES[b].label}</strong>: {BADGES[b].means}</li>)}
          </ul>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="font-bold">🧮 Do it yourself</div>
          <p className="mt-1 text-[15px] text-stone-600">Every technique has a tool to try it on Kōwhai&apos;s figures, a &ldquo;Where this technique breaks&rdquo; box, and drills with the working shown. Management advice is full of fads; the badges say which ideas have good evidence behind them.</p>
        </div>
      </section>

      <section aria-labelledby="parts" className="mt-12">
        <h2 id="parts" className="text-2xl font-bold">The course</h2>
        <div className="mt-4 space-y-4">
          {PARTS.map((p) => (
            <div key={p.slug} className="rounded-2xl border border-stone-200 bg-white p-5">
              <Link href={`/management/${p.slug}`} className="group">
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
        </div>
      </section>

      {LATER_PARTS.length > 0 && (
        <section aria-labelledby="later" className="mt-10 rounded-2xl border border-dashed border-stone-300 p-5">
          <h2 id="later" className="text-lg font-bold">On the way</h2>
          <ul className="mt-2 grid gap-3 sm:grid-cols-2">
            {LATER_PARTS.map((p) => (
              <li key={p.n} className="text-[15px]"><span className="font-semibold">Part {p.n} · {p.icon} {p.title}</span><span className="block text-stone-600">{p.blurb}</span></li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
