import { BADGES, topicBadges, type Claim, type Topic } from "@/data/law/course";
import { LAW_SOURCES, type LawSource, type LawSourceId } from "@/data/law/sources";
import { cx } from "@/lib/ui";

const KIND: Record<LawSource["kind"], string> = { act: "Act", case: "Case", guidance: "Official guidance", bill: "Bill", textbook: "Textbook" };

/** the small badge chips shown on topic cards */
export function BadgeChips({ topic, className }: { topic: Topic; className?: string }) {
  const bs = topicBadges(topic);
  if (!bs.length) return null;
  return (
    <span className={cx("inline-flex flex-wrap gap-1", className)}>
      {bs.map((b) => (
        <span key={b} title={BADGES[b].means} className={cx("rounded-full px-2 py-0.5 text-xs font-semibold ring-1", BADGES[b].cls)}>{BADGES[b].icon} {BADGES[b].label}</span>
      ))}
    </span>
  );
}

/** one source: what kind it is, its linked title, and what it says */
export function SourceLine({ id, showSays = true }: { id: LawSourceId; showSays?: boolean }) {
  const s: LawSource = LAW_SOURCES[id];
  return (
    <li>
      <span className="mr-1 rounded bg-white/70 px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-stone-500 ring-1 ring-stone-200">{KIND[s.kind]}</span>
      <a href={s.url} target="_blank" rel="noreferrer" className="underline">{s.title}</a>
      {showSays && <span className="block text-stone-600">{s.says}</span>}
      {s.robots === false && <span className="block text-xs text-stone-500">This site blocks automated checks, so the link is checked by hand.</span>}
    </li>
  );
}

/** a rule with its badge and the law behind it */
export function ClaimCard({ claim }: { claim: Claim }) {
  const b = BADGES[claim.badge];
  return (
    <li className={cx("rounded-xl p-3 ring-1", b.cls)}>
      <div className="text-xs font-bold uppercase tracking-wider">{b.icon} {b.label}</div>
      <p className="mt-1 text-[15px] leading-snug text-stone-800">{claim.claim}</p>
      <details className="mt-1.5 text-sm text-stone-700">
        <summary className="cursor-pointer font-semibold hover:underline">The law ({claim.sources.length})</summary>
        <ul className="mt-1 space-y-1.5">{claim.sources.map((id) => <SourceLine key={id} id={id} />)}</ul>
      </details>
    </li>
  );
}

/** the topic's "how certain is this?" panel */
export function CertaintyPanel({ topic }: { topic: Topic }) {
  if (!topic.claims.length) return null;
  return (
    <section aria-labelledby="certainty" className="rounded-2xl border border-stone-200 bg-white p-4">
      <h2 id="certainty" className="text-sm font-semibold uppercase tracking-wider text-stone-500">The rules, how certain they are, and the law that says so</h2>
      <ul className="mt-2 grid gap-2 md:grid-cols-2">{topic.claims.map((c) => <ClaimCard key={c.claim} claim={c} />)}</ul>
    </section>
  );
}
