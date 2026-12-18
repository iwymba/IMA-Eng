"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Phone, Ticket } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./ui/icons";

/** Sticky bottom bar on phones: the three things mobile visitors want most. */
export function MobileActionBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          aria-label="Quick actions"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={{ type: "spring", damping: 28, stiffness: 300 }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/90 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"
        >
          <div className="mx-auto grid max-w-md grid-cols-[1fr_1fr_1.35fr] gap-2">
            <a
              href={`tel:${site.phone.tel}`}
              className="flex min-h-12 flex-col items-center justify-center rounded-2xl text-[11px] font-semibold text-fg transition active:scale-95 active:bg-soft"
            >
              <Phone className="h-5 w-5 text-primary" />
              Call
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 flex-col items-center justify-center rounded-2xl text-[11px] font-semibold text-fg transition active:scale-95 active:bg-soft"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
              WhatsApp
            </a>
            <a
              href="/#free-seminar"
              className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-brand px-3 text-sm font-bold text-on-primary shadow-soft transition active:scale-95"
            >
              <Ticket className="h-4 w-4" />
              Free seminar
            </a>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
