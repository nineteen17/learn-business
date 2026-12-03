import { HowToStudy } from "@/components/study/HowToStudy";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "How to study – Business finance" };

export default function HowPage() {
  return <div className={PAGE}><HowToStudy course="finance" title="Business finance" /></div>;
}
