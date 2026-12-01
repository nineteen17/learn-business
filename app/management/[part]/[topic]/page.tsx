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
import { MGMT_TERM_MAP } from "@/data/management/glossary";
import { MGMT_DRILL_MAP } from "@/data/management/drills";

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
    <div className="mx-auto max-w-7xl px-4 py-8">
      <SectionNav
        ariaLabel={`Part ${part.n} topics`}
        overview={{ href: `/management/${part.slug}`, label: `Part ${part.n}` }}
        current={i}
        items={part.topics.map((t, k) => ({ href: topicHref(part, t), n: k + 1, label: t.title.split(":")[0], title: t.title }))}
      />
      <PageHeader eyebrow={`Part ${part.n} · ${part.title}`} title={`${topic.icon} ${topic.title}`}>{topic.blurb}</PageHeader>

      <div className="space-y-8">
        <EvidencePanel topic={topic} />

        <section aria-labelledby="idea" className="max-w-3xl">
          <h2 id="idea" className="mb-2 text-2xl font-bold">The idea</h2>
          <div className="prose-learn text-[17px] leading-relaxed"><RichText text={topic.idea} /></div>
        </section>

        <section aria-labelledby="example" className="max-w-3xl rounded-2xl border border-stone-200 bg-white p-5">
          <h2 id="example" className="text-xs font-semibold uppercase tracking-wider text-sky-700">{topic.example.cafe ? "☕ At Kōwhai Café" : "💡 Worked example"}</h2>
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
          <h2 id="breaks" className="font-bold">🧩 Where this technique breaks</h2>
          <div className="prose-learn mt-1 text-[16px] leading-relaxed"><RichText text={topic.breaks} /></div>
        </section>

        <section aria-labelledby="mistakes" className="max-w-3xl rounded-2xl border-l-4 border-rose-300 bg-rose-50 px-5 py-4">
          <h2 id="mistakes" className="font-bold">⚠️ Common mistakes</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[16px] leading-relaxed">{topic.mistakes.map((m) => <li key={m}><RichText text={m} inlineOnly /></li>)}</ul>
        </section>

        <section aria-labelledby="practise" className="rounded-2xl bg-kowhai-50 p-5 ring-1 ring-kowhai-200">
          <h2 id="practise" className="font-bold">🎯 Practise this</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {topic.drills.map((k) => (
              <Link key={k} href={`/management/study?drill=${k}`} className="rounded-lg bg-white px-3 py-2 text-sm font-semibold ring-1 ring-kowhai-300 hover:bg-kowhai-100">
                {MGMT_DRILL_MAP[k].icon} {MGMT_DRILL_MAP[k].title} →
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
