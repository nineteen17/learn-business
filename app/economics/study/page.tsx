import { PageHeader } from "@/components/learn/bits";
import { EconomicsStudy } from "@/components/economics/EconomicsStudy";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "Study – Kōwhai Economics" };

export default function StudyPage() {
  return (
    <div className={PAGE}>
      <PageHeader eyebrow="Practise" title="Study">
        Make it stick. <strong>Flashcards</strong> test you on the economics terms and bring each one back just before you&apos;d forget it.{" "}
        <strong>Drills</strong> are marked straight away: find equilibria, elasticities, surpluses and the profit-maximising output, and sort shifts from movements, positive from normative, and settled from contested. Your economics progress is saved separately from Accounting&apos;s.
      </PageHeader>
      <EconomicsStudy />
    </div>
  );
}
