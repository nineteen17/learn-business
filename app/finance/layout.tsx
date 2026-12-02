import Link from "next/link";
import { OverlayProvider } from "@/components/learn/Overlay";
import { CourseNav } from "@/components/CourseNav";
import { financeMenu } from "@/lib/courseMenus";
import { Offline } from "@/components/Offline";
import { CourseVisit } from "@/components/CourseVisit";

/** The Business finance course: its own header, nav, glossary pop-up and footer. */
export default function FinanceLayout({ children }: LayoutProps<"/finance">) {
  return (
    <OverlayProvider course="finance">
      <CourseVisit id="finance" />
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-paper/90 backdrop-blur">
        <CourseNav menu={financeMenu()} />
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
