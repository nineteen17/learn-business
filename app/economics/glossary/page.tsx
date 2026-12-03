import { PageHeader } from "@/components/learn/bits";
import { EconGlossaryList } from "@/components/economics/EconGlossaryList";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "Glossary – Kōwhai Economics" };

export default function GlossaryPage() {
  return (
    <div className={PAGE}>
      <PageHeader eyebrow="Reference" title="Economics glossary">
        Every economics term in the course, in plain English. Terms the Accounting course already explains (like depreciation and GST) link to its glossary instead of being repeated.
      </PageHeader>
      <EconGlossaryList />
    </div>
  );
}
