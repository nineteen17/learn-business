import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageSkeleton } from "@/components/learn/PageSkeleton";
import { PageHeader } from "@/components/learn/bits";
import { RichText } from "@/components/learn/RichText";
import { ToolGuide } from "@/components/learn/ToolGuide";
import { SectionNav } from "@/components/learn/SectionNav";
import { EvidencePanel } from "@/components/management/Badges";
import { TopicInteractive } from "@/components/management/TopicInteractive";
import { ALL_TOPICS, LATER_PARTS, PARTS, findTopic, partOf, topicHref, type Interactive } from "@/data/management/course";
import { MGMT_GLOSSARY, MGMT_TERM_MAP } from "@/data/management/glossary";
import { MGMT_DRILLS, MGMT_DRILL_MAP } from "@/data/management/drills";
import { MarkReady } from "@/components/study/MarkReady";
import { readyIds } from "@/lib/study/keys";
import { PAGE } from "@/lib/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_TOPICS.map(({ part, topic }) => ({ part: part.slug, topic: topic.slug }));
}

export async function generateMetadata({ params }: PageProps<"/management/[part]/[topic]">): Promise<Metadata> {
  const { part, topic } = await params;
  return { title: `${findTopic(part, topic)?.title ?? "Management"} – Kōwhai Management` };
}

/** what each tool shows, and the words it uses (each opens its glossary entry) */
const GUIDES: Record<Interactive, { what: string; terms: string[] }> = {
  "cost-sorter": { what: "Ten of Kōwhai's real costs. Sort each by what happens to it when the café gets busier, then check your answers.", terms: ["mixed-cost", "stepped-cost", "relevant-range"] },
  "high-low": { what: "Each month of Kōwhai's year 1: café sales against what Mia's and Leo's pay runs cost. The line through the busiest and quietest months splits the cost into a fixed part and a part that rises with sales.", terms: ["high-low-method", "mixed-cost", "regression"] },
  contribution: { what: "Kōwhai's year 1 profit and loss, laid out two ways, with a slider to move sales up or down.", terms: ["contribution", "contribution-margin-ratio", "contribution-format"] },
  relevant: { what: "A Saturday catering job offered to Kōwhai, and the costs around it. Mark which ones change if Kōwhai says yes.", terms: ["relevant-cost", "committed-cost", "avoidable-cost"] },
  recipe: { what: "The recipe card for any item on Kōwhai's menu: each ingredient's quantity and price, the waste allowance, the takeaway packaging, and the food cost % and contribution.", terms: ["recipe-card", "food-cost-percentage", "waste-allowance", "contribution"] },
  abc: { what: "Southern Roasters' two coffees costed per kilo, with its overheads shared by one rate per kilo or by activity.", terms: ["overhead-rate", "activity-based-costing", "cost-driver"] },
  "job-quote": { what: "Kōwhai's breakfast for Tūī Consulting, rebuilt as a job cost sheet: food, labour, delivery and overhead, plus a markup.", terms: ["job-costing", "markup", "margin"] },
  pricing: { what: "A new iced latte: how much contribution it earns a day at each price, and where three pricing methods land.", terms: ["cost-plus-pricing", "competitor-based-pricing", "value-based-pricing"] },
  "menu-matrix": { what: "Every item on Kōwhai's menu: how many sell a day (across) and the contribution each earns (up), sorted into the four groups.", terms: ["menu-engineering", "menu-matrix", "contribution"] },
  discount: { what: "How much more must sell for a discount to earn the same contribution, at any margin.", terms: ["price-promotion", "contribution-margin-ratio"] },
  commission: { what: "A menu item sold at the counter and through a delivery app, side by side: what each sale leaves Kōwhai.", terms: ["commission", "contribution"] },
  cvp: { what: "Kōwhai's year on a cost–volume–profit chart: revenue, total cost, and where they cross. Change the fixed costs, the margin or the sales.", terms: ["cost-volume-profit", "contribution-margin-ratio", "margin-of-safety"] },
  "sales-mix": { what: "Kōwhai's drinks, food and catering, each with its own margin. Change the mix and watch the weighted margin and break-even move.", terms: ["sales-mix", "weighted-contribution-margin"] },
  leverage: { what: "Kōwhai's profit and a coffee stall's as sales rise and fall. They earn the same at year 1's sales, but most of Kōwhai's costs are fixed.", terms: ["operating-leverage", "margin-of-safety"] },
  "special-order": { what: "A one-off order for flat whites, costed two ways: the full cost, and only what changes if Kōwhai says yes.", terms: ["special-order", "full-cost", "relevant-cost"] },
  "make-or-buy": { what: "Kōwhai's banana bread: what a week costs if Mia bakes it, against buying it from a bakery.", terms: ["make-or-buy", "relevant-cost"] },
  "keep-or-drop": { what: "A food item as a product report shows it (with shared fixed costs), against what really changes if Kōwhai drops it.", terms: ["keep-or-drop", "avoidable-cost", "full-cost"] },
  bottleneck: { what: "Kōwhai's drinks, ranked by contribution per drink or per minute of espresso machine time.", terms: ["limiting-factor", "contribution"] },
  "master-budget": { what: "Kōwhai's year 2 budget, built in order from the sales budget. Change the sales growth assumption and see what follows.", terms: ["master-budget", "incremental-budgeting"] },
  flex: { what: "Kōwhai's year 2 budget against its actual results, line by line, as set or flexed to the sales it actually made.", terms: ["static-budget", "sales-volume-variance"] },
  waterfall: { what: "A step-by-step walk from the profit Kōwhai budgeted for year 2 to the profit it made.", terms: ["sales-volume-variance", "static-budget"] },
  "standard-cost": { what: "Southern Roasters' green beans for a month: the standard cost of what it roasted, the actual cost, and the price and usage variances.", terms: ["standard-cost", "price-variance", "usage-variance"] },
  demand: { what: "Kōwhai's sales hour by hour on an average weekday or weekend day of any month, adding up to the month's sales in the books.", terms: ["demand-forecast", "seasonality"] },
  roster: { what: "A day's roster built from the hourly forecast. Add or remove a person in any hour and watch the wage cost % and sales per labour hour.", terms: ["roster", "wage-percentage", "sales-per-labour-hour"] },
  queue: { what: "How long customers wait as orders arrive faster, with one, two or three baristas.", terms: ["utilisation", "littles-law"] },
  stock: { what: "Four weeks of Kōwhai's milk at any par level, and the order size for takeaway cups that costs least.", terms: ["par-level", "safety-stock", "economic-order-quantity", "reorder-point"] },
  stocktake: { what: "A week's coffee beans: what the count says was used, against what the coffees sold should have used.", terms: ["theoretical-usage", "stocktake-variance"] },
  supplier: { what: "What turning down an early-payment discount really costs, and what running out of milk in the rush costs.", terms: ["early-payment-discount", "stock-out"] },
  "landed-cost": { what: "Southern Roasters' container of green beans, from the US dollar price on the invoice to the cost a kilo in the roastery, line by line, with the GST paid at the border.", terms: ["landed-cost", "customs-value", "import-gst", "incoterms"] },
  tco: { what: "Kōwhai's takeaway cups for a year from a local wholesaler or an overseas maker: the price, and every cost behind it.", terms: ["total-cost-of-ownership", "minimum-order-quantity"] },
  bullwhip: { what: "26 weeks of coffee orders up the chain from Kōwhai to the importer, when the café's use rises 15% for summer.", terms: ["bullwhip-effect", "supply-chain"] },
  process: { what: "A takeaway flat white in the rush, step by step: which steps add value, which are necessary, and which are waste you can fix.", terms: ["lean"] },
  dashboard: { what: "A weekly dashboard for Kōwhai, for an average week in each month of year 1, built from its books: leading measures first, then results.", terms: ["kpi", "leading-indicator", "lagging-indicator", "prime-cost"] },
  "prime-cost": { what: "Kōwhai's year 1 sales split into cost of sales, staff, the owners' salaries, other costs and profit. Move the food and wage cost % and see the profit change.", terms: ["prime-cost", "wage-percentage"] },
  goodhart: { what: "Five targets a café might set: the honest way to hit each, the gaming way, what the number hides, and the measure that would catch it.", terms: ["goodharts-law", "kpi"] },
  nps: { what: "A customer survey's answers turned into a Net Promoter Score, and how very different answers can give the same score.", terms: ["net-promoter-score"] },
  segments: { what: "Kōwhai's average day split into four groups of customers: orders, sales, and what 10 more orders a week from each is worth. Change a segment and see the total move away from the books.", terms: ["market-segment", "target-market", "average-spend"] },
  funnel: { what: "Two funnels: new office workers becoming regulars, and catering enquiries becoming jobs. Change the rate at each step and see which one matters most.", terms: ["sales-funnel", "conversion-rate"] },
  "ad-test": { what: "What an ad must bring to pay for itself, four simulated weeks with and without it, and how many days a fair test would need.", terms: ["incremental-sales", "holdout-test", "return-on-ad-spend"] },
  "star-value": { what: "What a better rating is worth to Kōwhai a year, using the study's 5–9% more sales per star, against what the fix costs.", terms: ["word-of-mouth", "contribution-margin-ratio"] },
  "stamp-card": { what: "Kōwhai's app stamp card: the free coffees it gives regulars a week, what they cost, and the extra coffees it must bring to pay.", terms: ["loyalty-program", "price-promotion"] },
  "lifetime-value": { what: "Three kinds of Kōwhai customer: a year's contribution, how long they stay, their lifetime value, and what it can cost to win one.", terms: ["customer-lifetime-value", "retention-rate", "customer-acquisition-cost"] },
  turnover: { what: "Every cost of replacing a barista like Leo, item by item, against what he earned and what a pay rise would cost.", terms: ["cost-of-turnover", "staff-turnover"] },
  hiring: { what: "How well five hiring methods predict job performance: the classic 1998 estimates and the 2022 revision.", terms: ["predictive-validity", "structured-interview", "work-sample"] },
  training: { what: "A training session's cost up front, the weekly saving from fewer remade drinks, and when it pays back.", terms: ["onboarding"] },
  "five-forces": { what: "Kōwhai's street rated on each of the five forces, and how the picture changes for the only café in a small town.", terms: ["five-forces"] },
  growth: { what: "Three ways for Kōwhai to grow: the extra profit at each level of extra sales, the break-even, the payback, and what happens at half the forecast.", terms: ["contribution-margin-ratio", "cost-volume-profit"] },
  scenarios: { what: "Year 3 under three stories, starting from year 2's actual results, and the risk register sorted by score.", terms: ["scenario-planning", "risk-register", "margin-of-safety"] },
  survival: { what: "Stats NZ's survival rates for NZ businesses born in 2015: hospitality against all industries, year by year.", terms: ["business-survival-rate"] },
  "fad-check": { what: "Six checks for any new management idea, tried on four examples: how many it passes, and how big a bet it deserves.", terms: ["management-fad"] },
};

export default function Page({ params }: PageProps<"/management/[part]/[topic]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/management/[part]/[topic]">["params"] }) {
  const { part: ps, topic: ts } = await params;
  const part = partOf(ps);
  const topic = findTopic(ps, ts);
  if (!part || !topic) notFound();
  const i = part.topics.indexOf(topic);
  const all = ALL_TOPICS.findIndex((x) => x.topic === topic);
  const prev = ALL_TOPICS[all - 1];
  const next = ALL_TOPICS[all + 1];
  const guide = topic.interactive ? GUIDES[topic.interactive] : null;

  return (
    <div className={PAGE}>
      <SectionNav
        ariaLabel={`Part ${part.n} topics`}
        overview={{ href: `/management/${part.slug}`, label: `Part ${part.n}` }}
        current={i}
        items={part.topics.map((t, k) => ({ href: topicHref(part, t), n: k + 1, label: t.title.split(":")[0], title: t.title }))}
      />
      <PageHeader eyebrow={`Part ${part.n} · ${part.title}`} title={`${topic.title}`}>{topic.blurb}</PageHeader>
      <MarkReady course="management" ids={readyIds(topicHref(part, topic), MGMT_GLOSSARY, MGMT_DRILLS, topic.drills)} />

      <div className="space-y-8">
        <EvidencePanel topic={topic} />

        <section aria-labelledby="idea" className="max-w-3xl">
          <h2 id="idea" className="mb-2 text-2xl font-bold">The idea</h2>
          <div className="prose-learn text-[17px] leading-relaxed"><RichText text={topic.idea} /></div>
        </section>

        <section aria-labelledby="example" className="max-w-3xl rounded-2xl border border-stone-200 bg-white p-5">
          <h2 id="example" className="text-xs font-semibold uppercase tracking-wider text-sky-700">{topic.example.cafe ? "At Kōwhai Café" : "Worked example"}</h2>
          <div className="mt-1 text-lg font-bold">{topic.example.title}</div>
          <div className="prose-learn mt-2 text-[16px] leading-relaxed"><RichText text={topic.example.text} /></div>
        </section>

        {guide && topic.interactive && (
          <section aria-labelledby="try" className="space-y-3">
            <h2 id="try" className="text-2xl font-bold">Try it</h2>
            <ToolGuide
              what={guide.what}
              steps={(topic.tryThis ?? []).map((s) => <RichText key={s} text={s} inlineOnly />)}
              terms={guide.terms.map((k) => ({ k, says: MGMT_TERM_MAP[k].short }))}
            />
            <TopicInteractive kind={topic.interactive} />
          </section>
        )}

        <section aria-labelledby="breaks" className="max-w-3xl rounded-2xl border-l-4 border-violet-300 bg-violet-50 px-5 py-4">
          <h2 id="breaks" className="font-bold">Where this technique breaks</h2>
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
              <Link key={k} href={`/management/study?drill=${k}`} className="rounded-lg bg-white px-3 py-2 text-sm font-semibold ring-1 ring-kowhai-300 hover:bg-kowhai-100">
                {MGMT_DRILL_MAP[k].title} →
              </Link>
            ))}
            <Link href={`/management/study?part=${part.n}`} className="rounded-lg px-3 py-2 text-sm font-semibold text-kowhai-800 underline">Flashcards for Part {part.n}</Link>
          </div>
        </section>
      </div>

      <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-stone-200 pt-6">
        {prev ? <Link href={topicHref(prev.part, prev.topic)} className="rounded-xl border border-stone-300 px-4 py-3 text-sm hover:bg-white">← {prev.topic.title}</Link> : <span />}
        {next ? (
          <Link href={topicHref(next.part, next.topic)} className="rounded-xl bg-kowhai-400 px-4 py-3 text-sm font-bold hover:bg-kowhai-300">Next: {next.topic.title} →</Link>
        ) : (
          <Link href="/management/study" className="rounded-xl bg-kowhai-400 px-4 py-3 text-sm font-bold hover:bg-kowhai-300">Practise Parts 1–{PARTS.length}{LATER_PARTS.length ? " (more Parts on the way)" : ""} →</Link>
        )}
      </div>
    </div>
  );
}
