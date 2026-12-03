import { HowToStudy } from "@/components/study/HowToStudy";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "How to study – Accounting" };

export default function HowPage() {
  return <div className={PAGE}><HowToStudy course="accounting" title="Accounting" /></div>;
}
