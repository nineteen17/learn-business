"use client";

import { LAW_GLOSSARY } from "@/data/law/glossary";
import { LAW_TOPICS } from "./LawStudy";
import { TopicGlossary } from "@/components/learn/TopicGlossary";

/** the law glossary: search, or pick a topic */
export function LawGlossaryList() {
  return <TopicGlossary glossary={LAW_GLOSSARY} topics={LAW_TOPICS} placeholder="e.g. special resolution" />;
}
