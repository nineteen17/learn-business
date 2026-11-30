"use client";

import { useEffect } from "react";
import { LAST_COURSE_KEY } from "@/lib/courses";

/** Remembers the course being studied, so the home page can offer to continue it. Renders nothing. */
export function CourseVisit({ id }: { id: string }) {
  useEffect(() => {
    try { localStorage.setItem(LAST_COURSE_KEY, id); } catch { /* private mode: nothing to remember */ }
  }, [id]);
  return null;
}
