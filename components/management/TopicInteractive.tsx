"use client";

import type { Interactive } from "@/data/management/course";
import { ContributionTool, CostSorter, HighLowTool, RelevantCosts } from "./CostTools";
import { AbcTool, CommissionTool, DiscountTool, JobQuoteTool, MenuMatrixTool, PricingTool, RecipeTool } from "./PricingTools";
import { BottleneckTool, CvpTool, KeepOrDropTool, LeverageTool, MakeOrBuyTool, SalesMixTool, SpecialOrderTool } from "./DecisionTools";
import { FlexTool, MasterBudgetTool, StandardCostTool, WaterfallTool } from "./BudgetTools";
import { DemandTool, ProcessTool, QueueTool, RosterTool, StockTool, StocktakeTool, SupplierTool } from "./OperationsTools";
import { DashboardTool, GoodhartTool, HiringTool, NpsTool, PrimeCostTool, TrainingTool, TurnoverTool } from "./PeopleTools";
import { BullwhipTool, LandedCostTool, TcoTool } from "./SupplyTools";
import { AdTestTool, FunnelTool, LifetimeValueTool, SegmentTool, StampCardTool, StarValueTool } from "./CustomerTools";
import { FadCheckTool, FiveForcesTool, GrowthTool, ScenariosTool, SurvivalTool } from "./StrategyTools";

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
    case "cvp": return <CvpTool />;
    case "sales-mix": return <SalesMixTool />;
    case "leverage": return <LeverageTool />;
    case "special-order": return <SpecialOrderTool />;
    case "make-or-buy": return <MakeOrBuyTool />;
    case "keep-or-drop": return <KeepOrDropTool />;
    case "bottleneck": return <BottleneckTool />;
    case "master-budget": return <MasterBudgetTool />;
    case "flex": return <FlexTool />;
    case "waterfall": return <WaterfallTool />;
    case "standard-cost": return <StandardCostTool />;
    case "demand": return <DemandTool />;
    case "roster": return <RosterTool />;
    case "queue": return <QueueTool />;
    case "stock": return <StockTool />;
    case "stocktake": return <StocktakeTool />;
    case "supplier": return <SupplierTool />;
    case "landed-cost": return <LandedCostTool />;
    case "tco": return <TcoTool />;
    case "bullwhip": return <BullwhipTool />;
    case "process": return <ProcessTool />;
    case "dashboard": return <DashboardTool />;
    case "prime-cost": return <PrimeCostTool />;
    case "goodhart": return <GoodhartTool />;
    case "nps": return <NpsTool />;
    case "segments": return <SegmentTool />;
    case "funnel": return <FunnelTool />;
    case "ad-test": return <AdTestTool />;
    case "star-value": return <StarValueTool />;
    case "stamp-card": return <StampCardTool />;
    case "lifetime-value": return <LifetimeValueTool />;
    case "turnover": return <TurnoverTool />;
    case "hiring": return <HiringTool />;
    case "training": return <TrainingTool />;
    case "five-forces": return <FiveForcesTool />;
    case "growth": return <GrowthTool />;
    case "scenarios": return <ScenariosTool />;
    case "survival": return <SurvivalTool />;
    case "fad-check": return <FadCheckTool />;
  }
}
