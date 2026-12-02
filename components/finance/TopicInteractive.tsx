"use client";

import type { Interactive } from "@/data/finance/course";
import { CompoundTool, EffectiveRateTool, LoanTool, TvmTool } from "./TimeTools";
import { CompareTool, IrrTool, NpvTool, PaybackTool, TornadoTool } from "./InvestTools";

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
  }
}
