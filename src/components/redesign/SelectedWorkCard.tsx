import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import type { SelectedWorkItem } from "@/data/homeContent";
import TagLabel from "./TagLabel";

export default function SelectedWorkCard({ item }: { item: SelectedWorkItem }) {
  const { title, statusLabel, statusBg, statusText, context, result, description, image, imageFit, tags, href, cardBg } =
    item;
  const buttonLabel = item.buttonLabel ?? "Read case study";
  const external = /^https?:\/\//.test(href);
  const imagePosition = item.imagePosition ?? "center top";

  return (
    <>
      {/* ---------- Mobile (below lg) ---------- */}
      <div
        className="lg:hidden rd-card-bg flex flex-col w-full rounded-[20px] p-4 shadow-[0_2px_10px_rgba(0,0,0,0.06)] dark:shadow-none dark:border dark:border-[color:var(--rd-card-border)]"
        style={{ backgroundColor: cardBg }}
      >
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          className={`relative w-full rounded-[12px] overflow-hidden shrink-0 aspect-[3232/2528] block ${
            imageFit === "contain" ? "rd-contain-bg bg-white" : ""
          }`}
        >
          <Image
            src={image}
            alt={title}
            fill
            quality={100}
            sizes="calc(100vw - 72px)"
            className={imageFit === "contain" ? "object-contain" : "object-cover"}
            style={imageFit === "contain" ? undefined : { objectPosition: imagePosition }}
          />
        </a>

        <div className="flex flex-col items-start gap-[8px] mt-4">
          <span
            className="flex items-center justify-center px-[10px] py-[4px] rounded-full shrink-0"
            style={{ backgroundColor: statusBg }}
          >
            <span
              className="font-[family-name:var(--font-dm-sans)] font-semibold text-[12px] whitespace-nowrap"
              style={{ color: statusText }}
            >
              {statusLabel}
            </span>
          </span>
          <span
            className="font-[family-name:var(--font-dm-sans)] font-medium text-[13px]"
            style={{ color: "var(--rd-text-muted)" }}
          >
            {context}
          </span>
        </div>

        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          className="w-full font-[family-name:var(--font-dm-sans)] font-semibold text-[20px] leading-[1.3] mt-3"
          style={{ color: "var(--rd-text)" }}
        >
          {title}
        </a>

        {result && (
          <span
            className="inline-flex items-center gap-[6px] mt-2 px-[10px] py-[5px] rounded-full font-[family-name:var(--font-dm-sans)] font-medium text-[12px] leading-none"
            style={{ backgroundColor: "var(--rd-cta-chip-bg)", color: "var(--rd-cta-text)" }}
          >
            <span className="size-[6px] rounded-full shrink-0" style={{ backgroundColor: "var(--rd-cta-text)" }} />
            {result}
          </span>
        )}

        <p
          className="w-full font-[family-name:var(--font-dm-sans)] text-[14px] leading-[1.55] mt-2 opacity-70"
          style={{ color: "var(--rd-text)" }}
        >
          {description}
        </p>

        <div className="flex flex-wrap gap-[8px] items-center mt-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="border-[1.4px] flex items-center justify-center px-[12px] h-[31px] rounded-[45px] shrink-0"
              style={{ borderColor: "var(--rd-chip-border)" }}
            >
              <span
                className="font-[family-name:var(--font-sans)] text-[13px] tracking-[-0.6px] whitespace-nowrap"
                style={{ color: "var(--rd-chip-text)" }}
              >
                <TagLabel>{tag}</TagLabel>
              </span>
            </span>
          ))}
        </div>

        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          className="flex gap-[8px] items-center justify-center w-full h-[52px] rounded-[12px] bg-[var(--rd-cta-bg)] hover:bg-[var(--rd-cta-bg-hover)] mt-4 transition-colors"
        >
          <span className="font-[family-name:var(--font-dm-sans)] font-semibold text-[16px] leading-[20px] text-white tracking-[-0.084px] whitespace-nowrap">
            {buttonLabel}
          </span>
          <span className="relative shrink-0 flex items-center text-white">
            <HugeiconsIcon icon={ArrowRight02Icon} size={18} />
          </span>
        </a>
      </div>

      {/* ---------- Desktop (lg and up) ---------- */}
      <div
        className="hidden lg:flex group rd-card-bg flex-col gap-[17px] items-start p-[32px] rounded-[17px] shrink-0 w-full transition-shadow hover:shadow-lg"
        style={{ backgroundColor: cardBg }}
      >
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          className={`relative w-full rounded-[12px] overflow-hidden shrink-0 aspect-[3232/2528] block ${
            imageFit === "contain" ? "rd-contain-bg bg-white" : ""
          }`}
        >
          <Image
            src={image}
            alt={title}
            fill
            quality={100}
            sizes="691px"
            className={`transition-transform duration-300 group-hover:scale-[1.03] ${
              imageFit === "contain" ? "object-contain" : "object-cover"
            }`}
            style={imageFit === "contain" ? undefined : { objectPosition: imagePosition }}
          />
        </a>

        <div className="flex flex-col gap-[12px] items-start px-[32px] py-[16px] w-full">
          <div className="flex flex-wrap gap-x-[12px] gap-y-[6px] items-center max-w-full">
            <span
              className="flex items-center justify-center px-[10px] py-[4px] rounded-full shrink-0"
              style={{ backgroundColor: statusBg }}
            >
              <span
                className="font-[family-name:var(--font-dm-sans)] font-semibold text-[12px] whitespace-nowrap"
                style={{ color: statusText }}
              >
                {statusLabel}
              </span>
            </span>
            <span
              className="font-[family-name:var(--font-dm-sans)] font-medium text-[14px] min-w-0 xl:whitespace-nowrap"
              style={{ color: "var(--rd-text-muted)" }}
            >
              {context}
            </span>
          </div>

          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className="w-full font-[family-name:var(--font-dm-sans)] font-semibold text-[32px] leading-normal hover:opacity-70 transition-opacity"
            style={{ color: "var(--rd-text)" }}
          >
            {title}
          </a>
          {result && (
            <span
              className="inline-flex items-center gap-[7px] px-[12px] py-[6px] rounded-full font-[family-name:var(--font-dm-sans)] font-medium text-[14px] leading-none"
              style={{ backgroundColor: "var(--rd-cta-chip-bg)", color: "var(--rd-cta-text)" }}
            >
              <span className="size-[7px] rounded-full shrink-0" style={{ backgroundColor: "var(--rd-cta-text)" }} />
              {result}
            </span>
          )}
          <p
            className="w-full font-[family-name:var(--font-dm-sans)] text-[18px] leading-normal opacity-60 tracking-[-0.27px]"
            style={{ color: "var(--rd-text)" }}
          >
            {description}
          </p>
        </div>

        <div className="flex flex-col items-start px-[32px] pb-[8px] w-full gap-[24px]">
          <div className="flex gap-[17px] items-center flex-wrap min-w-0 w-full">
            {tags.map((tag) => (
              <span
                key={tag}
                className="border-[1.4px] flex items-center justify-center px-[22px] py-[8px] rounded-[45px] shrink-0"
                style={{ borderColor: "var(--rd-chip-border)" }}
              >
                <span
                  className="font-[family-name:var(--font-sans)] text-[16px] tracking-[-0.736px] whitespace-nowrap"
                  style={{ color: "var(--rd-chip-text)" }}
                >
                  <TagLabel>{tag}</TagLabel>
                </span>
              </span>
            ))}
          </div>

          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className="flex gap-[8px] items-center justify-center w-full h-[56px] rounded-[12px] bg-[var(--rd-cta-bg)] hover:bg-[var(--rd-cta-bg-hover)] transition-colors"
          >
            <span className="font-[family-name:var(--font-dm-sans)] font-semibold text-[17px] leading-[20px] text-white tracking-[-0.084px] whitespace-nowrap">
              {buttonLabel}
            </span>
            <span className="relative shrink-0 flex items-center text-white transition-transform group-hover:translate-x-[3px]">
              <HugeiconsIcon icon={ArrowRight02Icon} size={20} />
            </span>
          </a>
        </div>
      </div>
    </>
  );
}
