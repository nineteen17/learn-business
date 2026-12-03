import { PageHeader } from "@/components/learn/bits";
import { LawGlossaryList } from "@/components/law/LawGlossaryList";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "Glossary – Kōwhai Law" };

export default function GlossaryPage() {
  return (
    <div className={PAGE}>
      <PageHeader eyebrow="Reference" title="Law glossary">
        Every law term in the course, in plain English, with the section it comes from. Terms another course already explains (like company, shareholder, director or annual return) link to that course&apos;s glossary instead of being repeated.
      </PageHeader>
      <LawGlossaryList />
    </div>
  );
}
