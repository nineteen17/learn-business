import { HowToStudy } from "@/components/study/HowToStudy";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "How to study – Economics for business" };

export default function HowPage() {
  return <div className={PAGE}><HowToStudy course="economics" title="Economics for business" /></div>;
}
