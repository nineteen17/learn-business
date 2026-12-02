import { PageHeader } from "@/components/learn/bits";
import { FinGlossaryList } from "@/components/finance/FinGlossaryList";

export const metadata = { title: "Glossary – Kōwhai Finance" };

export default function GlossaryPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <PageHeader eyebrow="Reference" title="Finance glossary">
        Every finance term in the course, in plain English. Terms another course already explains (like principal, inflation or sunk cost) link to that course&apos;s glossary instead of being repeated.
      </PageHeader>
      <FinGlossaryList />
    </div>
  );
}
