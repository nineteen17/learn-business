import { GLOSSARY_MAP } from "@/data/glossary";
import { aidsForTerm } from "@/data/memoryAids";
import { ECON_TERM_MAP } from "@/data/economics/glossary";
import { MGMT_TERM_MAP } from "@/data/management/glossary";
import { FIN_TERM_MAP } from "@/data/finance/glossary";
import { LAW_TERM_MAP } from "@/data/law/glossary";
import type { TermEntry, TermSource } from "@/lib/terms";

/** the glossaries a "course:key" link can reach */
const BY_COURSE: Record<string, Record<string, TermEntry>> = { accounting: GLOSSARY_MAP, economics: ECON_TERM_MAP, management: MGMT_TERM_MAP, finance: FIN_TERM_MAP, law: LAW_TERM_MAP };

/** a key in the course's own glossary, or "accounting:profit" for another course's */
const resolver = (own: Record<string, TermEntry>) => (key: string) => {
  const i = key.indexOf(":");
  return i > 0 ? BY_COURSE[key.slice(0, i)]?.[key.slice(i + 1)] : own[key];
};

export type CourseId = "accounting" | "economics" | "management" | "finance" | "law";

export const TERM_SOURCES: Record<CourseId, TermSource> = {
  accounting: {
    lookup: resolver(GLOSSARY_MAP),
    exampleTitle: () => "☕ At Kōwhai Café",
    aidsFor: (k) => aidsForTerm(k).map((a) => a.key),
  },
  economics: {
    lookup: resolver(ECON_TERM_MAP),
    // an accounting term reached from economics keeps its café heading
    exampleTitle: (e) => (ECON_TERM_MAP[e.key] === e ? "💡 Example" : "☕ At Kōwhai Café"),
    aidsFor: () => [],
  },
  management: {
    lookup: resolver(MGMT_TERM_MAP),
    exampleTitle: (e) => (MGMT_TERM_MAP[e.key] === e ? "💡 Example" : "☕ At Kōwhai Café"),
    aidsFor: () => [],
  },
  finance: {
    lookup: resolver(FIN_TERM_MAP),
    exampleTitle: (e) => (FIN_TERM_MAP[e.key] === e ? "💡 Example" : "☕ At Kōwhai Café"),
    aidsFor: () => [],
  },
  law: {
    lookup: resolver(LAW_TERM_MAP),
    exampleTitle: (e) => (LAW_TERM_MAP[e.key] === e ? "💡 Example" : "☕ At Kōwhai Café"),
    aidsFor: () => [],
  },
};
