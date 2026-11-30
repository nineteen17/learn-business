import Link from "next/link";
import { CURRENT_PAYROLL } from "@/lib/nz/rates";
import { OverlayProvider } from "@/components/learn/Overlay";
import { NavLinks } from "@/components/NavLinks";
import { Offline } from "@/components/Offline";
import { RatesNotice } from "@/components/RatesNotice";
import { CourseVisit } from "@/components/CourseVisit";

const LINKS = [
  { href: "/accounting/foundations", label: "1 · Foundations" },
  { href: "/accounting/cycle", label: "2 · Accounting cycle" },
  { href: "/accounting/nz", label: "3 · NZ tax & rules" },
  { href: "/accounting/on-the-job", label: "4 · A year on the job" },
  { href: "/accounting/explore", label: "Explore the books" },
  { href: "/accounting/study", label: "Study" },
  { href: "/accounting/glossary", label: "Glossary" },
];

/** The accounting course: its own header and nav, rates notice, glossary pop-up and footer. */
export default function AccountingLayout({ children }: LayoutProps<"/accounting">) {
  return (
    <OverlayProvider>
      <CourseVisit id="accounting" />
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
          {/* the site name goes to all courses; the course name to this course's home */}
          <nav aria-label="You are here" className="flex min-w-0 items-center gap-2 font-bold">
            <Link href="/" title="All courses" className="flex shrink-0 items-center gap-2 rounded-lg hover:text-kowhai-700">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-kowhai-400 text-lg">☕</span>
              <span>Kōwhai</span>
            </Link>
            <span aria-hidden className="text-stone-300">›</span>
            <Link href="/accounting" className="truncate rounded-lg hover:text-kowhai-700">📒 Accounting</Link>
          </nav>
          <NavLinks links={LINKS} home={{ href: "/accounting", label: "Accounting home" }} />
        </div>
      </header>
      <RatesNotice />
      <main id="main" tabIndex={-1} className="flex-1">{children}</main>
      <footer className="border-t border-stone-200 py-6 text-center text-sm text-stone-500">
        A learning tool. Kōwhai Café Ltd and everyone in it are fictional. Rates are for the {CURRENT_PAYROLL.year} year: always check{" "}
        <a className="underline" href="https://www.ird.govt.nz" target="_blank" rel="noreferrer">ird.govt.nz</a> for current figures.
        <span className="mt-1 block"><Link href="/" className="underline">All courses</Link></span>
        <Offline />
      </footer>
    </OverlayProvider>
  );
}
