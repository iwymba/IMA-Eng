"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Phone, Sparkles, X } from "lucide-react";
import { freeSeminar, seminarPopup, site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./ui/icons";

/**
 * Closable "advert" for the free seminar. Appears once per browser session,
 * a few seconds after the page loads. Bottom sheet on phones, centred card on larger screens.
 */
export function SeminarPopup({ poster }: { poster: string | null }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const storageKey = `ima-popup:${seminarPopup.id}`;

  useEffect(() => {
    if (!seminarPopup.enabled || !poster) return;
    // Add ?popup to the address to always show it (handy for testing).
    const force = new URLSearchParams(window.location.search).has("popup");
    if (!force && seminarPopup.rememberClose) {
      try {
        if (sessionStorage.getItem(storageKey)) return;
      } catch {
        /* storage blocked: still show it */
      }
    }
    const t = window.setTimeout(() => setOpen(true), force ? 500 : seminarPopup.delayMs);
    return () => window.clearTimeout(t);
  }, [poster, storageKey]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, storageKey]);

  if (!poster) return null;

  // Only a real close (X, Esc, backdrop, "Maybe later", or tapping the CTA) is remembered.
  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(storageKey, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6">
          <motion.button
            type="button"
            aria-label="Close advert"
            tabIndex={-1}
            onClick={close}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="seminar-popup-title"
            className="relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[1.75rem] border border-line bg-card shadow-lift sm:max-w-[26rem] sm:rounded-[1.75rem]"
            initial={reduce ? { opacity: 0 } : { y: "100%", opacity: 0.6 }}
            animate={reduce ? { opacity: 1 } : { y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 320 }}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-3 right-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/75 focus-visible:ring-4 focus-visible:ring-white/60 focus-visible:outline-none"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="overflow-y-auto overscroll-contain">
              <div className="relative">
                <Image
                  src={poster}
                  alt="Free introductory seminar poster"
                  width={1242}
                  height={1230}
                  sizes="(min-width: 640px) 416px, 100vw"
                  quality={85}
                  className="block h-auto max-h-[46dvh] w-full object-cover object-top sm:max-h-none"
                  draggable={false}
                />
                <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold text-slate-900 shadow">
                  <Sparkles className="h-3.5 w-3.5" /> 100% free
                </span>
              </div>

              <div className="px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-6">
                <h2 id="seminar-popup-title" className="font-heading text-xl font-bold text-fg sm:text-2xl">
                  {seminarPopup.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{seminarPopup.body}</p>

                <div className="mt-5 grid gap-2.5">
                  <a
                    href={whatsappLink(freeSeminar.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={close}
                    className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-bold text-white shadow-soft transition hover:brightness-95 active:scale-[0.98]"
                  >
                    <WhatsAppIcon className="h-5 w-5" /> Reserve my free seat
                  </a>
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={`tel:${site.phone.tel}`}
                      className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-line text-sm font-semibold text-fg transition hover:border-primary"
                    >
                      <Phone className="h-4 w-4" /> Call
                    </a>
                    <button
                      type="button"
                      onClick={close}
                      className="min-h-11 rounded-full text-sm font-semibold text-muted transition hover:bg-soft hover:text-fg"
                    >
                      Maybe later
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
