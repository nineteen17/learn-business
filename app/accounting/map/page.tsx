import { PageHeader } from "@/components/learn/bits";
import { AccountingMap } from "@/components/map/AccountingMap";
import { GLOSSARY } from "@/data/glossary";
import { accountingMenu } from "@/lib/courseMenus";
import { ACCOUNTING_BLURBS, ACCOUNTING_MAP_EXTRA } from "@/lib/study/mapPages";
import { buildMap } from "@/lib/study/map";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "Mind map – Kōwhai Café" };

export default function MapPage() {
  const parts = buildMap(accountingMenu(), GLOSSARY.map((e) => ({ key: e.key, href: e.href })), ACCOUNTING_MAP_EXTRA, ACCOUNTING_BLURBS);
  return (
    <div className={PAGE}>
      <PageHeader eyebrow="Practise" title="Mind map">
        Each Part branches into its lessons, and each lesson into the terms it teaches. Tap a term for a one-line meaning. <strong>Explore</strong> to see how the course fits together; <strong>Recall</strong> to test yourself on it.
      </PageHeader>
      <AccountingMap parts={parts} />
    </div>
  );
}
