"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { COURSES, LAST_COURSE_KEY } from "@/lib/courses";
import { cx } from "@/lib/ui";

/** The course tiles: built courses link through; planned ones are listed as on the way. */
export function CourseChooser() {
  const [last, setLast] = useState<string | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read what was studied last, after hydration
    try { setLast(localStorage.getItem(LAST_COURSE_KEY)); } catch { /* private mode */ }
  }, []);
  const built = COURSES.filter((c) => c.built);
  const planned = COURSES.filter((c) => !c.built);
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {built.map((c) => (
          <Link key={c.id} href={c.href} className={cx("group flex flex-col rounded-2xl border bg-white p-6 transition hover:border-kowhai-500 hover:shadow-lg", last === c.id ? "border-kowhai-500 ring-1 ring-kowhai-500" : "border-stone-200")}>
            <span className="text-3xl">{c.icon}</span>
            <span className="mt-2 text-2xl font-bold tracking-tight">{c.title}</span>
            <span className="mt-1 font-semibold text-kowhai-700">{c.question}</span>
            <span className="mt-2 text-stone-600">{c.blurb}</span>
            <span className="mt-4 font-bold text-ink group-hover:underline">{last === c.id ? `Continue ${c.title} →` : `Start ${c.title} →`}</span>
          </Link>
        ))}
      </div>
      {planned.length > 0 && (
        <section className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-500">On the way</h2>
          <p className="mt-1 text-sm text-stone-500">Planned courses, in the order they&apos;re best learned. Each one answers a different question about running a business.</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {planned.map((c) => (
              <li key={c.id} className="rounded-xl border border-dashed border-stone-300 px-4 py-3 text-stone-500">
                <span className="font-semibold text-stone-600">{c.icon} {c.title}</span>
                <span className="mt-0.5 block text-sm italic">{c.question}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
