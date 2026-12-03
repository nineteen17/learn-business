import Link from "next/link";
import { BadgeChips } from "@/components/finance/Badges";
import { BADGES, HALVES, LATER_PARTS, PARTS, topicHref, type Badge, type Half } from "@/data/finance/course";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "Business finance – Kōwhai" };

const GROUPS: Half[] = ["both", "small", "markets"];

export default function FinanceHome() {
  const first = PARTS[0];
  return (
    <div className={PAGE}>
      <section className="max-w-3xl">
        <div className="text-sm font-semibold uppercase tracking-wider text-kowhai-700">💰 Business finance</div>
        <h1 className="mt-1 text-4xl font-black tracking-tight sm:text-5xl">Where does the money come from, and is it worth spending?</h1>
        <p className="mt-4 text-lg leading-relaxed text-stone-700">
          Accounting tells you what happened; Management tells you how to run the business well. Finance is about money across time: what a loan really costs, whether an investment is worth more than it costs, how to pay for growth, what a business is worth, and how share and bond markets set prices.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={topicHref(first, first.topics[0])} className="rounded-xl bg-kowhai-400 px-5 py-3 font-bold hover:bg-kowhai-300">Start with Part 1 →</Link>
          <Link href="/finance/study" className="rounded-xl bg-white px-5 py-3 font-bold ring-1 ring-stone-300 hover:bg-stone-100">Study</Link>
        </div>
      </section>

      <section aria-labelledby="how" className="mt-12 grid gap-4 md:grid-cols-3">
        <h2 id="how" className="sr-only">How this course works</h2>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="font-bold">🧭 Two halves, one set of tools</div>
          <p className="mt-1 text-[15px] text-stone-600">
            <strong>If you run a small business, Parts 1–7 are what you need.</strong> Parts 8–11 are the corporate finance and investing half of a degree: bonds, shares, portfolios, capital structure and derivatives. Both halves start from the same foundations.
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="font-bold">🟢🟡🔴 An evidence badge on every claim</div>
          <ul className="mt-1 space-y-1 text-[15px] text-stone-600">
            {(Object.keys(BADGES) as Badge[]).map((b) => <li key={b}><strong>{BADGES[b].icon} {BADGES[b].label}</strong>: {BADGES[b].means}</li>)}
          </ul>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="font-bold">☕ Kōwhai&apos;s real loan, and one big decision</div>
          <p className="mt-1 text-[15px] text-stone-600">Kōwhai&apos;s $50,000 loan, its term deposit and its cash come from the books. One decision runs through the small-business half: whether a second site is worth $150,000, how to pay for it, and in the end what the café is worth.</p>
        </div>
      </section>

      {GROUPS.map((g) => {
        const built = PARTS.filter((p) => p.half === g);
        const later = LATER_PARTS.filter((p) => p.half === g);
        return (
          <section key={g} aria-labelledby={`group-${g}`} className="mt-12">
            <h2 id={`group-${g}`} className="text-2xl font-bold">{HALVES[g].icon} {HALVES[g].title}</h2>
            <p className="mt-1 max-w-3xl text-[15px] text-stone-600">{HALVES[g].blurb}</p>
            <div className="mt-4 space-y-4">
              {built.map((p) => (
                <div key={p.slug} className="rounded-2xl border border-stone-200 bg-white p-5">
                  <Link href={`/finance/${p.slug}`} className="group">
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
              {later.length > 0 && (
                <ul className="grid gap-3 rounded-2xl border border-dashed border-stone-300 p-5 sm:grid-cols-2">
                  {later.map((p) => (
                    <li key={p.n} className="text-[15px]">
                      <span className="font-semibold">Part {p.n} · {p.icon} {p.title}</span> <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">on the way</span>
                      <span className="block text-stone-600">{p.blurb}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
