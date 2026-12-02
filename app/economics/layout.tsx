import Link from "next/link";
import { OverlayProvider } from "@/components/learn/Overlay";
import { CourseNav } from "@/components/CourseNav";
import { economicsMenu } from "@/lib/courseMenus";
import { Offline } from "@/components/Offline";
import { CourseVisit } from "@/components/CourseVisit";

/** The Economics for business course: its own header, nav, glossary pop-up and footer. */
export default function EconomicsLayout({ children }: LayoutProps<"/economics">) {
  return (
    <OverlayProvider course="economics">
      <CourseVisit id="economics" />
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-paper/90 backdrop-blur">
        <CourseNav menu={economicsMenu()} />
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
