"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import clsx from "clsx";
import { navLinks, site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./ui/icons";
import { ThemeToggle } from "./ThemeToggle";

export function Logo() {
  return (
    <a href="/#top" className="flex items-center gap-3" aria-label={`${site.fullName} — home`}>
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-brand font-heading text-[13px] font-extrabold tracking-tight text-on-primary">
        IMA
        <span className="absolute bottom-1.5 h-[3px] w-5 rounded-full bg-accent" />
      </span>
      <span className="leading-tight">
        <span className="block font-heading text-[15px] font-bold text-fg">IMA English</span>
        <span className="block text-xs text-muted">with Ruwan Wickramasinghe</span>
      </span>
    </a>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled || open ? "border-line bg-bg/85 backdrop-blur-xl" : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:gap-6 sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted transition hover:text-fg"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phone.tel}`}
            className="hidden items-center gap-2 px-2 text-sm font-medium text-muted transition hover:text-fg xl:flex"
          >
            <Phone className="h-4 w-4 text-primary" /> {site.phone.display}
          </a>
          <ThemeToggle />
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-on-primary transition hover:bg-brand-strong sm:flex"
          >
            <WhatsAppIcon className="h-4 w-4" /> Enroll now
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-fg lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain border-t border-line bg-bg sm:max-h-[calc(100dvh-72px)] lg:hidden"
            aria-label="Mobile"
          >
            <div className="flex flex-col gap-1 px-5 py-6">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 font-heading text-lg font-semibold text-fg transition hover:bg-soft"
                >
                  {l.label}
                </a>
              ))}
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-on-primary"
                >
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp us
                </a>
                <a
                  href={`tel:${site.phone.tel}`}
                  className="flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3.5 font-semibold text-fg"
                >
                  <Phone className="h-5 w-5" /> {site.phone.display}
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
