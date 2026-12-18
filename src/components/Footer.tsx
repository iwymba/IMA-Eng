import { navLinks, site, socials, whatsappLink } from "@/lib/site";
import { socialIcons, WhatsAppIcon } from "./ui/icons";
import { Logo } from "./Navbar";

export function Footer() {
  return (
    <footer className="border-t border-line bg-soft">
      {/* CTA band */}
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-brand px-6 py-10 text-center sm:px-12 sm:py-12 sm:text-left">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-accent/20" />
          <div className="relative flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div>
              <p className="font-heading text-2xl font-bold text-on-primary sm:text-3xl">Start speaking English with confidence.</p>
              <p className="mt-2 text-on-primary/80">New batches open with a free introductory seminar on Zoom.</p>
            </div>
            <a
              href={whatsappLink("Hi Ruwan sir, please add me to the next FREE introductory seminar.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-card px-7 py-4 sm:w-auto text-sm font-semibold text-fg shadow-soft transition hover:scale-[1.03]"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> Join the free seminar
            </a>
          </div>
        </div>
      </div>

      {/* Extra bottom space on phones so the sticky action bar never covers the footer */}
      <div className="mx-auto max-w-7xl px-5 pt-14 pb-28 sm:px-8 sm:pt-16 md:pb-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Spoken and practical English, explained in Sinhala and practised in English. Online on Zoom and at{" "}
              {site.location.name}, {site.location.city}.
            </p>
            <div className="mt-6 flex gap-2.5">
              {socials.map((s) => {
                const Icon = socialIcons[s.key];
                return (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label}: ${s.handle}`}
                    className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-muted transition hover:border-primary hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-heading text-sm font-bold text-fg">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {[...navLinks, { href: "#contact", label: "Contact" }].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-block py-0.5 text-sm text-muted transition hover:text-primary">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-heading text-sm font-bold text-fg">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>
                Call / WhatsApp:{" "}
                <a href={`tel:${site.phone.tel}`} className="font-semibold text-fg hover:text-primary">
                  {site.phone.display}
                </a>
              </li>
              <li>
                {site.location.name}, {site.location.city}, {site.location.country}
              </li>
              <li className="flex flex-wrap gap-x-4">
                {site.websites.map((w) => (
                  <a key={w.href} href={w.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                    {w.label}
                  </a>
                ))}
              </li>
              {socials.map((s) => (
                <li key={s.key}>
                  {s.label}:{" "}
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-fg hover:text-primary">
                    {s.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.fullName}. All rights reserved.
          </p>
          <a href="#top" className="transition hover:text-primary">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
