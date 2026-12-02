import Link from "next/link";
import { CURRENT_PAYROLL } from "@/lib/nz/rates";
import { OverlayProvider } from "@/components/learn/Overlay";
import { CourseNav } from "@/components/CourseNav";
import { accountingMenu } from "@/lib/courseMenus";
import { Offline } from "@/components/Offline";
import { RatesNotice } from "@/components/RatesNotice";
import { CourseVisit } from "@/components/CourseVisit";

/** The accounting course: its own header and nav, rates notice, glossary pop-up and footer. */
export default function AccountingLayout({ children }: LayoutProps<"/accounting">) {
  return (
    <OverlayProvider>
      <CourseVisit id="accounting" />
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-paper/90 backdrop-blur">
        <CourseNav menu={accountingMenu()} />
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
