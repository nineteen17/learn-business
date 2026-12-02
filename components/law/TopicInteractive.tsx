"use client";

import type { Interactive } from "@/data/law/course";
import { CancelTool, CgaTool, ContractTool, LiabilityTool, SolvencyTool } from "./PartTools";
import { DeadlineTool, ForumTool } from "./SystemTools";

/** the interactive tool for a Law topic page */
export function TopicInteractive({ kind }: { kind: Interactive }) {
  switch (kind) {
    case "forum": return <ForumTool />;
    case "deadline": return <DeadlineTool />;
    case "solvency": return <SolvencyTool />;
    case "liability": return <LiabilityTool />;
    case "contract": return <ContractTool />;
    case "cancel": return <CancelTool />;
    case "cga": return <CgaTool />;
  }
}
