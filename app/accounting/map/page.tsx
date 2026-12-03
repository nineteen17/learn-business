import { PageHeader } from "@/components/learn/bits";
import { AccountingMap } from "@/components/map/AccountingMap";
import { GLOSSARY } from "@/data/glossary";
import { accountingMenu } from "@/lib/courseMenus";
import { ACCOUNTING_MAP_EXTRA } from "@/lib/study/mapPages";
import { buildMap } from "@/lib/study/map";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "Mind map – Kōwhai Café" };

export default function MapPage() {
  const parts = buildMap(accountingMenu(), GLOSSARY.map((e) => ({ key: e.key, href: e.href })), ACCOUNTING_MAP_EXTRA);
  return (
    <div className={PAGE}>
      <PageHeader eyebrow="Practise" title="Mind map">
        Every term in the course, under the lesson that teaches it. <strong>Explore</strong> to find things and see how the course fits together; <strong>Recall</strong> to test yourself on it.
      </PageHeader>
      <AccountingMap parts={parts} />
    </div>
  );
}
