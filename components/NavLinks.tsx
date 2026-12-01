"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/ui";

export interface NavLink { href: string; label: string }


/** A course's main nav: a row of links on wide screens, a menu on phones. */
export function NavLinks({ links: LINKS, home }: { links: NavLink[]; home: NavLink }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  // Escape closes the menu and puts focus back on its button
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const current = LINKS.find((l) => path.startsWith(l.href));
  const linkCls = (href: string) =>
    cx("whitespace-nowrap rounded-lg px-2.5 py-1.5 font-medium transition", path.startsWith(href) ? "bg-ink text-white" : "text-stone-700 hover:bg-stone-200/60");

  return (
    <>
      {/* wide screens: all links in a row */}
      <nav aria-label="Main" className="hidden flex-1 flex-wrap items-center justify-end gap-1 text-sm xl:flex">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} aria-current={path.startsWith(l.href) ? "page" : undefined} className={linkCls(l.href)}>{l.label}</Link>
        ))}
      </nav>

      {/* phones and tablets: a menu button */}
      <div className="ml-auto flex items-center gap-2 xl:hidden">
        {current && <span className="hidden text-sm font-medium text-stone-500 sm:inline">{current.label}</span>}
        <button
          ref={button}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={cx("rounded-lg border px-3 py-1.5 text-sm font-semibold", open ? "border-ink bg-ink text-white" : "border-stone-300 bg-white")}
        >
          {open ? "✕ Close" : "☰ Menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main menu" className="absolute inset-x-0 top-full border-b border-stone-200 bg-paper px-4 pb-4 pt-2 shadow-lg xl:hidden">
          <div className="mx-auto grid max-w-7xl gap-1 text-[15px]">
            <Link href="/" onClick={() => setOpen(false)} className={cx(linkCls("/__courses"), "text-stone-500")}>← All courses</Link>
            <Link href={home.href} onClick={() => setOpen(false)} className={cx(linkCls("/__home"), (path === home.href || path === `${home.href}/`) && "bg-ink text-white")}>{home.label}</Link>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={path.startsWith(l.href) ? "page" : undefined} className={cx(linkCls(l.href), "py-2.5")}>{l.label}</Link>
            ))}
          </div>
        </nav>
      )}
    </>
  );
}
