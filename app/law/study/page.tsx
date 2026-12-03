import { PageHeader } from "@/components/learn/bits";
import { LawStudy } from "@/components/law/LawStudy";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "Study – Kōwhai Law" };

export default function StudyPage() {
  return (
    <div className={PAGE}>
      <PageHeader eyebrow="Practise" title="Study">
        Make it stick. <strong>Flashcards</strong> test you on the law terms and bring each one back just before you&apos;d forget it.{" "}
        <strong>Drills</strong> are marked straight away, each with the section it comes from: which source of law, which court or tribunal, binding or persuasive, limitation deadlines, which business structure, who pays a company&apos;s debts, and whether a shareholder can pass a resolution. Your law progress is saved separately from the other courses&apos;.
      </PageHeader>
      <LawStudy />
    </div>
  );
}
