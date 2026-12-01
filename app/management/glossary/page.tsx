import { PageHeader } from "@/components/learn/bits";
import { MgmtGlossaryList } from "@/components/management/MgmtGlossaryList";

export const metadata = { title: "Glossary – Kōwhai Management" };

export default function GlossaryPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <PageHeader eyebrow="Reference" title="Management glossary">
        Every management term in the course, in plain English. Terms the Accounting or Economics course already explains (like gross profit, fixed cost or sunk cost) link to their glossary instead of being repeated.
      </PageHeader>
      <MgmtGlossaryList />
    </div>
  );
}
