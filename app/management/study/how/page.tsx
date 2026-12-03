import { HowToStudy } from "@/components/study/HowToStudy";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "How to study – Management" };

export default function HowPage() {
  return <div className={PAGE}><HowToStudy course="management" title="Management" /></div>;
}
