import Link from "next/link";
import { OverlayProvider } from "@/components/learn/Overlay";
import { NavLinks } from "@/components/NavLinks";
import { Offline } from "@/components/Offline";
import { CourseVisit } from "@/components/CourseVisit";

const LINKS = [
  { href: "/law/legal-system", label: "1 · Legal system" },
  { href: "/law/structures", label: "2 · Structures" },
  { href: "/law/directors", label: "3 · Directors" },
  { href: "/law/contracts", label: "4 · Contracts" },
  { href: "/law/contract-problems", label: "5 · Remedies" },
  { href: "/law/consumer", label: "6 · Consumer" },
  { href: "/law/employment", label: "7 · Employment" },
  { href: "/law/health-safety", label: "8 · Safety" },
  { href: "/law/torts", label: "9 · Torts" },
  { href: "/law/property", label: "10 · Property" },
  { href: "/law/ip-privacy", label: "11 · IP & privacy" },
  { href: "/law/insolvency", label: "12 · Insolvency" },
  { href: "/law/markets", label: "13 · 🏢 Markets" },
  { href: "/law/study", label: "Study" },
  { href: "/law/glossary", label: "Glossary" },
];

/** The Business law course: its own header, nav, glossary pop-up and footer. */
export default function LawLayout({ children }: LayoutProps<"/law">) {
  return (
    <OverlayProvider course="law">
      <CourseVisit id="law" />
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
          <nav aria-label="You are here" className="flex min-w-0 items-center gap-2 font-bold">
            <Link href="/" title="All courses" className="flex shrink-0 items-center gap-2 rounded-lg hover:text-kowhai-700">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-kowhai-400 text-lg">☕</span>
              <span>Kōwhai</span>
            </Link>
            <span aria-hidden className="text-stone-300">›</span>
            <Link href="/law" className="truncate rounded-lg hover:text-kowhai-700">⚖️ Law</Link>
          </nav>
          <NavLinks links={LINKS} home={{ href: "/law", label: "Law home" }} />
        </div>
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
