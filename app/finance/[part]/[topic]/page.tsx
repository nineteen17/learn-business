import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageSkeleton } from "@/components/learn/PageSkeleton";
import { PageHeader } from "@/components/learn/bits";
import { RichText } from "@/components/learn/RichText";
import { ToolGuide } from "@/components/learn/ToolGuide";
import { SectionNav } from "@/components/learn/SectionNav";
import { EvidencePanel } from "@/components/finance/Badges";
import { TopicInteractive } from "@/components/finance/TopicInteractive";
import { ALL_TOPICS, LATER_PARTS, PARTS, findTopic, partOf, topicHref, type Interactive } from "@/data/finance/course";
import { FIN_GLOSSARY, FIN_TERM_MAP } from "@/data/finance/glossary";
import { FIN_DRILLS, FIN_DRILL_MAP } from "@/data/finance/drills";
import { MarkReady } from "@/components/study/MarkReady";
import { readyIds } from "@/lib/study/keys";
import { PAGE } from "@/lib/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_TOPICS.map(({ part, topic }) => ({ part: part.slug, topic: topic.slug }));
}

export async function generateMetadata({ params }: PageProps<"/finance/[part]/[topic]">): Promise<Metadata> {
  const { part, topic } = await params;
  return { title: `${findTopic(part, topic)?.title ?? "Finance"} – Kōwhai Finance` };
}

/** what each tool shows, and the words it uses (each opens its glossary entry) */
const GUIDES: Record<Interactive, { what: string; terms: string[] }> = {
  compound: { what: "Money left to grow, with simple interest and with compound interest, year by year. Change the amount, the rate and the years.", terms: ["compound-interest", "simple-interest", "rule-of-72"] },
  tvm: { what: "A timeline that moves money between today and later: what an amount grows to, what a later amount is worth today, and what a row of equal payments is worth today.", terms: ["future-value", "present-value", "discount-rate", "annuity"] },
  loan: { what: "Kōwhai's $50,000 Harbour Bank loan, year by year: how much of each year's payments is interest and how much repays the loan. Change the rate or the term.", terms: ["loan-schedule", "annuity"] },
  effective: { what: "Four ways to borrow $10,000 for a year, with each one's stated rate turned into what it really costs a year.", terms: ["effective-annual-rate", "stated-rate", "flat-rate"] },
  payback: { what: "The second site's running total of cash, plain and discounted, and when each turns positive. Set a cut-off and see whether payback would accept it.", terms: ["payback-period", "discounted-payback"] },
  npv: { what: "The second site's cash flows, year by year, each discounted to today's dollars, and the total: the NPV. Change the required return and the sales.", terms: ["net-present-value", "hurdle-rate", "discount-rate"] },
  irr: { what: "The NPV at every discount rate (the NPV profile). Where it crosses zero is the IRR. Switch to the festival pop-up to see a project with two.", terms: ["internal-rate-of-return", "npv-profile"] },
  compare: { what: "Two projects' NPV profiles on one chart: the second site and more catering. Below the rate where they cross, one is worth more; above it, the other.", terms: ["mutually-exclusive", "npv-profile", "profitability-index"] },
  tornado: { what: "Each forecast for the second site moved between a low and a high case, one at a time, and how far the NPV swings. The biggest swing is at the top.", terms: ["sensitivity-analysis", "net-present-value"] },
  history: { what: "What $1 put into US shares, government bonds and cash grew to, for any run of years from 1928 to 2025. The scale is logarithmic, so equal steps up mean equal percentage growth.", terms: ["average-return", "standard-deviation", "risk-premium"] },
  diversify: { what: "How the risk of a portfolio falls as you add holdings, and the floor it can't get below. Change how risky each holding is and how closely they move together, or switch on a crash.", terms: ["diversification", "correlation", "specific-risk", "market-risk"] },
  required: { what: "The return Ben and Aroha should want from Kōwhai, built up from a safe rate and two premiums for risk, and what it does to the second site's NPV.", terms: ["risk-premium", "hurdle-rate"] },
  lenders: { what: "Six ways to borrow $20,000 for a year, each turned into its true yearly cost from the actual payments and fees. The merchant cash advance's cost depends on how fast card sales repay it.", terms: ["effective-annual-rate", "term-loan", "overdraft", "merchant-cash-advance"] },
  covenants: { what: "Kōwhai's year 1 interest cover and debt-to-equity, against a bank's example limits. Borrow more, change the rate, or have a bad year, and see which test breaks first.", terms: ["covenant", "interest-cover", "debt-to-equity"] },
  cycle: { what: "How long a dollar is tied up between paying for stock and being paid for it. Kōwhai's café counter against a catering business that invoices on 30 days: change the days and the sales, and see the cash tied up.", terms: ["cash-conversion-cycle", "stock-days", "debtor-days", "creditor-days"] },
  runway: { what: "The second site's first 12 months, month by month: each month's cash in or out as sales build up, and the running bank balance against an overdraft limit.", terms: ["cash-runway", "overtrading", "cash-buffer"] },
  leasebuy: { what: "The after-tax cash flows of buying the next espresso machine with a loan or leasing it, year by year, each discounted to today at the after-tax borrowing rate.", terms: ["finance-lease", "operating-lease", "after-tax-cost-of-debt"] },
  funding: { what: "Four ways to pay for the second site, each tested three ways: cash left against a buffer, the bank's interest cover and debt-to-equity tests, and the value left for Ben and Aroha.", terms: ["cash-buffer", "covenant", "debt-to-equity", "equity-finance", "dilution"] },
  valuation: { what: "Kōwhai at the end of year 2 valued three ways: its assets sold one by one, a multiple of its normalised profit, and its future after-tax profit discounted to today. Change the assumptions and see which ones move the value most.", terms: ["normalised-profit", "earnings-multiple", "dcf-valuation", "goodwill", "enterprise-value"] },
  bond: { what: "The price of a $1,000 bond at every market yield, for the maturity you choose, against a 2-year bond with the same coupon. Change the coupon, the maturity and today's yield.", terms: ["bond", "coupon", "yield-to-maturity", "interest-rate-risk"] },
  frontier: { what: "Every mix of US shares and government bonds, plotted as risk against average return, from their 1928–2025 record. Move the mix, or change how closely they move together, and watch the efficient frontier bend.", terms: ["correlation", "efficient-frontier", "standard-deviation"] },
  wacc: { what: "Kōwhai's cost of capital at the end of year 2: its loan after tax and its owners' required return, weighted by how much of each it uses. Change the debt, the rates or the project's risk.", terms: ["wacc", "cost-of-equity", "after-tax-cost-of-debt"] },
  leverage: { what: "An example company's value at every level of debt: the tax saved on interest adds value, the expected costs of financial distress take it away. Switch the tax advantage between a US-style system and NZ's imputation.", terms: ["modigliani-miller", "interest-tax-shield", "financial-distress", "trade-off-theory"] },
  forward: { what: "What Kōwhai's US-dollar espresso machine costs in NZ dollars at every exchange rate on the day it pays, with and without a forward contract fixed today.", terms: ["forward-contract", "hedging"] },
  payoff: { what: "The profit at expiry from buying or selling a call or a put, at every share price, after the premium. The protective put adds the share itself, to show a put working as insurance.", terms: ["call-option", "put-option", "strike-price", "option-premium", "payoff-diagram"] },
};

export default function Page({ params }: PageProps<"/finance/[part]/[topic]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/finance/[part]/[topic]">["params"] }) {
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
        overview={{ href: `/finance/${part.slug}`, label: `Part ${part.n}` }}
        current={i}
        items={part.topics.map((t, k) => ({ href: topicHref(part, t), n: k + 1, label: t.title.split(":")[0], title: t.title }))}
      />
      <PageHeader eyebrow={`Part ${part.n} · ${part.title}`} title={`${topic.title}`}>{topic.blurb}</PageHeader>
      <MarkReady course="finance" ids={readyIds(topicHref(part, topic), FIN_GLOSSARY, FIN_DRILLS, topic.drills)} />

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
              terms={guide.terms.map((k) => ({ k, says: FIN_TERM_MAP[k].short }))}
            />
            <TopicInteractive kind={topic.interactive} />
          </section>
        )}

        <section aria-labelledby="breaks" className="max-w-3xl rounded-2xl border-l-4 border-violet-300 bg-violet-50 px-5 py-4">
          <h2 id="breaks" className="font-bold">Where this method breaks</h2>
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
              <Link key={k} href={`/finance/study?drill=${k}`} className="rounded-lg bg-white px-3 py-2 text-sm font-semibold ring-1 ring-kowhai-300 hover:bg-kowhai-100">
                {FIN_DRILL_MAP[k].title} →
              </Link>
            ))}
            <Link href={`/finance/study?part=${part.n}`} className="rounded-lg px-3 py-2 text-sm font-semibold text-kowhai-800 underline">Flashcards for Part {part.n}</Link>
          </div>
        </section>
      </div>

      <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-stone-200 pt-6">
        {prev ? <Link href={topicHref(prev.part, prev.topic)} className="rounded-xl border border-stone-300 px-4 py-3 text-sm hover:bg-white">← {prev.topic.title}</Link> : <span />}
        {next ? (
          <Link href={topicHref(next.part, next.topic)} className="rounded-xl bg-kowhai-400 px-4 py-3 text-sm font-bold hover:bg-kowhai-300">Next: {next.topic.title} →</Link>
        ) : (
          <Link href="/finance/study" className="rounded-xl bg-kowhai-400 px-4 py-3 text-sm font-bold hover:bg-kowhai-300">Practise Parts 1–{PARTS.length}{LATER_PARTS.length ? " (more Parts on the way)" : ""} →</Link>
        )}
      </div>
    </div>
  );
}
