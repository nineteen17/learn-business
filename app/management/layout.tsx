import Link from "next/link";
import { OverlayProvider } from "@/components/learn/Overlay";
import { NavLinks } from "@/components/NavLinks";
import { Offline } from "@/components/Offline";
import { CourseVisit } from "@/components/CourseVisit";

const LINKS = [
  { href: "/management/numbers", label: "1 · Numbers" },
  { href: "/management/costing", label: "2 · Costing" },
  { href: "/management/decisions", label: "3 · Decisions" },
  { href: "/management/budgets", label: "4 · Budgets" },
  { href: "/management/operations", label: "5 · Operations" },
  { href: "/management/performance", label: "6 · Performance" },
  { href: "/management/people", label: "7 · People" },
  { href: "/management/strategy", label: "8 · Strategy" },
  { href: "/management/study", label: "Study" },
  { href: "/management/glossary", label: "Glossary" },
];

/** The Management course: its own header, nav, glossary pop-up and footer. */
export default function ManagementLayout({ children }: LayoutProps<"/management">) {
  return (
    <OverlayProvider course="management">
      <CourseVisit id="management" />
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
          <nav aria-label="You are here" className="flex min-w-0 items-center gap-2 font-bold">
            <Link href="/" title="All courses" className="flex shrink-0 items-center gap-2 rounded-lg hover:text-kowhai-700">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-kowhai-400 text-lg">☕</span>
              <span>Kōwhai</span>
            </Link>
            <span aria-hidden className="text-stone-300">›</span>
            <Link href="/management" className="truncate rounded-lg hover:text-kowhai-700">🧭 Management</Link>
          </nav>
          <NavLinks links={LINKS} home={{ href: "/management", label: "Management home" }} />
        </div>
      </header>
      <main id="main" tabIndex={-1} className="flex-1">{children}</main>
      <footer className="border-t border-stone-200 py-6 text-center text-sm text-stone-500">
        A learning tool. Techniques are checked against standard texts (mainly OpenStax&apos;s free <em>Principles of Managerial Accounting</em>); every 🟡 and 🔴 badge cites its study. Kōwhai&apos;s figures come from its books.
        <span className="mt-1 block"><Link href="/" className="underline">All courses</Link></span>
        <Offline />
      </footer>
    </OverlayProvider>
  );
}
