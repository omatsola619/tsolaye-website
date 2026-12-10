import { HugeiconsIcon } from "@hugeicons/react";
import { Mail01Icon } from "@hugeicons/core-free-icons";
import { EMAIL } from "@/data/contact";

/**
 * Email link in the nav. Two shapes from one component:
 * - showLabel: a bordered pill with the mail icon + "Email me" (used on desktop,
 *   where there is room for the supporting text next to Download CV).
 * - default: a circular icon button matching the ThemeToggle container exactly
 *   (used on mobile, where the nav stays compact).
 */
export default function EmailNavButton({ showLabel = false }: { showLabel?: boolean }) {
  if (showLabel) {
    return (
      <a
        href={`mailto:${EMAIL}`}
        aria-label="Email me"
        className="flex items-center gap-[8px] h-[40px] px-[14px] rounded-full shrink-0 border transition-opacity hover:opacity-70"
        style={{ borderColor: "var(--rd-border)", color: "var(--rd-text)" }}
      >
        <HugeiconsIcon icon={Mail01Icon} size={18} />
        <span className="font-[family-name:var(--font-dm-sans)] font-medium text-[15px] whitespace-nowrap">
          Email me
        </span>
      </a>
    );
  }

  return (
    <a
      href={`mailto:${EMAIL}`}
      aria-label="Email me"
      className="flex items-center justify-center size-[40px] rounded-full shrink-0 border transition-opacity hover:opacity-70"
      style={{
        borderColor: "var(--rd-border)",
        color: "var(--rd-text)",
      }}
    >
      <HugeiconsIcon icon={Mail01Icon} size={18} />
    </a>
  );
}
