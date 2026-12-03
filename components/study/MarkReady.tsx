"use client";

import { useEffect } from "react";
import { addReady, loadReady, readyKey } from "@/lib/study/round";
import { todayLocal } from "@/lib/study/srs";
import { STUDY_KEYS, type CourseId } from "@/lib/study/keys";

/**
 * Opening a lesson queues its cards and drills for the next Continue (docs/STUDY-GUIDE.md, F5).
 * Nothing is shown; it only notes them in this browser, the same way study progress is saved.
 */
export function MarkReady({ course, ids }: { course: CourseId; ids: string[] }) {
  const all = ids.join(" ");
  useEffect(() => {
    if (!all) return;
    const k = readyKey(STUDY_KEYS[course]);
    try {
      localStorage.setItem(k, JSON.stringify(addReady(loadReady(localStorage.getItem(k)), all.split(" "), todayLocal())));
    } catch {
      // storage full or blocked: Continue still works, just without this lesson's head start
    }
  }, [course, all]);
  return null;
}
