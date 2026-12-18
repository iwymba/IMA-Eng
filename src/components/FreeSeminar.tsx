import { CheckCircle2, Gift } from "lucide-react";
import { freeSeminar, photos, site, whatsappLink } from "@/lib/site";
import { resolvePhoto } from "./ui/Photo";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { ButtonLink } from "./ui/Button";
import { WhatsAppIcon } from "./ui/icons";
import { PosterViewer } from "./PosterViewer";

export function FreeSeminar() {
  const poster = resolvePhoto(photos.poster);

  return (
    <section id="free-seminar" className="relative isolate overflow-hidden border-y border-line bg-gradient-to-b from-primary-soft/70 via-bg to-bg py-16 sm:py-24 lg:py-32">
      <div className="absolute top-1/2 left-[-10%] -z-10 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full bg-accent/10 blur-[110px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:gap-14 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {poster && (
          <Reveal x={-24} y={0} className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
            <div className="absolute -inset-3 -z-10 -rotate-2 rounded-[2.5rem] bg-accent/15" />
            <PosterViewer
              src={poster}
              alt={`IMA English with ${site.tutor}: free introductory seminar poster`}
              caption="Free introductory seminar"
            />
            <span className="absolute -top-4 -right-2 z-10 flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-bold text-slate-900 shadow-lift sm:-right-4">
              <Gift className="h-4 w-4" /> 100% free
            </span>
          </Reveal>
        )}

        <div className={poster ? undefined : "lg:col-span-2 lg:mx-auto lg:max-w-2xl"}>
          <SectionHeading eyebrow="Free seminar" title={freeSeminar.title} intro={freeSeminar.body} />

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {freeSeminar.points.map((p, i) => (
              <Reveal key={p} delay={0.06 * i}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-line bg-card p-4 shadow-soft">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm font-medium text-fg">{p}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.25} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={whatsappLink(freeSeminar.message)} external className="px-7 py-4 text-base">
              <WhatsAppIcon className="h-5 w-5" />
              Reserve my free seat
            </ButtonLink>
            <p className="text-sm text-muted">
              or call <a href={`tel:${site.phone.tel}`} className="font-semibold text-fg hover:text-primary">{site.phone.display}</a>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
