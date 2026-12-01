import Link from "next/link";
import { OverlayProvider } from "@/components/learn/Overlay";
import { NavLinks } from "@/components/NavLinks";
import { Offline } from "@/components/Offline";
import { CourseVisit } from "@/components/CourseVisit";

const LINKS = [
  { href: "/economics/thinking", label: "1 · Thinking" },
  { href: "/economics/markets", label: "2 · Markets" },
  { href: "/economics/firms", label: "3 · Firms" },
  { href: "/economics/behaviour", label: "4 · Behaviour" },
  { href: "/economics/competition", label: "5 · Competition" },
  { href: "/economics/labour", label: "6 · Labour" },
  { href: "/economics/economy", label: "7 · Economy" },
  { href: "/economics/schools", label: "8 · Schools" },
  { href: "/economics/study", label: "Study" },
  { href: "/economics/glossary", label: "Glossary" },
];

/** The Economics for business course: its own header, nav, glossary pop-up and footer. */
export default function EconomicsLayout({ children }: LayoutProps<"/economics">) {
  return (
    <OverlayProvider course="economics">
      <CourseVisit id="economics" />
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
          <nav aria-label="You are here" className="flex min-w-0 items-center gap-2 font-bold">
            <Link href="/" title="All courses" className="flex shrink-0 items-center gap-2 rounded-lg hover:text-kowhai-700">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-kowhai-400 text-lg">☕</span>
              <span>Kōwhai</span>
            </Link>
            <span aria-hidden className="text-stone-300">›</span>
            <Link href="/economics" className="truncate rounded-lg hover:text-kowhai-700">🔬 Economics</Link>
          </nav>
          <NavLinks links={LINKS} home={{ href: "/economics", label: "Economics home" }} />
        </div>
      </header>
      <main id="main" tabIndex={-1} className="flex-1">{children}</main>
      <footer className="border-t border-stone-200 py-6 text-center text-sm text-stone-500">
        A learning tool. Theory is checked against standard texts (mainly CORE Econ&apos;s free <em>The Economy 2.0</em>); every 🟡 and 🔴 badge cites its source.
        <span className="mt-1 block"><Link href="/" className="underline">All courses</Link></span>
        <Offline />
      </footer>
    </OverlayProvider>
  );
}
