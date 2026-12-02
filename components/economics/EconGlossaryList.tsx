"use client";

import { ECON_GLOSSARY } from "@/data/economics/glossary";
import { ECON_TOPICS } from "./EconomicsStudy";
import { TopicGlossary } from "@/components/learn/TopicGlossary";

/** the economics glossary: search, or pick a topic */
export function EconGlossaryList() {
  return <TopicGlossary glossary={ECON_GLOSSARY} topics={ECON_TOPICS} placeholder="e.g. elasticity" />;
}
