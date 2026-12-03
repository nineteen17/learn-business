import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageSkeleton } from "@/components/learn/PageSkeleton";
import { PageHeader } from "@/components/learn/bits";
import { BadgeChips } from "@/components/finance/Badges";
import { HALVES, PARTS, partOf, topicHref } from "@/data/finance/course";
import { PAGE } from "@/lib/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return PARTS.map((p) => ({ part: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/finance/[part]">): Promise<Metadata> {
  const { part } = await params;
  return { title: `${partOf(part)?.title ?? "Finance"} – Kōwhai Finance` };
}

export default function Page({ params }: PageProps<"/finance/[part]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/finance/[part]">["params"] }) {
  const { part: slug } = await params;
  const part = partOf(slug);
  if (!part) notFound();
  const next = PARTS[PARTS.indexOf(part) + 1];
  return (
    <div className={PAGE}>
      <PageHeader eyebrow={`Part ${part.n} · ${HALVES[part.half].icon} ${HALVES[part.half].title}`} title={`${part.icon} ${part.title}`}>{part.blurb}</PageHeader>
      <ol className="grid gap-3 sm:grid-cols-2">
        {part.topics.map((t, i) => (
          <li key={t.slug}>
            <Link href={topicHref(part, t)} className="group flex h-full gap-4 rounded-2xl border border-stone-200 bg-white p-5 transition hover:border-kowhai-500 hover:shadow">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-kowhai-100 font-black text-kowhai-700">{i + 1}</span>
              <span className="min-w-0">
                <span className="block text-lg font-semibold group-hover:underline">{t.icon} {t.title}</span>
                <span className="block text-sm text-stone-600">{t.blurb}</span>
                <BadgeChips topic={t} className="mt-2" />
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href={`/finance/study?part=${part.n}`} className="rounded-xl bg-ink px-4 py-3 text-sm font-bold text-white hover:bg-ink/85">Study Part {part.n}&apos;s terms →</Link>
        {next && <Link href={`/finance/${next.slug}`} className="rounded-xl bg-kowhai-400 px-4 py-3 text-sm font-bold hover:bg-kowhai-300">Part {next.n}: {next.title} →</Link>}
      </div>
    </div>
  );
}
