import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageSkeleton } from "@/components/learn/PageSkeleton";
import { PageHeader } from "@/components/learn/bits";
import { RichText } from "@/components/learn/RichText";
import { ToolGuide } from "@/components/learn/ToolGuide";
import { SectionNav } from "@/components/learn/SectionNav";
import { ClaimCard, ConsensusPanel } from "@/components/economics/Badges";
import { TopicInteractive } from "@/components/economics/TopicInteractive";
import { ALL_TOPICS, BADGES, PARTS, findTopic, partOf, topicHref, type Badge, type Interactive } from "@/data/economics/course";
import { ECON_GLOSSARY, ECON_TERM_MAP } from "@/data/economics/glossary";
import { ECON_DRILLS, ECON_DRILL_MAP } from "@/data/economics/drills";
import { MarkReady } from "@/components/study/MarkReady";
import { readyIds } from "@/lib/study/keys";
import { PAGE } from "@/lib/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_TOPICS.map(({ part, topic }) => ({ part: part.slug, topic: topic.slug }));
}

export async function generateMetadata({ params }: PageProps<"/economics/[part]/[topic]">): Promise<Metadata> {
  const { part, topic } = await params;
  return { title: `${findTopic(part, topic)?.title ?? "Economics"} – Kōwhai Economics` };
}

/** what each interactive shows, and the words it uses (each opens its glossary entry) */
const GUIDES: Record<Exclude<Interactive, "badges">, { what: string; terms: string[] }> = {
  "sandbox-demand": { what: "Demand for flat whites in a small town: how many cups a day people would buy at each price.", terms: ["demand", "quantity-demanded", "change-in-demand"] },
  "sandbox-supply": { what: "Supply of flat whites in a small town: how many cups a day the cafés would make at each price.", terms: ["supply", "quantity-supplied", "change-in-supply"] },
  "sandbox-equilibrium": { what: "The flat white market with both curves. Where they cross (E) is the price and quantity the market settles at.", terms: ["equilibrium", "shortage", "excess-supply"] },
  "sandbox-surplus": { what: "The gains from trade in the flat white market, as shaded areas in dollars a day.", terms: ["consumer-surplus", "producer-surplus", "gains-from-trade"] },
  "sandbox-tax": { what: "A tax on every cup: the new prices buyers pay and cafés keep, the tax collected, and what's lost.", terms: ["tax-incidence", "deadweight-loss", "consumer-surplus"] },
  "sandbox-control": { what: "A legal maximum (ceiling) or minimum (floor) price for flat whites, and what it does to the market.", terms: ["price-ceiling", "price-floor", "deadweight-loss"] },
  elasticity: { what: "Two of Kōwhai's drinks with different demand. Left: how many sell at each price, with revenue as a box. Right: revenue at each price.", terms: ["price-elasticity", "elastic", "inelastic"] },
  costs: { what: "Kōwhai's cost per coffee at each number of coffees a day: fixed costs from its books, variable costs from a model.", terms: ["fixed-cost", "variable-cost", "average-total-cost", "marginal-cost"] },
  profit: { what: "Kōwhai's coffee demand and costs together: the profit at each output, and the table that finds the best one.", terms: ["marginal-revenue", "marginal-cost", "mr-equals-mc"] },
  "marginal-hour": { what: "What each hour after 2pm adds to Kōwhai's profit, one hour at a time.", terms: ["marginal", "opportunity-cost", "sunk-cost"] },
  baristas: { what: "How many coffees an hour Kōwhai makes with one to six baristas sharing one machine, and what each extra barista adds.", terms: ["marginal-product", "diminishing-returns", "short-run"] },
  lemons: { what: "A market for second-hand espresso machines where only sellers know each machine's quality, round by round.", terms: ["adverse-selection", "asymmetric-information", "signalling"] },
  monopoly: { what: "Coffee at a ski field: one café compared with many, with buyers' surplus, profit and the deadweight loss shaded.", terms: ["monopoly", "marginal-revenue", "deadweight-loss"] },
  game: { what: "Two cafés on the same street each choosing full price or a discount: their profits for each pair of choices, played once or week after week.", terms: ["payoff-matrix", "dominant-strategy", "prisoners-dilemma", "tacit-collusion"] },
  labour: { what: "The market for baristas in a town: what employers would pay for each extra barista (demand), and the wage needed to attract each one (supply).", terms: ["labour-demand", "labour-supply", "value-of-marginal-product"] },
  "minimum-wage": { what: "The same barista market with a minimum wage, under two models: many competing employers, or one big employer with power over wages.", terms: ["minimum-wage", "monopsony", "marginal-cost-of-labour"] },
  externality: { what: "A dye works upstream of a swimming spot: the works' own costs, the full cost including the harm downstream, and the deadweight loss.", terms: ["externality", "negative-externality", "social-cost"] },
  "pollution-fix": { what: "The same dye works, with a tax per batch or a cap with permits to trade, and what each does to output and the deadweight loss.", terms: ["pigouvian-tax", "cap-and-trade", "externality"] },
  "public-goods": { what: "Four cafés each deciding how much to put into a shared street fund, week by week, with or without fines for free-riders.", terms: ["public-good", "free-rider-problem", "tragedy-of-the-commons"] },
  "ad-as": { what: "The whole economy as aggregate demand and short-run aggregate supply: add a demand shock or a cost shock and see output and prices, in the short run and the long run.", terms: ["aggregate-demand", "aggregate-supply", "potential-output", "stagflation"] },
  "central-bank": { what: "You run the central bank: inflation has jumped to 5%, and each year you set the policy rate to bring it back to 2%, watching inflation and the output gap.", terms: ["real-interest-rate", "output-gap", "phillips-curve", "inflation-expectations"] },
  "money-creation": { what: "Kōwhai's loan as T-accounts for the bank and the café: money created when the loan is made, moved when it's spent, destroyed when it's repaid.", terms: ["bank-money", "base-money", "reserves", "money-multiplier"] },
  "exchange-rate": { what: "Move the New Zealand dollar against the US dollar and see what imported coffee beans cost a roaster, and the beans in each cup.", terms: ["exchange-rate", "purchasing-power-parity"] },
  lenses: { what: "One event (the 2008 crisis, the 2021–23 inflation, or a minimum wage rise) through the eyes of each school: why it happened and what to do, side by side, with what most of them agree on.", terms: ["steel-man", "mainstream-economics", "heterodox-economics"] },
  tariff: { what: "A country that imports bikes at the world price, and what a tariff does to prices, imports and who gains or loses.", terms: ["tariff", "deadweight-loss", "comparative-advantage"] },
};

export default function Page({ params }: PageProps<"/economics/[part]/[topic]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/economics/[part]/[topic]">["params"] }) {
  const { part: ps, topic: ts } = await params;
  const part = partOf(ps);
  const topic = findTopic(ps, ts);
  if (!part || !topic) notFound();
  const i = part.topics.indexOf(topic);
  const all = ALL_TOPICS.findIndex((x) => x.topic === topic);
  const prev = ALL_TOPICS[all - 1];
  const next = ALL_TOPICS[all + 1];
  const guide = topic.interactive && topic.interactive !== "badges" ? GUIDES[topic.interactive] : null;

  return (
    <div className={PAGE}>
      <SectionNav
        ariaLabel={`Part ${part.n} topics`}
        overview={{ href: `/economics/${part.slug}`, label: `Part ${part.n}` }}
        current={i}
        items={part.topics.map((t, k) => ({ href: topicHref(part, t), n: k + 1, label: t.title.split(":")[0], title: t.title }))}
      />
      <PageHeader eyebrow={`Part ${part.n} · ${part.title}`} title={`${topic.title}`}>{topic.blurb}</PageHeader>
      <MarkReady course="economics" ids={readyIds(topicHref(part, topic), ECON_GLOSSARY, ECON_DRILLS, topic.drills)} />

      <div className="space-y-8">
        <ConsensusPanel topic={topic} />

        <section aria-labelledby="idea" className="max-w-3xl">
          <h2 id="idea" className="mb-2 text-2xl font-bold">The idea</h2>
          <div className="prose-learn text-[17px] leading-relaxed"><RichText text={topic.idea} /></div>
        </section>

        {topic.taughtIn && (
          <section aria-labelledby="consensus" className="max-w-3xl rounded-2xl border-l-4 border-emerald-300 bg-emerald-50 px-5 py-4">
            <h2 id="consensus" className="font-bold">Now in the consensus, and taught in full</h2>
            <ul className="mt-2 space-y-2 text-[16px] leading-relaxed">
              {topic.taughtIn.map((c) => {
                const [p, t] = c.at.split("/");
                const found = ALL_TOPICS.find((x) => x.part.slug === p && x.topic.slug === t)!;
                return <li key={c.at + c.idea}>{c.idea} <Link href={topicHref(found.part, found.topic)} className="mt-0.5 block font-semibold text-kowhai-700 underline">Part {found.part.n}: {found.topic.title} →</Link></li>;
              })}
            </ul>
          </section>
        )}

        <section aria-labelledby="example" className="max-w-3xl rounded-2xl border border-stone-200 bg-white p-5">
          <h2 id="example" className="text-xs font-semibold uppercase tracking-wider text-sky-700">{topic.example.cafe ? "At Kōwhai Café" : "Worked example"}</h2>
          <div className="mt-1 text-lg font-bold">{topic.example.title}</div>
          <div className="prose-learn mt-2 text-[16px] leading-relaxed"><RichText text={topic.example.text} /></div>
        </section>

        {guide && topic.interactive !== "badges" && topic.interactive && (
          <section aria-labelledby="try" className="space-y-3">
            <h2 id="try" className="text-2xl font-bold">Try it</h2>
            <ToolGuide
              what={guide.what}
              steps={(topic.tryThis ?? []).map((s) => <RichText key={s} text={s} inlineOnly />)}
              terms={guide.terms.map((k) => ({ k, says: ECON_TERM_MAP[k].short }))}
            />
            <TopicInteractive kind={topic.interactive} />
          </section>
        )}

        {topic.interactive === "badges" && <AllClaims />}

        <section aria-labelledby="breaks" className="max-w-3xl rounded-2xl border-l-4 border-violet-300 bg-violet-50 px-5 py-4">
          <h2 id="breaks" className="font-bold">{topic.breaksTitle ?? "Where this model breaks"}</h2>
          <div className="prose-learn mt-1 text-[16px] leading-relaxed"><RichText text={topic.breaks} /></div>
        </section>

        <section aria-labelledby="mistakes" className="max-w-3xl rounded-2xl border-l-4 border-rose-300 bg-rose-50 px-5 py-4">
          <h2 id="mistakes" className="font-bold">Common mistakes</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[16px] leading-relaxed">{topic.mistakes.map((m) => <li key={m}><RichText text={m} inlineOnly /></li>)}</ul>
        </section>

        <section aria-labelledby="practise" className="rounded-2xl bg-kowhai-50 p-5 ring-1 ring-kowhai-200">
          <h2 id="practise" className="font-bold">Practise this</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {topic.drills.map((k) => (
              <Link key={k} href={`/economics/study?drill=${k}`} className="rounded-lg bg-white px-3 py-2 text-sm font-semibold ring-1 ring-kowhai-300 hover:bg-kowhai-100">
                {ECON_DRILL_MAP[k].title} →
              </Link>
            ))}
            <Link href={`/economics/study?part=${part.n}`} className="rounded-lg px-3 py-2 text-sm font-semibold text-kowhai-800 underline">Flashcards for Part {part.n}</Link>
          </div>
        </section>
      </div>

      <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-stone-200 pt-6">
        {prev ? <Link href={topicHref(prev.part, prev.topic)} className="rounded-xl border border-stone-300 px-4 py-3 text-sm hover:bg-white">← {prev.topic.title}</Link> : <span />}
        {next ? (
          <Link href={topicHref(next.part, next.topic)} className="rounded-xl bg-kowhai-400 px-4 py-3 text-sm font-bold hover:bg-kowhai-300">Next: {next.topic.title} →</Link>
        ) : (
          <Link href="/economics/study" className="rounded-xl bg-kowhai-400 px-4 py-3 text-sm font-bold hover:bg-kowhai-300">Practise all of Parts 1–{PARTS.length} →</Link>
        )}
      </div>
    </div>
  );
}

/** every claim in the course so far, grouped by badge */
function AllClaims() {
  const claims = ALL_TOPICS.flatMap(({ part, topic }) => topic.claims.map((c) => ({ c, part, topic })));
  return (
    <section aria-labelledby="all-claims" className="space-y-4">
      <h2 id="all-claims" className="text-2xl font-bold">Every badge in Parts 1–{PARTS.length}</h2>
      {(["settled", "mostly", "contested"] as Badge[]).map((b) => {
        const xs = claims.filter((x) => x.c.badge === b);
        return (
          <div key={b}>
            <h3 className="font-bold">{BADGES[b].icon} {BADGES[b].label} <span className="font-normal text-stone-500">({xs.length})</span></h3>
            {xs.length ? (
              <ul className="mt-2 grid gap-2 md:grid-cols-2">
                {xs.map(({ c, part, topic }) => (
                  <ClaimCard key={c.claim} claim={c} footer={<Link href={topicHref(part, topic)} className="mt-1.5 inline-block text-xs font-semibold text-kowhai-800 underline">From: {topic.title}</Link>} />
                ))}
              </ul>
            ) : <p className="mt-1 text-sm text-stone-500">None yet: the contested topics (the minimum wage, the size of the government spending multiplier, government debt) come in Parts 6 and 7.</p>}
          </div>
        );
      })}
    </section>
  );
}
