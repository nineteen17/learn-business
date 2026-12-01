"use client";

import type { Interactive } from "@/data/economics/course";
import { MarketSandbox } from "./MarketSandbox";
import { ElasticityLab } from "./ElasticityLab";
import { CostCurves } from "./CostCurves";
import { BaristaProduct, MarginalHour, TariffGraph } from "./SmallTools";
import { CafeGame, LemonsMarket, MonopolyGraph } from "./StrategyTools";
import { ExternalityGraph, LabourMarket, MinimumWageGraph, PublicGoodsGame } from "./LabourTools";
import { AdAsGraph, CentralBankSim, ExchangeRateTool, MoneyCreation } from "./MacroTools";
import { SchoolLenses } from "./SchoolLenses";

/** the interactive model for a topic page */
export function TopicInteractive({ kind }: { kind: Exclude<Interactive, "badges"> }) {
  switch (kind) {
    case "sandbox-demand": return <MarketSandbox mode="demand" />;
    case "sandbox-supply": return <MarketSandbox mode="supply" />;
    case "sandbox-equilibrium": return <MarketSandbox mode="equilibrium" />;
    case "sandbox-surplus": return <MarketSandbox mode="surplus" />;
    case "sandbox-tax": return <MarketSandbox mode="tax" />;
    case "sandbox-control": return <MarketSandbox mode="control" />;
    case "elasticity": return <ElasticityLab />;
    case "costs": return <CostCurves mode="costs" />;
    case "profit": return <CostCurves mode="profit" />;
    case "marginal-hour": return <MarginalHour />;
    case "baristas": return <BaristaProduct />;
    case "tariff": return <TariffGraph />;
    case "lemons": return <LemonsMarket />;
    case "monopoly": return <MonopolyGraph />;
    case "game": return <CafeGame />;
    case "labour": return <LabourMarket />;
    case "minimum-wage": return <MinimumWageGraph />;
    case "externality": return <ExternalityGraph mode="problem" />;
    case "pollution-fix": return <ExternalityGraph mode="fix" />;
    case "public-goods": return <PublicGoodsGame />;
    case "ad-as": return <AdAsGraph />;
    case "central-bank": return <CentralBankSim />;
    case "money-creation": return <MoneyCreation />;
    case "exchange-rate": return <ExchangeRateTool />;
    case "lenses": return <SchoolLenses />;
  }
}
