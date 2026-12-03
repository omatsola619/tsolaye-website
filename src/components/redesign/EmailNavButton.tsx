import { HugeiconsIcon } from "@hugeicons/react";
import { Mail01Icon } from "@hugeicons/core-free-icons";
import { EMAIL } from "@/data/contact";

/**
 * Email as a circular icon button in the nav, matching the ThemeToggle
 * container exactly. Replaces the "Email me" text link that used to sit in the
 * hero, so the hero keeps a single primary call to action.
 */
export default function EmailNavButton() {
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
