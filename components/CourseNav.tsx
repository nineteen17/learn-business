"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { COURSES } from "@/lib/courses";
import type { CourseMenu, MenuPart } from "@/lib/courseMenus";
import { cx } from "@/lib/ui";

const trim = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);
const within = (path: string, href: string) => path === href || path.startsWith(`${href}/`);

/**
 * A course's header: the site name, a course picker, and the course's menu.
 * Wide screens: one dropdown per section, listing its Parts and their topics.
 * Phones and tablets: one full-height menu, with the courses as chips and each Part opening to its topics.
 */
export function CourseNav({ menu }: { menu: CourseMenu }) {
  const path = trim(usePathname());
  const course = COURSES.find((c) => c.id === menu.id)!;
  const others = COURSES.filter((c) => c.built);
  // which panel is open: "courses", a section's index, or "mobile"
  // (remembered with the page it was opened on, so it closes when you go to another page)
  const [panel, setPanel] = useState<{ key: string; at: string } | null>(null);
  const open = panel?.at === path ? panel.key : null;
  const setOpen = (key: string | null) => setPanel(key ? { key, at: path } : null);
  const root = useRef<HTMLDivElement>(null);

  // close on Escape (focus back to the header), and on a click or tap outside
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setPanel(null);
      root.current?.querySelector<HTMLButtonElement>(`[data-panel="${open}"]`)?.focus();
    };
    const onDown = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setPanel(null); };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => { window.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, [open]);
  // the phone menu covers the page: stop the page scrolling behind it
  useEffect(() => {
    if (open !== "mobile") return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = before; };
  }, [open]);

  const toggle = (k: string) => setOpen(open === k ? null : k);
  const activePart = menu.sections.flatMap((s) => s.parts).find((p) => within(path, p.href));
  const tab = (on: boolean) => cx("whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-medium transition", on ? "bg-ink text-white" : "text-stone-700 hover:bg-stone-200/60");

  return (
    <div ref={root} className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 sm:gap-3">
      {/* where you are: the site, then the course (which opens the course picker) */}
      <nav aria-label="You are here" className="flex min-w-0 items-center gap-2 font-bold">
        <Link href="/" title="All courses" className="flex shrink-0 items-center gap-2 rounded-lg hover:text-kowhai-700">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-kowhai-400 text-lg">☕</span>
          <span className="hidden sm:inline">Kōwhai</span>
        </Link>
        <span aria-hidden className="text-stone-300">›</span>
        <Link href={course.href} className="truncate rounded-lg hover:text-kowhai-700">{course.icon} {course.title}</Link>
        <button type="button" data-panel="courses" onClick={() => toggle("courses")} aria-expanded={open === "courses"} aria-controls="course-picker"
          title="Switch course" className={cx("hidden shrink-0 rounded-lg px-1.5 py-1 text-sm xl:block", open === "courses" ? "bg-ink text-white" : "text-stone-500 hover:bg-stone-200/60")}>
          ▾<span className="sr-only">Switch course</span>
        </button>
      </nav>

      {/* wide screens: a dropdown per section, then Study and Glossary */}
      <nav aria-label="Main" className="hidden flex-1 items-center justify-end gap-1 xl:flex">
        {menu.sections.map((s, i) => (
          <button key={s.label} type="button" data-panel={`s${i}`} onClick={() => toggle(`s${i}`)} aria-expanded={open === `s${i}`} aria-controls={`menu-s${i}`}
            className={tab(open === `s${i}` || s.parts.some((p) => p === activePart))}>
            {s.label} <span aria-hidden className="text-xs">▾</span>
          </button>
        ))}
        {menu.links.map((l) => <Link key={l.href} href={l.href} aria-current={within(path, l.href) ? "page" : undefined} className={tab(within(path, l.href))}>{l.label}</Link>)}
      </nav>

      {/* phones and tablets: where you are, and the menu button */}
      <div className="ml-auto flex shrink-0 items-center gap-2 xl:hidden">
        {activePart && <span className="hidden max-w-48 truncate text-sm font-medium text-stone-500 md:inline">{activePart.label}</span>}
        <button type="button" data-panel="mobile" onClick={() => toggle("mobile")} aria-expanded={open === "mobile"} aria-controls="mobile-menu"
          className={cx("rounded-lg border px-3 py-2 text-sm font-semibold", open === "mobile" ? "border-ink bg-ink text-white" : "border-stone-300 bg-white")}>
          {open === "mobile" ? "✕ Close" : "☰ Menu"}
        </button>
      </div>

      {/* the panels hang below the header, full width */}
      {open === "courses" && (
        <div id="course-picker" className="absolute inset-x-0 top-full border-b border-stone-200 bg-paper shadow-lg">
          <ul className="mx-auto grid max-w-7xl gap-2 px-4 py-4 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((c) => (
              <li key={c.id}>
                <Link href={c.href} aria-current={c.id === course.id ? "page" : undefined}
                  className={cx("block h-full rounded-xl p-3 ring-1", c.id === course.id ? "bg-ink text-white ring-ink" : "bg-white ring-stone-200 hover:ring-kowhai-400")}>
                  <span className="font-bold">{c.icon} {c.title}</span>
                  <span className={cx("mt-1 block text-xs", c.id === course.id ? "text-stone-300" : "text-stone-500")}>{c.question}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {menu.sections.map((s, i) => open === `s${i}` && (
        <div key={s.label} id={`menu-s${i}`} className="absolute inset-x-0 top-full hidden max-h-[75vh] overflow-y-auto border-b border-stone-200 bg-paper shadow-lg xl:block">
          <div className={cx("mx-auto grid max-w-7xl gap-x-6 gap-y-5 px-4 py-5", s.parts.length > 2 ? "grid-cols-4" : "grid-cols-2")}>
            {s.parts.map((p) => <PartList key={p.href} part={p} path={path} />)}
          </div>
        </div>
      ))}

      {open === "mobile" && (
        <nav id="mobile-menu" aria-label="Main menu" className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto overscroll-contain border-b border-stone-200 bg-paper shadow-lg xl:hidden">
          <div className="mx-auto max-w-3xl px-4 pb-10 pt-3">
            {/* the courses, side by side, scrolling sideways if they don't fit */}
            <div role="group" aria-label="Courses" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2">
              {others.map((c) => (
                <Link key={c.id} href={c.href} aria-current={c.id === course.id ? "page" : undefined}
                  className={cx("shrink-0 rounded-full px-3 py-2 text-sm font-semibold ring-1", c.id === course.id ? "bg-ink text-white ring-ink" : "bg-white ring-stone-200")}>
                  {c.icon} {c.title}
                </Link>
              ))}
            </div>
            <Link href={course.href} className={cx("mt-2 block rounded-lg px-3 py-3 font-semibold", path === course.href ? "bg-ink text-white" : "hover:bg-stone-200/60")}>{course.icon} {course.title} home</Link>
            {menu.links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={within(path, l.href) ? "page" : undefined}
                className={cx("block rounded-lg px-3 py-3 font-semibold", within(path, l.href) ? "bg-ink text-white" : "hover:bg-stone-200/60")}>{l.label}</Link>
            ))}
            {menu.sections.map((s) => (
              <section key={s.label} className="mt-4">
                <h2 className="px-3 text-xs font-semibold uppercase tracking-wider text-stone-500">{s.label}</h2>
                <ul className="mt-1 space-y-1">
                  {s.parts.map((p) => (
                    <li key={p.href}>
                      {p.topics.length ? (
                        // a Part opens to its topics; the one you're in starts open
                        <details open={p === activePart} className="group rounded-lg bg-white ring-1 ring-stone-200">
                          <summary className={cx("flex cursor-pointer list-none items-center justify-between gap-2 rounded-lg px-3 py-3 font-semibold [&::-webkit-details-marker]:hidden", p === activePart && "text-kowhai-700")}>
                            <span>{p.label}</span>
                            <span aria-hidden className="text-stone-400 transition group-open:rotate-180">▾</span>
                          </summary>
                          <ul className="border-t border-stone-100 px-2 py-1">
                            <li><MobileLink href={p.href} path={path} exact>Part overview</MobileLink></li>
                            {p.topics.map((t) => <li key={t.href}><MobileLink href={t.href} path={path}>{t.label}</MobileLink></li>)}
                          </ul>
                        </details>
                      ) : (
                        <Link href={p.href} className={cx("block rounded-lg px-3 py-3 font-semibold ring-1 ring-stone-200", within(path, p.href) ? "bg-ink text-white" : "bg-white")}>{p.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}

function MobileLink({ href, path, exact, children }: { href: string; path: string; exact?: boolean; children: React.ReactNode }) {
  const on = exact ? path === href : within(path, href);
  return <Link href={href} aria-current={on ? "page" : undefined} className={cx("block rounded-md px-3 py-2.5 text-[15px]", on ? "bg-kowhai-100 font-semibold" : "text-stone-700 hover:bg-stone-100")}>{children}</Link>;
}

function PartList({ part, path }: { part: MenuPart; path: string }) {
  return (
    <div className="min-w-0">
      <Link href={part.href} className={cx("block font-bold hover:text-kowhai-700", within(path, part.href) && "text-kowhai-700")}>{part.label}</Link>
      {part.topics.length > 0 && (
        <ul className="mt-1.5 space-y-1 border-l border-stone-200 pl-3 text-sm">
          {part.topics.map((t) => (
            <li key={t.href}>
              <Link href={t.href} aria-current={within(path, t.href) ? "page" : undefined}
                className={cx("block leading-snug hover:text-kowhai-700", within(path, t.href) ? "font-semibold text-ink" : "text-stone-600")}>{t.label}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
