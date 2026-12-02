"use client";

import { FIN_GLOSSARY } from "@/data/finance/glossary";
import { FIN_TOPICS } from "./FinanceStudy";
import { TopicGlossary } from "@/components/learn/TopicGlossary";

/** the finance glossary: search, or pick a topic */
export function FinGlossaryList() {
  return <TopicGlossary glossary={FIN_GLOSSARY} topics={FIN_TOPICS} placeholder="e.g. present value" />;
}
