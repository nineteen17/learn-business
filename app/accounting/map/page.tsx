import { PageHeader } from "@/components/learn/bits";
import { AccountingMap } from "@/components/map/AccountingMap";
import { ToolGuide } from "@/components/learn/ToolGuide";
import { GLOSSARY } from "@/data/glossary";
import { accountingMenu } from "@/lib/courseMenus";
import { ACCOUNTING_BLURBS, ACCOUNTING_MAP_EXTRA } from "@/lib/study/mapPages";
import { buildMap, foldLessons } from "@/lib/study/map";
import { PAGE } from "@/lib/ui";

export const metadata = { title: "Mind map – Kōwhai Café" };

export default function MapPage() {
  const part = Object.fromEntries(GLOSSARY.map((e) => [e.key, e.part]));
  // the four teaching Parts; terms explained on tool and reference pages join the Part they belong to
  const parts = foldLessons(buildMap(accountingMenu(), GLOSSARY.map((e) => ({ key: e.key, href: e.href })), ACCOUNTING_MAP_EXTRA, ACCOUNTING_BLURBS), 4, (k) => part[k]);
  return (
    <div className={PAGE}>
      <PageHeader eyebrow="Practise" title="Mind map">
        Every term in the course, under the lesson that teaches it. <strong>Explore</strong> to see how the course fits together; <strong>Recall</strong> to test yourself on what each term means.
      </PageHeader>
      <div className="mb-6">
        <ToolGuide
          what={<>The course as a map. Each Part branches into its lessons, and each lesson into the terms it teaches. Tools and reference pages that explain terms, such as Ratios or Tax losses, sit in the Part they belong to.</>}
          steps={[
            <>Pick a Part with the buttons above the map.</>,
            <>Tap a lesson: its terms branch out to the right, and a one-line description of the lesson shows below the map.</>,
            <>Tap a term to see what it means. <strong>Example and more</strong> shows its full flashcard; <strong>Open the lesson</strong> takes you to where it&apos;s taught.</>,
            <>To test yourself, switch to <strong>Recall</strong> and pick a lesson. First name its terms (they show as &ldquo;?&rdquo;). Then, for each one, say what it means before you show it, and mark <strong>Forgot</strong> or <strong>Got it</strong>.</>,
            <><strong>When to use it:</strong> Continue comes first, every day. Use Recall after you&apos;ve finished a lesson or Part, ideally a day or more later. Glance at Explore before starting a Part to see what&apos;s coming, or any time you&apos;re unsure where something fits.</>,
          ]}
          readTitle="Reading the map"
          read={<>
            The dot beside each term is how far you&apos;ve got with its flashcard: <strong>grey</strong> not studied yet, <strong>amber</strong> learning, <strong>green</strong> known (recalled well a week or more apart).
            {" "}Recall answers are saved as flashcard reviews, so a term you forget comes back sooner in Continue.
            {" "}Looking around the map helps you find your way and see how things connect, but it doesn&apos;t make them stick on its own: recalling does.
          </>}
        />
      </div>
      <AccountingMap parts={parts} />
    </div>
  );
}
