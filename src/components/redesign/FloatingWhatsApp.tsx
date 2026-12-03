import { HugeiconsIcon } from "@hugeicons/react";
import { WhatsappIcon } from "@hugeicons/core-free-icons";
import { WHATSAPP_MESSAGE_URL } from "@/data/contact";

/**
 * Always-visible WhatsApp bubble (bottom-right). The lowest-friction way to
 * reach out, one tap from anywhere on the page. Sits below the nav (z-30) and
 * the mobile menu so neither is ever covered.
 */
export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_MESSAGE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 z-20 flex items-center justify-center size-[56px] rounded-full shadow-[0_6px_20px_rgba(0,0,0,0.25)] transition-transform hover:scale-105 active:scale-95"
      style={{
        backgroundColor: "#25D366",
        bottom: "calc(20px + env(safe-area-inset-bottom))",
      }}
    >
      <span className="flex items-center justify-center text-white">
        <HugeiconsIcon icon={WhatsappIcon} size={30} />
      </span>
    </a>
  );
}
