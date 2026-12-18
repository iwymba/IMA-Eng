import { Clapperboard, Film, GraduationCap, Languages, MessagesSquare, Smartphone, Sparkles } from "lucide-react";
import { photos, site, socials } from "@/lib/site";
import { Photo, resolvePhoto } from "./ui/Photo";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { socialIcons } from "./ui/icons";

const roles = [
  { icon: Clapperboard, label: "Actor" },
  { icon: GraduationCap, label: "English educator" },
  { icon: Smartphone, label: "Content creator" },
];

const pillars = [
  {
    icon: Languages,
    title: "Sinhala-to-English",
    body: "Patterns explained in Sinhala, shown in English. Nothing feels out of reach.",
  },
  {
    icon: MessagesSquare,
    title: "Practical speaking",
    body: "Live speaking time in every class, tied to that day's lesson.",
  },
  {
    icon: Sparkles,
    title: "An actor's delivery",
    body: "Voice, expression and presence for interviews and presentations.",
  },
];

export function About() {
  const hasOnSet = resolvePhoto(photos.onSet) !== null;

  return (
    <section id="about" className="bg-bg py-16 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:gap-16 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Photos */}
        <Reveal className="relative order-2 lg:order-1" x={-24} y={0}>
          <div className="relative mx-auto max-w-lg pb-12">
            <div className="absolute -top-4 -left-4 -z-10 h-40 w-40 rounded-[2rem] bg-[radial-gradient(var(--primary)_1.5px,transparent_1.5px)] [background-size:14px_14px] opacity-30" />
            <div className="group relative w-[85%] overflow-hidden rounded-[2rem] border border-line shadow-lift">
              <Photo
                name={photos.about}
                alt={`Portrait of ${site.tutor}`}
                sizes="(min-width: 1024px) 420px, 85vw"
                position="50% 30%"
                className="aspect-[4/5]"
                imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
            </div>

            {hasOnSet ? (
              <div className="absolute right-0 bottom-0 w-[52%] overflow-hidden rounded-2xl border-4 border-bg shadow-lift">
                <Photo
                  name={photos.onSet}
                  alt={`${site.tutor} on set as an actor`}
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="aspect-[4/3]"
                />
                <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-card/95 px-3 py-1 text-xs font-semibold text-fg shadow-soft">
                  <Film className="h-3.5 w-3.5 text-primary" /> On screen
                </span>
              </div>
            ) : (
              <div className="absolute right-0 bottom-0 w-[60%] rounded-2xl border border-line bg-card/95 p-3.5 shadow-lift sm:p-5 backdrop-blur sm:w-[52%]">
                <p className="text-xs font-semibold tracking-wide text-primary uppercase">{site.tutor}</p>
                <ul className="mt-3 space-y-2.5">
                  {roles.map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-2.5 text-sm font-semibold text-fg">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                        <Icon className="h-4 w-4" />
                      </span>
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Reveal>

        {/* Story */}
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Meet your teacher"
            title={
              <>
                Actor. Educator. <span className="text-primary">Your English coach.</span>
              </>
            }
          />

          <Reveal delay={0.08}>
            <div className="mt-5 space-y-4 text-base leading-relaxed sm:mt-6 sm:text-lg text-muted">
              <p>
                <strong className="font-semibold text-fg">{site.tutor}</strong> is a Sri Lankan actor, English educator
                and content creator. Learners across the island follow his English lessons on Facebook, Instagram,
                TikTok and YouTube.
              </p>
              <p>
                He brings the clear speech and confidence of an actor into his classes. Through IMA English, he helps
                school leavers, university students and working adults stop fearing English and start using it.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-3 sm:mt-9 sm:grid-cols-3">
            {pillars.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={0.12 + i * 0.06}>
                <div className="h-full rounded-2xl border border-line bg-soft p-5">
                  <Icon className="h-5 w-5 text-primary" />
                  <h3 className="mt-3 font-heading font-bold text-fg">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="mt-9 flex flex-wrap items-center gap-3">
            <span className="mr-1 text-sm font-medium text-muted">Follow his lessons</span>
            {socials.map((s) => {
              const Icon = socialIcons[s.key];
              return (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label}: ${s.handle}`}
                  className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-muted transition hover:border-brand hover:bg-brand hover:text-on-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
