import Link from "next/link";
import { OverlayProvider } from "@/components/learn/Overlay";
import { CourseNav } from "@/components/CourseNav";
import { managementMenu } from "@/lib/courseMenus";
import { Offline } from "@/components/Offline";
import { CourseVisit } from "@/components/CourseVisit";

/** The Management course: its own header, nav, glossary pop-up and footer. */
export default function ManagementLayout({ children }: LayoutProps<"/management">) {
  return (
    <OverlayProvider course="management">
      <CourseVisit id="management" />
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-paper/90 backdrop-blur">
        <CourseNav menu={managementMenu()} />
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
