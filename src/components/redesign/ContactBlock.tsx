import { HugeiconsIcon } from "@hugeicons/react";
import {
  Calendar01Icon,
  Linkedin01Icon,
  Behance01Icon,
  GithubIcon,
  WhatsappIcon,
  Download04Icon,
} from "@hugeicons/core-free-icons";
import {
  EMAIL,
  LINKEDIN_URL,
  BEHANCE_URL,
  GITHUB_URL,
  WHATSAPP_MESSAGE_URL,
  CALENDLY_URL,
  CV_PATH,
} from "@/data/contact";

export default function ContactBlock() {
  return (
    <div className="bg-[#121212] flex flex-col gap-[20px] items-start w-full rounded-[24px] px-6 lg:px-[40px] py-8 lg:py-[48px]">
      <p className="font-[family-name:var(--font-dm-sans)] font-medium text-[13px] text-[#a6a399] tracking-[1.04px]">
        LET’S WORK TOGETHER
      </p>
      <p className="font-[family-name:var(--font-dm-sans)] font-semibold text-[26px] lg:text-[32px] text-white leading-normal">
        Have a product to build or a role to fill? Let’s talk.
      </p>

      {/* Primary ways to reach out: book a call, or chat on WhatsApp. */}
      <div className="flex flex-wrap gap-[12px] items-center">
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rd-cta flex gap-[10px] items-center justify-center px-[24px] py-[16px] rounded-[32px] shrink-0"
        >
          <span className="font-[family-name:var(--font-dm-sans)] font-semibold text-[14px] text-white tracking-[0.014px] whitespace-nowrap">
            Book a call
          </span>
          <span className="relative shrink-0 flex items-center text-white">
            <HugeiconsIcon icon={Calendar01Icon} size={22} />
          </span>
        </a>
        <a
          href={WHATSAPP_MESSAGE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex gap-[10px] items-center justify-center px-[24px] py-[16px] rounded-[32px] shrink-0 transition-opacity hover:opacity-90"
          style={{ backgroundColor: "#25D366" }}
        >
          <span className="relative shrink-0 flex items-center" style={{ color: "#0a0a0a" }}>
            <HugeiconsIcon icon={WhatsappIcon} size={22} />
          </span>
          <span
            className="font-[family-name:var(--font-dm-sans)] font-semibold text-[14px] tracking-[0.014px] whitespace-nowrap"
            style={{ color: "#0a0a0a" }}
          >
            Chat on WhatsApp
          </span>
        </a>
      </div>

      {/* Reassurance plus the quieter email option for recruiters. */}
      <div className="flex flex-wrap gap-x-[10px] gap-y-[4px] items-center">
        <span className="font-[family-name:var(--font-dm-sans)] text-[14px] text-[#a6a399]">
          Free 30-min intro, no pressure. Prefer email?
        </span>
        <a
          href={`mailto:${EMAIL}`}
          className="font-[family-name:var(--font-dm-sans)] font-medium text-[15px] text-white whitespace-nowrap hover:opacity-80 transition-opacity"
        >
          {EMAIL}
        </a>
      </div>

      {/* Secondary profile links. */}
      <div className="flex flex-wrap gap-x-[24px] gap-y-[8px] items-center">
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-[6px] font-[family-name:var(--font-dm-sans)] font-medium text-[15px] text-[#bfbdb2] hover:text-white transition-colors"
        >
          <HugeiconsIcon icon={Linkedin01Icon} size={16} />
          LinkedIn
        </a>
        <a
          href={BEHANCE_URL}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-[6px] font-[family-name:var(--font-dm-sans)] font-medium text-[15px] text-[#bfbdb2] hover:text-white transition-colors"
        >
          <HugeiconsIcon icon={Behance01Icon} size={16} />
          Behance
        </a>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-[6px] font-[family-name:var(--font-dm-sans)] font-medium text-[15px] text-[#bfbdb2] hover:text-white transition-colors"
        >
          <HugeiconsIcon icon={GithubIcon} size={16} />
          GitHub
        </a>
        <a
          href={CV_PATH}
          download="Tsolaye-Eyeoyibo-CV.pdf"
          className="flex items-center gap-[6px] font-[family-name:var(--font-dm-sans)] font-medium text-[15px] text-[#bfbdb2] hover:text-white transition-colors"
        >
          <HugeiconsIcon icon={Download04Icon} size={16} />
          Download CV
        </a>
      </div>
    </div>
  );
}
