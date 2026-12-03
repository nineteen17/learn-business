import { PageHeader } from "@/components/learn/bits";
import { FinanceStudy } from "@/components/finance/FinanceStudy";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "Study – Kōwhai Finance" };

export default function StudyPage() {
  return (
    <div className={PAGE}>
      <PageHeader eyebrow="Practise" title="Study">
        Make it stick. <strong>Flashcards</strong> test you on the finance terms and bring each one back just before you&apos;d forget it.{" "}
        <strong>Drills</strong> are marked straight away: future and present values, annuities, loan payments and their interest, effective and real rates, payback and NPV; and quick questions on IRR, choosing between projects, which cash flows count and real options. Your finance progress is saved separately from the other courses&apos;.
      </PageHeader>
      <FinanceStudy />
    </div>
  );
}
