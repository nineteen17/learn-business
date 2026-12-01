"use client";

import type { Interactive } from "@/data/management/course";
import { ContributionTool, CostSorter, HighLowTool, RelevantCosts } from "./CostTools";
import { AbcTool, CommissionTool, DiscountTool, JobQuoteTool, MenuMatrixTool, PricingTool, RecipeTool } from "./PricingTools";

/** the interactive tool for a Management topic page */
export function TopicInteractive({ kind }: { kind: Interactive }) {
  switch (kind) {
    case "cost-sorter": return <CostSorter />;
    case "high-low": return <HighLowTool />;
    case "contribution": return <ContributionTool />;
    case "relevant": return <RelevantCosts />;
    case "recipe": return <RecipeTool />;
    case "abc": return <AbcTool />;
    case "job-quote": return <JobQuoteTool />;
    case "pricing": return <PricingTool />;
    case "menu-matrix": return <MenuMatrixTool />;
    case "discount": return <DiscountTool />;
    case "commission": return <CommissionTool />;
  }
}
