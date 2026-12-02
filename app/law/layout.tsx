import Link from "next/link";
import { OverlayProvider } from "@/components/learn/Overlay";
import { CourseNav } from "@/components/CourseNav";
import { lawMenu } from "@/lib/courseMenus";
import { Offline } from "@/components/Offline";
import { CourseVisit } from "@/components/CourseVisit";

/** The Business law course: its own header, nav, glossary pop-up and footer. */
export default function LawLayout({ children }: LayoutProps<"/law">) {
  return (
    <OverlayProvider course="law">
      <CourseVisit id="law" />
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-paper/90 backdrop-blur">
        <CourseNav menu={lawMenu()} />
      </header>
      <main id="main" tabIndex={-1} className="flex-1">{children}</main>
      <footer className="border-t border-stone-200 py-6 text-center text-sm text-stone-500">
        General information to help you learn, not legal advice. Every rule links to its source: the section on legislation.govt.nz, the judgment, or the official guidance. Check the current law, and get advice for your own situation.
        <span className="mt-1 block"><Link href="/" className="underline">All courses</Link></span>
        <Offline />
      </footer>
    </OverlayProvider>
  );
}
