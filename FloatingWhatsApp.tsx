import { CONTACT } from "@/data/site";
import { useScrolled } from "@/hooks/useScrollProgress";
import { cn } from "@/utils/cn";
import { WhatsappIcon } from "./Icons";

export function FloatingWhatsApp() {
  const scrolled = useScrolled(500);

  return (
    <a
      href={CONTACT.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={cn(
        "group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#25D366] py-3 pl-3 pr-3 text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)] transition-all duration-400 hover:bg-[#1ebe5b] sm:bottom-7 sm:right-7",
        scrolled
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      )}
    >
      <span className="absolute inset-0 -z-10 animate-pulse-ring rounded-full bg-[#25D366]/40" />
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
        <WhatsappIcon className="h-5 w-5" />
      </span>
      <span className="hidden pr-1 text-sm font-bold sm:block">Chat with us</span>
    </a>
  );
}
