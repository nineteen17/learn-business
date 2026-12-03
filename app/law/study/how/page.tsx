import { HowToStudy } from "@/components/study/HowToStudy";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "How to study – Business law" };

export default function HowPage() {
  return <div className={PAGE}><HowToStudy course="law" title="Business law" /></div>;
}
