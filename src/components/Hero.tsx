import { ArrowRight, CalendarDays, Clapperboard, MapPin, Mic, PlayCircle } from "lucide-react";
import { photos, site, whatsappLink } from "@/lib/site";
import { Photo } from "./ui/Photo";
import { TiltCard } from "./ui/TiltCard";
import { Reveal } from "./ui/Reveal";
import { ButtonLink } from "./ui/Button";
import { WhatsAppIcon } from "./ui/icons";

const facts = [
  { icon: CalendarDays, label: "3-month programs" },
  { icon: MapPin, label: "Online & Malabe" },
  { icon: PlayCircle, label: "Unlimited recordings" },
];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-soft pt-28 pb-20 sm:pt-36 lg:pb-28">
      {/* Soft background shapes */}
      <div className="absolute -top-32 right-[-8%] -z-10 h-[38rem] w-[38rem] rounded-full bg-primary/10 blur-[110px]" />
      <div className="absolute bottom-[-25%] left-[-10%] -z-10 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[110px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:gap-14 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Copy */}
        <div className="lg:col-span-6 xl:col-span-7">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card py-1.5 pr-4 pl-1.5 text-[13px] text-muted shadow-soft sm:text-sm">
              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-fg">New</span>
              Batches open with a free Zoom seminar
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 font-heading text-[2.35rem] leading-[1.08] min-[400px]:text-[2.6rem] sm:mt-7 font-extrabold tracking-tight text-fg sm:text-6xl xl:text-[4.25rem]">
              Speak English with{" "}
              <span className="relative inline-block text-primary">
                confidence
                <svg
                  viewBox="0 0 300 20"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-3 w-full text-accent"
                  aria-hidden
                >
                  <path d="M2 14 Q 75 2 150 10 T 298 6" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
              .
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-relaxed sm:mt-7 sm:text-lg text-muted">
              Spoken and practical English with Sri Lankan actor and educator{" "}
              <strong className="font-semibold text-fg">{site.tutor}</strong>. Lessons are explained in Sinhala and
              practised in English, online on Zoom or in class at IMA Academy, Malabe.
            </p>
          </Reveal>

          <Reveal delay={0.24} className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row">
            <ButtonLink
              href={whatsappLink("Hi Ruwan sir, please add me to the next FREE introductory seminar.")}
              external
              className="px-7 py-4 text-base"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Join the free seminar
            </ButtonLink>
            <ButtonLink href="#courses" variant="outline" className="px-7 py-4 text-base">
              View courses
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </ButtonLink>
          </Reveal>

          <Reveal delay={0.32}>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 sm:mt-10 sm:gap-x-7">
              {facts.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 text-sm font-medium text-muted">
                  <Icon className="h-4 w-4 text-primary" />
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Portrait — the visual focus */}
        <div className="lg:col-span-6 xl:col-span-5">
          <Reveal delay={0.1} y={36} className="relative mx-auto max-w-[22rem] sm:max-w-md lg:max-w-none">
            {/* Glow + offset frame behind the portrait */}
            <div className="absolute inset-6 -z-10 rounded-full bg-gradient-to-tr from-primary/40 via-sky-400/30 to-accent/40 blur-3xl" />
            <div className="absolute -inset-3 -z-10 rotate-3 rounded-[2.5rem] border border-primary/15 bg-primary/10" />

            <TiltCard>
              <div className="relative overflow-hidden rounded-[2rem] border border-line bg-card p-2 shadow-lift">
                <Photo
                  name={photos.hero}
                  alt={`${site.tutor}, Sri Lankan actor and English educator`}
                  priority
                  sizes="(min-width: 1280px) 480px, (min-width: 1024px) 45vw, 90vw"
                  position="50% 28%"
                  className="aspect-[4/5] rounded-[1.6rem]"
                />
                {/* Soft fade at the bottom so the name card sits cleanly */}
                <div className="pointer-events-none absolute inset-x-2 bottom-2 h-1/4 rounded-b-[1.6rem] bg-gradient-to-t from-black/25 to-transparent" />
              </div>
            </TiltCard>

            {/* Name card */}
            <div className="absolute right-3 -bottom-7 left-3 z-10 flex items-center gap-3 rounded-2xl border border-line bg-card/95 p-3.5 sm:right-4 sm:left-4 sm:gap-4 sm:p-4 shadow-lift backdrop-blur sm:right-auto sm:-left-6 sm:max-w-xs">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                <Clapperboard className="h-5 w-5" />
              </span>
              <div>
                <p className="font-heading font-bold text-fg">{site.tutor}</p>
                <p className="text-sm text-muted">Sri Lankan actor & English educator</p>
              </div>
            </div>

            {/* Chip */}
            <div className="animate-float absolute top-[60%] -right-3 z-10 hidden items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3 shadow-lift sm:flex lg:-right-8">
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-accent-soft">
                <span className="animate-pulse-ring absolute inset-0 rounded-full border border-accent" />
                <Mic className="h-4 w-4 text-accent" />
              </span>
              <p className="text-sm font-semibold text-fg">
                Speaking practice
                <span className="block text-xs font-normal text-muted">in every class</span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
