import Link from "next/link";
import type { ReactNode } from "react";
import { Offline } from "@/components/Offline";

/** The header, main and footer for pages outside any course: the course chooser and the 404 page. */
export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-kowhai-400 text-lg">☕</span>
            <span>Kōwhai <span className="font-normal text-stone-500">· Learn Business</span></span>
          </Link>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="flex-1">{children}</main>
      <footer className="border-t border-stone-200 py-6 text-center text-sm text-stone-500">
        A learning tool. Kōwhai Café Ltd and everyone in it are fictional.
        <Offline />
      </footer>
    </>
  );
}
