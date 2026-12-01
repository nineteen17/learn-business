import { BADGES, topicBadges, type Claim, type Topic } from "@/data/management/course";
import { SOURCES, type Source } from "@/data/management/sources";
import { cx } from "@/lib/ui";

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

/** a claim with its badge and its sources: what the topic says, how well supported it is, and who says so */
export function ClaimCard({ claim, footer }: { claim: Claim; footer?: React.ReactNode }) {
  const b = BADGES[claim.badge];
  return (
    <li className={cx("rounded-xl p-3 ring-1", b.cls)}>
      <div className="text-xs font-bold uppercase tracking-wider">{b.icon} {b.label}</div>
      <p className="mt-1 text-[15px] leading-snug text-stone-800">{claim.claim}</p>
      <details className="mt-1.5 text-sm text-stone-700">
        <summary className="cursor-pointer font-semibold hover:underline">Source{claim.sources.length > 1 ? "s" : ""}</summary>
        <ul className="mt-1 space-y-1.5">
          {claim.sources.map((id) => {
            const s: Source = SOURCES[id];
            return (
              <li key={id}>
                {s.url ? <a href={s.url} target="_blank" rel="noreferrer" className="underline">{s.title}</a> : s.title}
                {s.finding && <span className="block text-stone-600">{s.finding}</span>}
              </li>
            );
          })}
        </ul>
      </details>
      {footer}
    </li>
  );
}

/** the topic's evidence panel */
export function EvidencePanel({ topic }: { topic: Topic }) {
  if (!topic.claims.length) return null;
  return (
    <section aria-labelledby="evidence" className="rounded-2xl border border-stone-200 bg-white p-4">
      <h2 id="evidence" className="text-sm font-semibold uppercase tracking-wider text-stone-500">How well supported is this?</h2>
      <ul className="mt-2 grid gap-2 md:grid-cols-2">{topic.claims.map((c) => <ClaimCard key={c.claim} claim={c} />)}</ul>
    </section>
  );
}
