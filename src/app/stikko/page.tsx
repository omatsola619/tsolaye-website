import Image from "next/image";
import type { Metadata } from "next";
import CaseStudyNav from "@/components/work/CaseStudyNav";

export const metadata: Metadata = {
  title: "Stikko: Case Study",
  description:
    "Stikko is a pocket-money app for kids aged 8 to 13 where every $10 saved becomes a sticker, so saving feels like something a child can see and count.",
};

const P = "/redesign/work/stikko";

const PROTOTYPE_URL =
  "https://www.figma.com/proto/nY62rjg6h69Fbrw7qFc0g7/Stikko?page-id=14%3A18&node-id=93-1165&starting-point-node-id=93%3A1165";
const BEHANCE_URL = "https://www.behance.net/gallery/259273929/Stikko-Kids-Pocket-Money-App";

// Case study slides, exported at 2x (2800px wide) from the Stikko website deck in Figma.
const slides = [
  { file: "01-hero.jpg", h: 2191, alt: "Stikko: a money app for kids aged 8 to 13, where every $10 saved becomes a sticker" },
  { file: "02-overview.jpg", h: 2848, alt: "Overview: solo designer for BuildRhive, 4 to 6 weeks, and what I did" },
  { file: "03-meet-zara.jpg", h: 2412, alt: "Two people, one yes: Zara, 9, her mum, and Stikko the guide" },
  { file: "04-problem.jpg", h: 4900, alt: "The problem: small amounts don't feel like progress, with the desk research behind it" },
  { file: "05-questions.jpg", h: 3786, alt: "The questions, the three design goals, and user and business goals" },
  { file: "06-ideas-dropped.jpg", h: 2944, alt: "Ideas I dropped and why" },
  { file: "07-concepts.jpg", h: 3764, alt: "Three approaches to the same job: money-first, chore-first and the goal-first sticker book" },
  { file: "08-one-sticker-ten.jpg", h: 3916, alt: "Decision 1: one sticker equals $10, and targets round up to the next $10" },
  { file: "09-save-frame.jpg", h: 5120, alt: "Saving became something to see: saving $10, frame by frame" },
  { file: "10-save-details.jpg", h: 3488, alt: "Nothing moves until she checks: the review step, saving and the counted sticker" },
  { file: "11-ask-first.jpg", h: 2998, alt: "Decision 2: Zara asks Mum before buying an $8 comic" },
  { file: "12-mums-phone.jpg", h: 3014, alt: "Mum says yes from her lock screen with press and hold and Face ID" },
  { file: "13-its-hers.jpg", h: 3112, alt: "4:16, it's hers: Zara pays and Home shows the new number" },
  { file: "14-try-it.jpg", h: 3538, alt: "Try it: four steps through the clickable Figma prototype" },
  { file: "15-proof.jpg", h: 4598, alt: "Proof: recorded walkthroughs with 4 children and 3 parents, results, five fixes and what I will measure in Mixpanel" },
  { file: "16-system.jpg", h: 3418, alt: "The design system, what I learned and what is next" },
  { file: "17-mascot.jpg", h: 2800, alt: "Mascot study: the expressions that guide the child" },
];

export default function StikkoCaseStudy() {
  return (
    <div className="bg-[#1b1d2b] min-h-screen">
      <CaseStudyNav />

      <main className="max-w-[1400px] mx-auto">
        <h1 className="sr-only">Stikko: a pocket-money app where every $10 saved becomes a sticker</h1>
        {slides.map((s, i) => (
          <Image
            key={s.file}
            src={`${P}/${s.file}`}
            alt={s.alt}
            width={2800}
            height={s.h}
            quality={95}
            priority={i === 0}
            sizes="(min-width: 1400px) 1400px, 100vw"
            className="block w-full h-auto"
          />
        ))}

        {/* CTA */}
        <section className="bg-[#f9f9fa] flex flex-col sm:flex-row items-center justify-center gap-[12px] py-[48px] px-5">
          <a
            href={PROTOTYPE_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-start gap-[8px] bg-[#121212] text-white rounded-[8px] px-[20px] py-[12px] text-[14px] font-medium leading-normal whitespace-nowrap font-[family-name:var(--font-dm-sans)] hover:opacity-90 transition-opacity"
          >
            <span>Try the prototype</span>
            <span className="font-[family-name:var(--font-inter)]">→</span>
          </a>
          <a
            href={BEHANCE_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-start gap-[8px] bg-white text-[#121212] border border-[#e3e3e6] rounded-[8px] px-[20px] py-[12px] text-[14px] font-medium leading-normal whitespace-nowrap font-[family-name:var(--font-dm-sans)] hover:bg-[#f2f2f4] transition-colors"
          >
            <span>View on Behance</span>
            <span className="font-[family-name:var(--font-inter)]">→</span>
          </a>
        </section>
      </main>
    </div>
  );
}
