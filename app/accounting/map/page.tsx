import { PageHeader } from "@/components/learn/bits";
import { AccountingMap } from "@/components/map/AccountingMap";
import { GLOSSARY } from "@/data/glossary";
import { accountingMenu } from "@/lib/courseMenus";
import { ACCOUNTING_BLURBS, ACCOUNTING_MAP_EXTRA } from "@/lib/study/mapPages";
import { buildMap, foldLessons } from "@/lib/study/map";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "Mind map – Kōwhai Café" };

export default function MapPage() {
  const part = Object.fromEntries(GLOSSARY.map((e) => [e.key, e.part]));
  // the four teaching Parts; terms explained on tool and reference pages join the Part they belong to
  const parts = foldLessons(buildMap(accountingMenu(), GLOSSARY.map((e) => ({ key: e.key, href: e.href })), ACCOUNTING_MAP_EXTRA, ACCOUNTING_BLURBS), 4, (k) => part[k]);
  return (
    <div className={PAGE}>
      <PageHeader eyebrow="Practise" title="Mind map">
        Each Part branches into its lessons, and each lesson into the terms it teaches. Tap a term for its meaning. <strong>Explore</strong> to see how the course fits together; <strong>Recall</strong> to test yourself on what each term means.
      </PageHeader>
      <AccountingMap parts={parts} />
    </div>
  );
}
