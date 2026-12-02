"use client";

import { MGMT_GLOSSARY } from "@/data/management/glossary";
import { MGMT_TOPICS } from "./ManagementStudy";
import { TopicGlossary } from "@/components/learn/TopicGlossary";

/** the management glossary: search, or pick a topic */
export function MgmtGlossaryList() {
  return <TopicGlossary glossary={MGMT_GLOSSARY} topics={MGMT_TOPICS} placeholder="e.g. contribution" />;
}
