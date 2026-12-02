"use client";

import type { Interactive } from "@/data/finance/course";
import { CompoundTool, EffectiveRateTool, LoanTool, TvmTool } from "./TimeTools";
import { CompareTool, IrrTool, NpvTool, PaybackTool, TornadoTool } from "./InvestTools";
import { DiversifyTool, HistoryTool, RequiredTool } from "./RiskTools";
import { CovenantTool, LendersTool } from "./BorrowTools";
import { CycleTool, RunwayTool } from "./CashTools";
import { FundingTool, LeaseBuyTool } from "./FundingTools";
import { ValuationTool } from "./ValueTools";
import { BondTool, FrontierTool } from "./MarketTools";
import { LeverageTool, WaccTool } from "./StructureTools";
import { ForwardTool, PayoffTool } from "./HedgeTools";

/** the interactive tool for a Finance topic page */
export function TopicInteractive({ kind }: { kind: Interactive }) {
  switch (kind) {
    case "compound": return <CompoundTool />;
    case "tvm": return <TvmTool />;
    case "loan": return <LoanTool />;
    case "effective": return <EffectiveRateTool />;
    case "payback": return <PaybackTool />;
    case "npv": return <NpvTool />;
    case "irr": return <IrrTool />;
    case "compare": return <CompareTool />;
    case "tornado": return <TornadoTool />;
    case "history": return <HistoryTool />;
    case "diversify": return <DiversifyTool />;
    case "required": return <RequiredTool />;
    case "lenders": return <LendersTool />;
    case "covenants": return <CovenantTool />;
    case "cycle": return <CycleTool />;
    case "runway": return <RunwayTool />;
    case "leasebuy": return <LeaseBuyTool />;
    case "funding": return <FundingTool />;
    case "valuation": return <ValuationTool />;
    case "bond": return <BondTool />;
    case "frontier": return <FrontierTool />;
    case "wacc": return <WaccTool />;
    case "leverage": return <LeverageTool />;
    case "forward": return <ForwardTool />;
    case "payoff": return <PayoffTool />;
  }
}
