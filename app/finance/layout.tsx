import Link from "next/link";
import { OverlayProvider } from "@/components/learn/Overlay";
import { NavLinks } from "@/components/NavLinks";
import { Offline } from "@/components/Offline";
import { CourseVisit } from "@/components/CourseVisit";

const LINKS = [
  { href: "/finance/time-value", label: "1 · Time value" },
  { href: "/finance/investment", label: "2 · Investment" },
  { href: "/finance/risk-return", label: "3 · Risk" },
  { href: "/finance/borrowing", label: "4 · Borrowing" },
  { href: "/finance/cash", label: "5 · Cash" },
  { href: "/finance/raising-money", label: "6 · Funding" },
  { href: "/finance/valuing", label: "7 · Valuing" },
  { href: "/finance/bonds-shares", label: "8 · Bonds & shares" },
  { href: "/finance/portfolios", label: "9 · Portfolios" },
  { href: "/finance/capital-structure", label: "10 · Structure" },
  { href: "/finance/risk-management", label: "11 · Derivatives" },
  { href: "/finance/study", label: "Study" },
  { href: "/finance/glossary", label: "Glossary" },
];

/** The Business finance course: its own header, nav, glossary pop-up and footer. */
export default function FinanceLayout({ children }: LayoutProps<"/finance">) {
  return (
    <OverlayProvider course="finance">
      <CourseVisit id="finance" />
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
          <nav aria-label="You are here" className="flex min-w-0 items-center gap-2 font-bold">
            <Link href="/" title="All courses" className="flex shrink-0 items-center gap-2 rounded-lg hover:text-kowhai-700">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-kowhai-400 text-lg">☕</span>
              <span>Kōwhai</span>
            </Link>
            <span aria-hidden className="text-stone-300">›</span>
            <Link href="/finance" className="truncate rounded-lg hover:text-kowhai-700">💰 Finance</Link>
          </nav>
          <NavLinks links={LINKS} home={{ href: "/finance", label: "Finance home" }} />
        </div>
      </header>
      <main id="main" tabIndex={-1} className="flex-1">{children}</main>
      <footer className="border-t border-stone-200 py-6 text-center text-sm text-stone-500">
        A learning tool, not financial advice. Methods are checked against standard texts (mainly OpenStax&apos;s free <em>Principles of Finance</em>); every 🟡 and 🔴 badge cites its study. Kōwhai&apos;s figures come from its books; forecasts and offers are labelled as assumed.
        <span className="mt-1 block"><Link href="/" className="underline">All courses</Link></span>
        <Offline />
      </footer>
    </OverlayProvider>
  );
}
