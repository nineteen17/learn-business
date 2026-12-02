"use client";

import { LAW_GLOSSARY, type LawCategory } from "@/data/law/glossary";
import { LAW_DRILLS, LAW_DRILL_GROUPS } from "@/data/law/drills";
import { maskTerm } from "@/data/study/drills";
import { makeDeck } from "@/components/study/deck";
import { Study } from "@/components/study/Study";

export const LAW_TOPICS: Record<LawCategory, { icon: string; title: string; about: string }> = {
  system: { icon: "🏛️", title: "The NZ legal system", about: "Acts, regulations and case law, statutory interpretation, the Disputes Tribunal and the courts, the Employment Relations Authority, precedent, the Waitangi Tribunal, limitation periods and personal grievances." },
  structures: { icon: "🏢", title: "Business structures and companies", about: "Joint liability, separate legal personality, the corporate veil, constitutions, ordinary and special resolutions, major transactions, minority buy-outs, prejudiced shareholders, shareholder agreements, pre-emption and the share register." },
  directors: { icon: "🧑‍⚖️", title: "Directors' duties", about: "Shadow directors, interested transactions and the interests register, reckless trading, distributions, the solvency certificate and health and safety officers." },
  contracts: { icon: "✍️", title: "Making contracts", about: "Contracts, offers and invitations to treat, acceptance and counter-offers, consideration, deeds, capacity and electronic signatures." },
  remedies: { icon: "🧩", title: "Contract problems and remedies", about: "Terms, misrepresentation, mistake, cancellation, damages, unfair terms and privity." },
  consumer: { icon: "🛒", title: "Consumer law", about: "Consumer guarantees, contracting out, unsubstantiated claims, unconscionable conduct and food control plans." },
  employment: { icon: "🧑‍🍳", title: "Employment law", about: "Employees and specified contractors, employment agreements, trial periods, good faith, wage deductions, unjustified dismissal, serious misconduct and restraints." },
  safety: { icon: "🦺", title: "Health, safety and accidents", about: "PCBUs, reasonably practicable, notifiable events and exemplary damages." },
  torts: { icon: "⚠️", title: "Torts: civil wrongs", about: "Torts, negligence, duty of care, negligent misstatement, occupiers, nuisance, defamation, honest opinion and vicarious liability." },
  property: { icon: "🔑", title: "Leases, property and security", about: "Commercial leases, quiet enjoyment, relief against cancellation, security interests, financing statements, retention of title, PMSIs and guarantors." },
};

/** Law's deck: its own save keys, so its progress is separate from the other courses' */
export const LAW_DECK = makeDeck({
  course: "law",
  storageKey: "law-study-v1",
  settingsKey: "law-study-settings-v1",
  fileName: "kowhai-law-progress",
  glossary: LAW_GLOSSARY,
  topics: LAW_TOPICS,
  topicOrder: Object.keys(LAW_TOPICS),
  parts: { 1: "1 · Legal system", 2: "2 · Structures", 3: "3 · Directors", 4: "4 · Contracts", 5: "5 · Remedies", 6: "6 · Consumer", 7: "7 · Employment", 8: "8 · Safety", 9: "9 · Torts", 10: "10 · Property" },
  aids: [],
  aidGroups: {},
  aidPart: () => 1,
  aidsForTerm: () => [],
  drills: LAW_DRILLS,
  drillGroups: LAW_DRILL_GROUPS,
  mask: maskTerm,
  exampleLabel: "💡 Example: ",
  exampleWords: "an example",
  drillsIntro: "Questions marked straight away, each explained with the section it comes from. They're made fresh each time, so there's always a new set.",
  exercises: [],
});

export function LawStudy() {
  return <Study deck={LAW_DECK} />;
}
