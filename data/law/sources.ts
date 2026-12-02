/**
 * Every source the Business law course cites. The link rule (docs/LAW.md, the user's rule of 2 December 2026):
 * every law the course states has a link to its official text, so it can be checked.
 * - Acts: the section on legislation.govt.nz, recorded with its number, heading and anchor (lib/nz/law.ts lawUrl).
 *   `npm run law` checks each one still exists with the same heading and hasn't been amended since it was read.
 * - Cases, guidance and bills: a link on an official site, plus `check`, text that must appear on the page.
 *   `npm run law-links` fetches each link and looks for it. A site that blocks automated access (BAILII) is
 *   marked `robots: false`; its link is still given for readers, and the checker lists it as checked by hand.
 * tests/law-course.test.ts enforces the rule on every build.
 *
 * Each section's text was read on legislation.govt.nz on 2 December 2026, at the version shown in lib/nz/law.ts ACTS.
 * Line format matters: scripts/law-check.mjs and scripts/law-links.mjs read this file as text.
 */
import { ACTS, lawUrl, sectionLabel, type ActKey } from "@/lib/nz/law";

export type LawSourceKind = "act" | "case" | "guidance" | "bill" | "textbook";

export interface SectionRef {
  act: ActKey;
  section: string;
  heading: string;
  anchor: string;
}

export interface LawSource {
  kind: LawSourceKind;
  title: string;
  url: string;
  /** what it says or decided, in plain words */
  says: string;
  /** for an Act */
  ref?: SectionRef;
  /** for anything else: text that must appear on the linked page */
  check?: string;
  /** the site blocks automated checks; the link is for readers */
  robots?: false;
}

const sec = (ref: SectionRef, says: string): LawSource => ({
  kind: "act",
  title: `${ACTS[ref.act].name}, ${sectionLabel({ ...ref, says })} "${ref.heading}"`,
  url: lawUrl({ ...ref, says }),
  says,
  ref,
});

export const LAW_SOURCES = {
  /* ───────────── Part 1 · the legal system ───────────── */
  legislationMeaning: sec({ act: "legislation", section: "10", heading: "How to ascertain meaning of legislation", anchor: "DLM7298193" },
    "The meaning of legislation must be worked out from its text, in the light of its purpose and its context."),
  gstImposed: sec({ act: "gst", section: "8", heading: "Imposition of goods and services tax on supply", anchor: "DLM82299" },
    "GST is charged at 15% on goods and services supplied in New Zealand by a registered person in the course of their taxable activity."),
  dtJurisdiction: sec({ act: "disputes", section: "10", heading: "Jurisdiction of Tribunal", anchor: "DLM133638" },
    "The Disputes Tribunal hears claims founded on contract, and claims in tort for loss of or damage to property, where the total sought is no more than $60,000 (raised from $30,000 by the Disputes Tribunal Amendment Act 2025)."),
  dtOrders: sec({ act: "disputes", section: "19", heading: "Orders of Tribunal", anchor: "DLM133657" },
    "The Tribunal can order a party to pay money, deliver property or do work, and can vary or set aside an agreement that is harsh or unconscionable, or was induced by fraud, misrepresentation or mistake."),
  dcCivil: sec({ act: "districtCourt", section: "74", heading: "General civil jurisdiction", anchor: "DLM6942370" },
    "The District Court hears civil claims where the amount claimed, or the value of the property in dispute, is no more than $350,000."),
  hcJurisdiction: sec({ act: "seniorCourts", section: "12", heading: "Jurisdiction of High Court", anchor: "DLM5759318" },
    "The High Court has the jurisdiction needed to administer the laws of New Zealand: it can hear any civil claim, whatever the amount."),
  scContinued: sec({ act: "seniorCourts", section: "66", heading: "Supreme Court continued", anchor: "DLM5759403" },
    "The Supreme Court is New Zealand's final court, hearing appeals on important legal matters, including those relating to the Treaty of Waitangi, that the Privy Council used to decide."),
  scLeave: sec({ act: "seniorCourts", section: "74", heading: "Criteria for leave to appeal", anchor: "DLM5759413" },
    "The Supreme Court hears an appeal only with its permission (leave), given when it is in the interests of justice: for example, a matter of general or public importance, or a possible substantial miscarriage of justice."),
  eraJurisdiction: sec({ act: "era", section: "161", heading: "Jurisdiction", anchor: "DLM60939" },
    "The Employment Relations Authority has exclusive jurisdiction over employment relationship problems, such as disputes about an employment agreement and personal grievances."),
  eraGrievance: sec({ act: "era", section: "114", heading: "Raising personal grievance", anchor: "DLM60354" },
    "An employee must raise a personal grievance with the employer within 90 days of the action (or of learning of it, if later), or 12 months for sexual harassment, unless the employer agrees or the Authority gives leave in exceptional circumstances."),
  accBar: sec({ act: "acc", section: "317", heading: "Proceedings for personal injury", anchor: "DLM103473" },
    "No one can sue in a New Zealand court for damages arising from a personal injury that ACC covers. Claims for property damage and personal grievances are not barred."),
  limMoney: sec({ act: "limitation", section: "11", heading: "Defence to money claim filed after applicable period", anchor: "DLM2033200" },
    "A money claim filed 6 years or more after the act or omission it's based on can be defended as too late. If the claimant learned of the claim late, they have 3 years from that late knowledge date, but never more than 15 years from the act or omission."),
  limLate: sec({ act: "limitation", section: "14", heading: "Late knowledge date (when claimant has late knowledge) defined", anchor: "DLM2033207" },
    "The late knowledge date is when the claimant learned (or reasonably should have learned) that the act had happened, who was responsible and, where it matters, that they had suffered loss."),
  treatyFunctions: sec({ act: "treaty", section: "5", heading: "Functions of Tribunal", anchor: "DLM435510" },
    "The Waitangi Tribunal inquires into claims and makes recommendations; it can also report on proposed legislation referred to it."),
  treatyClaims: sec({ act: "treaty", section: "6", heading: "Jurisdiction of Tribunal to consider claims", anchor: "DLM435515" },
    "Māori may claim to the Tribunal that they are prejudiced by legislation, or by a policy, act or omission of the Crown, that is inconsistent with the principles of the Treaty."),
  tmAbsolute: sec({ act: "trademarks", section: "17", heading: "Absolute grounds for not registering trade mark: general", anchor: "DLM164459" },
    "The Commissioner must not register a trade mark whose use or registration would be likely to offend a significant section of the community, including Māori."),
  tmAdvisory: sec({ act: "trademarks", section: "178", heading: "Function of advisory committee", anchor: "DLM165216" },
    "A Māori advisory committee advises whether a trade mark that is, or appears to be, derived from a Māori sign, including text and imagery, is likely to be offensive to Māori."),

  /* ───────────── Part 2 · business structures and companies ───────────── */
  plaDefinition: sec({ act: "partnership", section: "8", heading: "Definition of partnership", anchor: "LMS205985" },
    "A partnership is the relationship between people carrying on a business in common with a view to profit."),
  plaProfits: sec({ act: "partnership", section: "14", heading: "Effect of receiving share of profits", anchor: "LMS205994" },
    "Someone who receives a share of a business's profits is presumed to be a partner, unless the evidence shows otherwise; a share of profits doesn't by itself make them one."),
  plaLiability: sec({ act: "partnership", section: "22", heading: "Liability of partners for firm’s debts and obligations", anchor: "LMS206010" },
    "Each partner is liable, jointly with the others, for all the firm's debts and obligations incurred while they are a partner."),
  coEssential: sec({ act: "companies", section: "10", heading: "Essential requirements", anchor: "DLM320108" },
    "A company must have a name, at least 1 share, at least 1 shareholder and at least 1 director, one of whom lives in New Zealand (or in an enforcement country such as Australia)."),
  coSeparate: sec({ act: "companies", section: "15", heading: "Separate legal personality", anchor: "DLM320115" },
    "A company is a legal entity in its own right, separate from its shareholders, until it is removed from the register."),
  coCapacity: sec({ act: "companies", section: "16", heading: "Capacity and powers", anchor: "DLM320117" },
    "A company has full capacity to carry on any business, do any act and enter into any transaction."),
  coShareholderLiability: sec({ act: "companies", section: "97", heading: "Liability of shareholders", anchor: "DLM320464" },
    "A shareholder is not liable for the company's obligations just because they are a shareholder. Their liability is limited to any amount unpaid on their shares and a few other set cases."),
  coNoConstitution: sec({ act: "companies", section: "26", heading: "No requirement for company to have constitution", anchor: "DLM320131" },
    "A company may have a constitution, but doesn't have to. Without one, the Act's default rules apply."),
  coConstitutionEffect: sec({ act: "companies", section: "31", heading: "Effect of constitution", anchor: "DLM320137" },
    "A constitution binds the company and each shareholder, and each shareholder to the others, but has no effect where it conflicts with the Act."),
  coShareRights: sec({ act: "companies", section: "36", heading: "Rights and powers attaching to shares", anchor: "DLM320143" },
    "Unless the constitution or terms of issue say otherwise, each share gives 1 vote (including on appointing or removing a director), an equal share of dividends, and an equal share of any surplus on a liquidation."),
  coInterpretation: sec({ act: "companies", section: "2", heading: "Interpretation", anchor: "DLM319576" },
    "A special resolution is one approved by 75% of the votes of shareholders entitled to vote and voting (or a higher majority if the constitution says so)."),
  coOrdinary: sec({ act: "companies", section: "105", heading: "Exercise of powers by ordinary resolution", anchor: "DLM320482" },
    "Unless the Act or constitution says otherwise, shareholders exercise their powers by ordinary resolution: a simple majority of the votes of those entitled to vote and voting."),
  coSpecial: sec({ act: "companies", section: "106", heading: "Powers exercised by special resolution", anchor: "DLM320483" },
    "Adopting, changing or revoking a constitution, approving a major transaction or an amalgamation, and putting the company into liquidation all need a special resolution."),
  coBuyout: sec({ act: "companies", section: "110", heading: "Shareholder may require company to purchase shares", anchor: "DLM320496" },
    "A shareholder who voted all their shares against certain special resolutions (such as a major transaction or an amalgamation) can require the company to buy their shares."),
  coPrejudiced: sec({ act: "companies", section: "174", heading: "Prejudiced shareholders", anchor: "DLM320835" },
    "A shareholder treated in a way that is oppressive, unfairly discriminatory or unfairly prejudicial can ask the court for any order it thinks just, including that their shares be bought or the company be put into liquidation."),
  coMajor: sec({ act: "companies", section: "129", heading: "Major transactions", anchor: "DLM320644" },
    "A major transaction (buying, or selling, assets worth more than half the value of the company's assets) needs a special resolution."),
  coRemoveDirector: sec({ act: "companies", section: "156", heading: "Removal of directors", anchor: "DLM320699" },
    "Subject to the constitution, shareholders can remove a director by ordinary resolution at a meeting called for that purpose."),
  coRemoved: sec({ act: "companies", section: "324", heading: "Property of company removed from register", anchor: "DLM322850" },
    "Property a company still owns when it is removed from the register passes to the Crown."),
  coService: sec({ act: "companies", section: "387", heading: "Service of documents on companies in legal proceedings", anchor: "DLM323270" },
    "Court documents can be served on a company by leaving them at its registered office or address for service, or by delivering them to a director named on the register."),
  coTransfer: sec({ act: "companies", section: "84", heading: "Transfer of shares", anchor: "DLM320442" },
    "Subject to the constitution, shares are transferred by entering the new holder's name on the share register, after a signed transfer form is delivered to the company."),
  coRegister: sec({ act: "companies", section: "87", heading: "Company to maintain share register", anchor: "DLM320447" },
    "A company must keep a share register recording the shares it has issued and who holds them."),
  coRecords: sec({ act: "companies", section: "189", heading: "Company records", anchor: "DLM320862" },
    "A company must keep at its registered office its constitution, 7 years of shareholders' and directors' minutes and resolutions, an interests register, its share register and other records."),
  coAnnualReturn: sec({ act: "companies", section: "214", heading: "Annual return", anchor: "DLM321131" },
    "The board must file an annual return with the Registrar each year, during the month allocated to the company."),
  coInspection: sec({ act: "companies", section: "216", heading: "Inspection of company records by shareholders", anchor: "DLM321137" },
    "Shareholders can inspect the company's shareholder minutes and certain other records on written notice."),

  /* ───────────── cases ───────────── */
  salomon: { kind: "case", title: "Salomon v A Salomon & Co Ltd [1896] UKHL 1, [1897] AC 22 (House of Lords)", url: "https://www.bailii.org/uk/cases/UKHL/1896/1.html", robots: false,
    says: "A company properly formed is a separate person from its shareholders, even when one person holds almost every share: Mr Salomon wasn't personally liable for the company's debts, and his secured loan to it ranked ahead of its unsecured creditors." },
  leeAirFarming: { kind: "case", title: "Lee v Lee's Air Farming Ltd [1960] UKPC 33, [1961] AC 12 (Privy Council, on appeal from New Zealand)", url: "https://www.bailii.org/uk/cases/UKPC/1960/1960_33.html", robots: false,
    says: "Mr Lee held almost all the shares in his Canterbury aerial top-dressing company and was its governing director, and was also employed by it as its chief pilot. When he was killed flying for it, the Privy Council held he had been the company's employee, so his widow could claim workers' compensation: the company was a separate person able to contract with him." },
  prest: { kind: "case", title: "Prest v Petrodel Resources Ltd [2013] UKSC 34 (UK Supreme Court)", url: "https://www.supremecourt.uk/cases/uksc-2013-0004", check: "Prest",
    says: "Courts may set aside (\"pierce\") a company's separate personality only in very limited circumstances: where someone deliberately evades an existing legal obligation, or frustrates its enforcement, by putting a company they control in the way. A UK decision, persuasive but not binding in New Zealand." },

  /* ───────────── guidance ───────────── */
  courtsPrecedent: { kind: "guidance", title: "Courts of New Zealand, \"Structure of the court system\"", url: "https://www.courtsofnz.govt.nz/about-the-judiciary/structure-of-the-court-system", check: "rule of precedent",
    says: "A decision of a higher court binds lower courts, and Supreme Court decisions bind all other courts; legally similar cases are generally decided the same way. This is the rule of precedent." },
  dtGuide: { kind: "guidance", title: "Disputes Tribunal of New Zealand (Ministry of Justice)", url: "https://www.disputestribunal.govt.nz/", check: "$60,000",
    says: "The Tribunal settles small claims up to $60,000. Hearings are informal; you usually represent yourself, lawyers can't represent you, and there are no judges (referees decide)." },
  waitangiTribunal: { kind: "guidance", title: "Waitangi Tribunal, \"The Tribunal\"", url: "https://www.waitangitribunal.govt.nz/en/about/about-the-waitangi-tribunal/about-the-tribunal", check: "Commission of Inquiry",
    says: "The Tribunal is a standing commission of inquiry. It reports on whether claims against the Crown are well founded and recommends what the Crown should do; many recommendations have been implemented by governments." },
  waitangiPrinciples: { kind: "guidance", title: "Waitangi Tribunal, \"The Tribunal and the treaty\"", url: "https://www.waitangitribunal.govt.nz/en/about/the-treaty/about-the-tribunal-and-the-treaty", check: "single set",
    says: "The Tribunal decides whether Crown actions breach Treaty principles, and which principles apply, claim by claim: it has no single fixed set of principles." },
  bizStructures: { kind: "guidance", title: "business.govt.nz, \"Choosing the right business structure\"", url: "https://www.business.govt.nz/strategy-and-performance/choosing-the-right-business-structure", check: "personally responsible for all debts",
    says: "Most NZ businesses are sole traders, companies or partnerships. A sole trader is personally responsible for all the business's debts, and can find it harder to raise investment or sell the business." },
  bizCompany: { kind: "guidance", title: "business.govt.nz, \"Starting a company\"", url: "https://www.business.govt.nz/strategy-and-performance/choosing-the-right-business-structure/starting-a-company", check: "shareholder agreement",
    says: "Shareholders should set out how the company will be owned and run in a shareholder agreement, with an advisor's help." },
  coAnnualGuide: { kind: "guidance", title: "Companies Register, \"Completing an annual return\"", url: "https://companies-register.companiesoffice.govt.nz/help-centre/company-annual-returns/completing-an-annual-return/", check: "filing month",
    says: "The annual return confirms the company is still active and its details are right. It's due every year in the company's filing month; if it isn't filed, the Registrar may remove the company from the register." },
} satisfies Record<string, LawSource>;

export type LawSourceId = keyof typeof LAW_SOURCES;
export const LAW_SOURCE_MAP: Record<string, LawSource> = LAW_SOURCES;

/** official sites a link may point to */
export const OFFICIAL_DOMAINS = [
  "legislation.govt.nz", "courtsofnz.govt.nz", "justice.govt.nz", "disputestribunal.govt.nz", "waitangitribunal.govt.nz",
  "business.govt.nz", "companiesoffice.govt.nz", "employment.govt.nz", "worksafe.govt.nz", "comcom.govt.nz", "privacy.org.nz",
  "iponz.govt.nz", "mbie.govt.nz", "mpi.govt.nz", "acc.co.nz", "fma.govt.nz", "ird.govt.nz", "parliament.nz", "beehive.govt.nz",
  "supremecourt.uk", "caselaw.nationalarchives.gov.uk", "bailii.org", "openstax.org",
];
