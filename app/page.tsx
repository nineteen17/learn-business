import { SiteFrame } from "@/components/SiteFrame";
import { CourseChooser } from "@/components/CourseChooser";

export default function Home() {
  return (
    <SiteFrame>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
        <div className="text-sm font-semibold uppercase tracking-wider text-kowhai-700">Kōwhai · Learn Business</div>
        <h1 className="mt-1 text-4xl font-bold tracking-tight sm:text-5xl">What do you want to learn?</h1>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-stone-600">
          Each course answers one question about running a business, and works like an app of its own: its own lessons, glossary, flashcards and drills.
          Where it helps, they share one example: <strong>Kōwhai Café</strong>, a small New Zealand café run by Aroha and Ben.
        </p>
        <div className="mt-8">
          <CourseChooser />
        </div>
      </div>
    </SiteFrame>
  );
}
