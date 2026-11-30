/**
 * What every course's glossary entry has in common, so the shared pieces (the glossary pop-up, term links,
 * ToolGuides, flashcards) work for any course. Accounting's GlossaryEntry and Economics' EconTerm both fit it.
 */
export interface TermEntry {
  key: string;
  term: string;
  /** one-line definition (tooltip, flashcard answer) */
  short: string;
  /** fuller explanation; paragraphs separated by blank lines; supports [[links]] */
  body: string;
  example?: string;
  mistake?: string;
  /** deep-dive page */
  href?: string;
  category: string;
  level: "essential" | "working" | "reference";
  /** the Part of the course that teaches it */
  part: number;
  /** for US terms: the key of the NZ equivalent */
  nz?: string;
}

/** a course's glossary, as the pop-up and term links see it */
export interface TermSource {
  /** look a key up; "accounting:profit" reaches another course's glossary */
  lookup: (key: string) => TermEntry | undefined;
  /** the heading over an entry's example */
  exampleTitle: (e: TermEntry) => string;
  /** memory-aid keys to show with a term (accounting only, for now) */
  aidsFor: (key: string) => string[];
}
