import Image from "next/image";
import type { Metadata } from "next";
import CaseStudyNav from "@/components/work/CaseStudyNav";

export const metadata: Metadata = {
  title: "Stikko: Case Study",
  description:
    "Stikko is a pocket-money app for kids where every $10 saved becomes a sticker, so saving feels like something a child can hold and count.",
};

const P = "/redesign/work/stikko";

// Case study slides, exported at 4x (5600px wide) from the Stikko deck.
const slides = [
  { file: "01-problem.jpg", h: 6976, alt: "The problem: a balance and a progress bar mean nothing to a nine-year-old" },
  { file: "02-characters.jpg", h: 4824, alt: "Meet Zara, a nine-year-old saver, and her mum" },
  { file: "03-idea.jpg", h: 6316, alt: "The idea: every $10 saved becomes a sticker a child can see and keep" },
  { file: "04-save-frame.jpg", h: 10240, alt: "Saving frame by frame: the sticker fills in as money is put away" },
  { file: "05-save-details.jpg", h: 6976, alt: "Saving the details: clear, child-friendly money language" },
  { file: "06-ask-first.jpg", h: 5996, alt: "Ask first: a child asks before spending, instead of being blocked" },
  { file: "07-mums-phone.jpg", h: 6028, alt: "On mum's phone: a parent approves a spend with Face ID" },
  { file: "08-its-hers.jpg", h: 6224, alt: "It's hers: the child sees that the money and the yes are their own" },
  { file: "09-tested.jpg", h: 7868, alt: "Tested and fixed: seven people, two tasks, ten fixes, with the results" },
  { file: "10-system.jpg", h: 6592, alt: "The design system behind Stikko and what comes next" },
  { file: "11-footer.jpg", h: 4400, alt: "Stikko: pocket money for kids, every $10 saved becomes a sticker" },
];

export default function StikkoCaseStudy() {
  return (
    <div className="bg-[#f3fbf6] min-h-screen">
      <CaseStudyNav />

      <main className="max-w-[1400px] mx-auto">
        <h1 className="sr-only">Stikko: a pocket-money app where every $10 saved becomes a sticker</h1>
        {slides.map((s, i) => (
          <Image
            key={s.file}
            src={`${P}/${s.file}`}
            alt={s.alt}
            width={5600}
            height={s.h}
            quality={95}
            priority={i === 0}
            sizes="(min-width: 1400px) 1400px, 100vw"
            className="block w-full h-auto"
          />
        ))}
      </main>
    </div>
  );
}
