import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./ui/icons";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-7 bottom-7 z-40 hidden h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition hover:scale-105 md:grid"
    >
      <span className="animate-pulse-ring absolute inset-0 rounded-full border-2 border-[#25D366]" />
      <WhatsAppIcon className="relative h-7 w-7" />
    </a>
  );
}
