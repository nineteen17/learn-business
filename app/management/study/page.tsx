import { PageHeader } from "@/components/learn/bits";
import { ManagementStudy } from "@/components/management/ManagementStudy";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "Study – Kōwhai Management" };

export default function StudyPage() {
  return (
    <div className={PAGE}>
      <PageHeader eyebrow="Practise" title="Study">
        Make it stick. <strong>Flashcards</strong> test you on the management terms and bring each one back just before you&apos;d forget it.{" "}
        <strong>Drills</strong> are marked straight away: split mixed costs, work out contribution, food cost %, markups and margins, quotes and discounts, and sort costs by behaviour and relevance; break-even, special orders, make or buy, keep or drop and the bottleneck; flexed budgets and variances; rosters, queues, par levels, reorder points, EOQ, stocktake variances and supplier discounts; KPIs, prime cost, NPS, the cost of turnover, hiring methods, training payback, incentives and how well each claim is supported; scenarios, growth options, survival rates, strategies, the five forces and spotting a fad. Your management progress is saved separately from the other courses&apos;.
      </PageHeader>
      <ManagementStudy />
    </div>
  );
}
