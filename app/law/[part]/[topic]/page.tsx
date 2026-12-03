import { LAW_CHECKED } from "@/lib/nz/law";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageSkeleton } from "@/components/learn/PageSkeleton";
import { PageHeader } from "@/components/learn/bits";
import { RichText } from "@/components/learn/RichText";
import { ToolGuide } from "@/components/learn/ToolGuide";
import { SectionNav } from "@/components/learn/SectionNav";
import { CertaintyPanel } from "@/components/law/Badges";
import { TopicInteractive } from "@/components/law/TopicInteractive";
import { ALL_TOPICS, LATER_PARTS, PARTS, findTopic, partOf, topicHref, type Interactive } from "@/data/law/course";
import { LAW_SOURCES, type LawSource } from "@/data/law/sources";
import { LAW_GLOSSARY, LAW_TERM_MAP } from "@/data/law/glossary";
import { LAW_DRILLS, LAW_DRILL_MAP } from "@/data/law/drills";
import { MarkReady } from "@/components/study/MarkReady";
import { readyIds } from "@/lib/study/keys";
import { PAGE } from "@/lib/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_TOPICS.map(({ part, topic }) => ({ part: part.slug, topic: topic.slug }));
}

export async function generateMetadata({ params }: PageProps<"/law/[part]/[topic]">): Promise<Metadata> {
  const { part, topic } = await params;
  return { title: `${findTopic(part, topic)?.title ?? "Law"} – Kōwhai Law` };
}

/** what each tool shows, and the words it uses (each opens its glossary entry) */
const GUIDES: Record<Interactive, { what: string; terms: string[] }> = {
  forum: { what: "Where a dispute starts, by what it's about and how much is claimed, with the sections that set each limit.", terms: ["disputes-tribunal", "district-court", "high-court", "employment-relations-authority"] },
  deadline: { what: "The last day to bring a money claim or raise a personal grievance, with late knowledge and the 15-year longstop.", terms: ["limitation-period", "late-knowledge-date", "personal-grievance"] },
  solvency: { what: "Kōwhai's figures against both limbs of the solvency test, for any size of dividend, and whether the board can sign the certificate.", terms: ["distribution", "solvency-certificate"] },
  liability: { what: "The main ways a director becomes personally liable, with the section for each.", terms: ["reckless-trading", "officer", "interests-register"] },
  contract: { what: "The elements of a binding contract: untick one to see what goes wrong, and the law that says so.", terms: ["offer", "acceptance", "consideration", "deed"] },
  cancel: { what: "Whether a breach, a misrepresentation or a refusal to perform lets you cancel the contract, under the Contract and Commercial Law Act's test.", terms: ["cancellation", "misrepresentation", "damages"] },
  cga: { what: "What a customer can claim under the Consumer Guarantees Act, by who bought it and what went wrong.", terms: ["consumer-guarantee", "contract-out"] },
  worker: { what: "Whether a worker is a specified contractor under the 2026 gateway test, or the real nature of the relationship decides.", terms: ["employee", "specified-contractor"] },
  dismissal: { what: "How exposed a dismissal is to an unjustified dismissal claim: the fair process steps, trial periods and the $200,000 threshold.", terms: ["unjustified-dismissal", "trial-period", "serious-misconduct"] },
  notifiable: { what: "Which events at the café must be reported to WorkSafe, and what to do after one.", terms: ["notifiable-event", "pcbu"] },
  negligence: { what: "Whether a claim in negligence can be brought, by the kind of harm (injury, property or money) and the three elements.", terms: ["negligence", "duty-of-care", "negligent-misstatement"] },
  priority: { what: "Who gets a failed café's unpaid stock, its bank or its supplier, depending on when the supplier registered on the PPSR.", terms: ["retention-of-title", "pmsi", "security-interest"] },
  breach: { what: "Whether a privacy breach must be reported to the Privacy Commissioner and the people affected, from the Privacy Act's serious-harm factors.", terms: ["privacy-breach", "personal-information", "privacy-principles"] },
  rank: { what: "Who gets paid, and in what order, when a customer goes into liquidation: the bank, the liquidator, employees, Inland Revenue, and unsecured creditors like Kōwhai.", terms: ["preferential-claims", "unsecured-creditor", "liquidation"] },
};

export default function Page({ params }: PageProps<"/law/[part]/[topic]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/law/[part]/[topic]">["params"] }) {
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
        overview={{ href: `/law/${part.slug}`, label: `Part ${part.n}` }}
        current={i}
        items={part.topics.map((t, k) => ({ href: topicHref(part, t), n: k + 1, label: t.title.split(":")[0], title: t.title }))}
      />
      <PageHeader eyebrow={`Part ${part.n} · ${part.title}`} title={`${topic.title}`}>{topic.blurb}</PageHeader>
      <MarkReady course="law" ids={readyIds(topicHref(part, topic), LAW_GLOSSARY, LAW_DRILLS, topic.drills)} />

      <div className="space-y-8">
        <CertaintyPanel topic={topic} />

        <section aria-labelledby="idea" className="max-w-3xl">
          <h2 id="idea" className="mb-2 text-2xl font-bold">The rule</h2>
          <div className="prose-learn text-[17px] leading-relaxed"><RichText text={topic.idea} /></div>
        </section>

        <section aria-labelledby="example" className="max-w-3xl rounded-2xl border border-stone-200 bg-white p-5">
          <h2 id="example" className="text-xs font-semibold uppercase tracking-wider text-sky-700">{topic.example.cafe ? "At Kōwhai Café" : "Worked example"}</h2>
          <div className="mt-1 text-lg font-bold">{topic.example.title}</div>
          <div className="prose-learn mt-2 text-[16px] leading-relaxed"><RichText text={topic.example.text} /></div>
        </section>

        {topic.cases && (
          <section aria-labelledby="cases" className="max-w-3xl">
            <h2 id="cases" className="mb-2 text-2xl font-bold">The leading cases</h2>
            <ul className="space-y-3">
              {topic.cases.map((c) => {
                const s: LawSource = LAW_SOURCES[c.source];
                return (
                  <li key={c.source} className="rounded-2xl border border-stone-200 bg-white p-4">
                    <a href={s.url} target="_blank" rel="noreferrer" className="font-bold underline">{s.title}</a>
                    <p className="mt-1 text-[15px] text-stone-700"><strong>Decided:</strong> {s.says}</p>
                    <p className="mt-1 text-[15px] text-stone-700"><strong>Why it matters:</strong> {c.why}</p>
                    {s.robots === false && <p className="mt-1 text-xs text-stone-500">This site blocks automated checks, so the link is checked by hand.</p>}
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {guide && topic.interactive && (
          <section aria-labelledby="try" className="space-y-3">
            <h2 id="try" className="text-2xl font-bold">Try it</h2>
            <ToolGuide
              what={guide.what}
              steps={(topic.tryThis ?? []).map((s) => <RichText key={s} text={s} inlineOnly />)}
              terms={guide.terms.map((k) => ({ k, says: LAW_TERM_MAP[k].short }))}
            />
            <TopicInteractive kind={topic.interactive} />
          </section>
        )}

        <section aria-labelledby="lawyer" className="max-w-3xl rounded-2xl border-l-4 border-violet-300 bg-violet-50 px-5 py-4">
          <h2 id="lawyer" className="font-bold">When to get a lawyer</h2>
          <div className="prose-learn mt-1 text-[16px] leading-relaxed"><RichText text={topic.lawyer} /></div>
        </section>

        <section aria-labelledby="mistakes" className="max-w-3xl rounded-2xl border-l-4 border-rose-300 bg-rose-50 px-5 py-4">
          <h2 id="mistakes" className="font-bold">Common mistakes</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[16px] leading-relaxed">{topic.mistakes.map((m) => <li key={m}><RichText text={m} inlineOnly /></li>)}</ul>
        </section>

        <section aria-labelledby="practise" className="rounded-2xl bg-kowhai-50 p-5 ring-1 ring-kowhai-200">
          <h2 id="practise" className="font-bold">Practise this</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {topic.drills.map((k) => (
              <Link key={k} href={`/law/study?drill=${k}`} className="rounded-lg bg-white px-3 py-2 text-sm font-semibold ring-1 ring-kowhai-300 hover:bg-kowhai-100">
                {LAW_DRILL_MAP[k].title} →
              </Link>
            ))}
            <Link href={`/law/study?part=${part.n}`} className="rounded-lg px-3 py-2 text-sm font-semibold text-kowhai-800 underline">Flashcards for Part {part.n}</Link>
          </div>
        </section>

        <p className="max-w-3xl text-sm text-stone-500">General information to help you learn, not legal advice. Every section last checked against legislation.govt.nz on {LAW_CHECKED}; check the linked section&apos;s current version before relying on it.</p>
      </div>

      <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-stone-200 pt-6">
        {prev ? <Link href={topicHref(prev.part, prev.topic)} className="rounded-xl border border-stone-300 px-4 py-3 text-sm hover:bg-white">← {prev.topic.title}</Link> : <span />}
        {next ? (
          <Link href={topicHref(next.part, next.topic)} className="rounded-xl bg-kowhai-400 px-4 py-3 text-sm font-bold hover:bg-kowhai-300">Next: {next.topic.title} →</Link>
        ) : (
          <Link href="/law/study" className="rounded-xl bg-kowhai-400 px-4 py-3 text-sm font-bold hover:bg-kowhai-300">Practise Parts 1–{PARTS.length}{LATER_PARTS.length ? " (more Parts on the way)" : ""} →</Link>
        )}
      </div>
    </div>
  );
}
