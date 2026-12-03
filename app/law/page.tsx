import Link from "next/link";
import { BadgeChips } from "@/components/law/Badges";
import { BADGES, GROUPS, LATER_PARTS, PARTS, topicHref, type Badge, type Group } from "@/data/law/course";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "Business law – Kōwhai" };

const ORDER: Group[] = ["all", "markets"];

export default function LawHome() {
  const first = PARTS[0];
  return (
    <div className={PAGE}>
      <section className="max-w-3xl">
        <div className="text-sm font-semibold uppercase tracking-wider text-kowhai-700">⚖️ Business law</div>
        <h1 className="mt-1 text-4xl font-black tracking-tight sm:text-5xl">What are we required, and allowed, to do?</h1>
        <p className="mt-4 text-lg leading-relaxed text-stone-700">
          The commercial law of a business degree, for New Zealand: how the legal system works, companies and directors, contracts, consumers, employment, safety, civil wrongs, property, intellectual property, privacy and insolvency. Taught through Kōwhai Café&apos;s own situations and the cases that set the rules.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={topicHref(first, first.topics[0])} className="rounded-xl bg-kowhai-400 px-5 py-3 font-bold hover:bg-kowhai-300">Start with Part 1 →</Link>
          <Link href="/law/study" className="rounded-xl bg-white px-5 py-3 font-bold ring-1 ring-stone-300 hover:bg-stone-100">Study</Link>
        </div>
      </section>

      <section aria-labelledby="how" className="mt-12 grid gap-4 md:grid-cols-3">
        <h2 id="how" className="sr-only">How this course works</h2>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="font-bold">🔗 Every rule links to the law</div>
          <p className="mt-1 text-[15px] text-stone-600">Each rule cites its section on legislation.govt.nz, the judgment, or the regulator&apos;s guidance, with a link, so you can read it yourself. The links are checked automatically against the official sites.</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="font-bold">🟢🟡🔴 How certain each rule is</div>
          <ul className="mt-1 space-y-1 text-[15px] text-stone-600">
            {(Object.keys(BADGES) as Badge[]).map((b) => <li key={b}><strong>{BADGES[b].icon} {BADGES[b].label}</strong>: {BADGES[b].means}</li>)}
          </ul>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="font-bold">🧑‍⚖️ Not legal advice</div>
          <p className="mt-1 text-[15px] text-stone-600">This is general information to help you learn. Every topic ends with <strong>when to get a lawyer</strong>. Laws change: check the linked section&apos;s current version before relying on it.</p>
        </div>
      </section>

      {ORDER.map((g) => {
        const built = PARTS.filter((p) => p.group === g);
        const later = LATER_PARTS.filter((p) => p.group === g);
        return (
          <section key={g} aria-labelledby={`group-${g}`} className="mt-12">
            <h2 id={`group-${g}`} className="text-2xl font-bold">{GROUPS[g].icon} {GROUPS[g].title}</h2>
            <p className="mt-1 max-w-3xl text-[15px] text-stone-600">{GROUPS[g].blurb}</p>
            <div className="mt-4 space-y-4">
              {built.map((p) => (
                <div key={p.slug} className="rounded-2xl border border-stone-200 bg-white p-5">
                  <Link href={`/law/${p.slug}`} className="group">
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
