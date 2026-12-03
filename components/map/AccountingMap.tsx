"use client";

import { ACCOUNTING_DECK } from "@/components/study/AccountingStudy";
import type { MapPart } from "@/lib/study/map";
import { CourseMap } from "./CourseMap";

/** the accounting map (the pilot course for docs/MIND-MAP.md): the deck lives client-side, the tree comes from the page */
export function AccountingMap({ parts }: { parts: MapPart[] }) {
  return <CourseMap deck={ACCOUNTING_DECK} parts={parts} />;
}
