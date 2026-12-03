"use client";

import { GLOSSARY } from "@/data/glossary";
import { AID_GROUPS, MEMORY_AIDS, aidPart, aidsForTerm } from "@/data/memoryAids";
import { DRILLS, maskTerm } from "@/data/study/drills";
import { DRILL_GROUPS } from "@/data/study/core";
import { TOPICS, TOPIC_ORDER } from "@/data/studyTopics";
import { STUDY_KEYS } from "@/lib/study/keys";
import { makeDeck } from "./deck";
import { Study } from "./Study";

/** accounting's deck: the original save keys, so progress from before the courses is kept */
export const ACCOUNTING_DECK = makeDeck({
  course: "accounting",
  storageKey: STUDY_KEYS.accounting,
  settingsKey: "study-settings-v1",
  fileName: "kowhai-study-progress",
  glossary: GLOSSARY,
  topics: TOPICS,
  topicOrder: TOPIC_ORDER,
  parts: { 1: "1 · Foundations", 2: "2 · Accounting cycle", 3: "3 · NZ tax & rules", 4: "4 · A year on the job" },
  aids: MEMORY_AIDS,
  aidGroups: AID_GROUPS,
  aidPart,
  aidsForTerm,
  drills: DRILLS,
  drillGroups: DRILL_GROUPS,
  mask: maskTerm,
  exampleLabel: "At Kōwhai: ",
  exampleWords: "a Kōwhai example",
  drillsIntro: "Questions marked straight away, with the reason for every answer. They're made from Kōwhai's own books and the NZ rules the course uses, so there's always a fresh set.",
  exercises: [
    { href: "/accounting/study/year-end", title: "Do the year-end yourself", blurb: "Start from Kōwhai's real unadjusted trial balance, post every year-end adjustment, and see your profit beside the real one." },
    { href: "/accounting/study/pay-run", title: "Do a pay run yourself", blurb: "Work out Mia's and Leo's real payslips the way IRD tells payroll software to, record the pay run, and do the payday filing." },
    { href: "/accounting/study/gst-return", title: "Do the GST return yourself", blurb: "Sort a real two-monthly period's transactions into the GST101A, fill in the boxes, and compare your return with the one Kōwhai filed." },
    { href: "/accounting/study/ir4", title: "Do the company tax return yourself", blurb: "Turn Kōwhai's profit into taxable income, fill in its real IR4 and imputation return, and know when the tax is due." },
  ],
});

export function AccountingStudy() {
  return <Study deck={ACCOUNTING_DECK} />;
}
