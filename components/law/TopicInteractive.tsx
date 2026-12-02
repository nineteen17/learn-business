"use client";

import type { Interactive } from "@/data/law/course";
import { DeadlineTool, ForumTool } from "./SystemTools";

/** the interactive tool for a Law topic page */
export function TopicInteractive({ kind }: { kind: Interactive }) {
  switch (kind) {
    case "forum": return <ForumTool />;
    case "deadline": return <DeadlineTool />;
  }
}
