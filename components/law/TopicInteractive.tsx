"use client";

import type { Interactive } from "@/data/law/course";
import { BreachTool, CancelTool, CgaTool, ContractTool, DismissalTool, LiabilityTool, NegligenceTool, NotifiableTool, PriorityTool, RankTool, SolvencyTool, WorkerTool } from "./PartTools";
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
    case "worker": return <WorkerTool />;
    case "dismissal": return <DismissalTool />;
    case "notifiable": return <NotifiableTool />;
    case "negligence": return <NegligenceTool />;
    case "priority": return <PriorityTool />;
    case "breach": return <BreachTool />;
    case "rank": return <RankTool />;
  }
}
