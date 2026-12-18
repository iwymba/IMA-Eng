import Image from "next/image";
import clsx from "clsx";
import { ArrowUpRight, Megaphone, X } from "lucide-react";
import { partners, photos, seminars, site, whatsappLink } from "@/lib/site";
import { Photo, resolvePhoto } from "./ui/Photo";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

/** Official partner logos on white tiles, so they read correctly in light and dark mode. */
function PartnerLogos({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3 sm:gap-4">
      {partners.map((p, i) => (
        <div key={p.name} className="contents">
          {i > 0 && (
            <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/15 text-current">
              <X className="h-3.5 w-3.5" />
            </span>
          )}
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${p.name} (opens official website)`}
            className={clsx(
              "group grid flex-1 place-items-center rounded-2xl bg-white ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-lift",
              compact ? "h-16 px-3" : "h-28 px-5 shadow-soft sm:h-32",
            )}
          >
            <Image
              src={p.logo.src}
              alt={`${p.name} logo`}
              width={p.logo.width}
              height={p.logo.height}
              unoptimized={p.logo.width < 200}
              sizes="160px"
              className={clsx(
                "w-auto object-contain transition duration-300 group-hover:scale-105",
                compact ? "max-h-11" : "max-h-[4.5rem] sm:max-h-20",
              )}
            />
          </a>
        </div>
      ))}
    </div>
  );
}

export function Seminars() {
  const hasPhoto = resolvePhoto(photos.seminar) !== null;

  return (
    <section id="seminars" className="bg-soft py-16 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:gap-16 sm:px-8 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Seminars & schools"
            title="O/L seminars and school workshops"
            intro="Besides the 3-month courses, Ruwan runs English seminars and school workshops for students across Sri Lanka."
          />
          <div className="mt-8 space-y-3">
            {seminars.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="flex gap-3.5 rounded-2xl border border-line bg-card p-4 shadow-soft sm:gap-4 sm:p-5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary-soft font-heading text-sm font-bold text-primary">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-fg">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{s.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <a
              href={whatsappLink("Hi Ruwan sir, I'd like to invite you for an English seminar / workshop at our school.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 sm:inline-flex sm:w-auto text-sm font-semibold text-on-primary transition hover:bg-brand-strong"
            >
              <Megaphone className="h-4 w-4" /> Invite Ruwan to your school
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        {hasPhoto ? (
          <Reveal x={24} y={0} className="relative pb-10">
            <Photo
              name={photos.seminar}
              alt={`${site.tutor} conducting an English seminar`}
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="aspect-[4/5] rounded-[2rem] border border-line shadow-lift sm:aspect-[5/6]"
            />
            <div className="absolute right-4 bottom-0 left-4 rounded-2xl sm:right-6 border border-line bg-card p-5 shadow-lift sm:left-auto sm:w-96">
              <p className="text-xs font-semibold text-primary">A Mind seminar series · in collaboration with</p>
              <div className="mt-3 text-muted">
                <PartnerLogos compact />
              </div>
            </div>
          </Reveal>
        ) : (
          <Reveal x={24} y={0}>
            <div className="relative isolate overflow-hidden rounded-[2rem] bg-brand p-6 text-on-primary shadow-lift sm:p-10">
              <div className="absolute -top-20 -right-20 -z-10 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute -bottom-24 -left-16 -z-10 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />

              <p className="text-xs font-semibold tracking-[0.14em] uppercase opacity-80">In collaboration with</p>
              <div className="mt-5">
                <PartnerLogos />
              </div>
              <div className="mt-3 flex gap-3 sm:gap-4">
                {partners.map((p, i) => (
                  <div key={p.name} className={clsx("flex-1 text-center", i > 0 && "ml-10 sm:ml-11")}>
                    <p className="font-heading text-sm font-bold">{p.name}</p>
                    <p className="text-xs opacity-75">{p.role}</p>
                  </div>
                ))}
              </div>

              <div className="mt-9 border-t border-white/20 pt-7">
                <p className="font-heading text-2xl font-extrabold tracking-tight min-[400px]:text-3xl sm:text-4xl">A Mind seminar series</p>
                <p className="mt-2 max-w-md leading-relaxed opacity-85">
                  English seminars for students across Sri Lanka, presented with Swarnavahini and IMA Campus.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["O/L English", "Spoken English", "Confidence"].map((t) => (
                    <span key={t} className="rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-semibold">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
