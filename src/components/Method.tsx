import { Backpack, BookOpenCheck, Briefcase, CheckCircle2, GraduationCap } from "lucide-react";
import { audiences, curriculum, methodSteps } from "@/lib/site";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const audienceIcons = [Backpack, GraduationCap, Briefcase, BookOpenCheck];

export function Method() {
  return (
    <section id="method" className="bg-bg py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          align="center"
          eyebrow="How classes work"
          title="Four simple steps in every lesson"
          intro="Understand the idea, see it used, say it yourself, then revise. Students don't just study English, they use it."
        />

        {/* Steps */}
        <div className="mt-10 grid sm:mt-14 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {methodSteps.map((s, i) => (
            <Reveal key={s.scene} delay={i * 0.08}>
              <div className="relative h-full rounded-3xl border border-line bg-soft p-6 sm:p-7">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand font-heading text-lg font-bold text-on-primary">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold text-fg">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Curriculum + audiences */}
        <div className="mt-16 grid gap-12 sm:mt-24 sm:gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="What you'll learn" title="Practical English for real life" />
            <div className="mt-8 space-y-5">
              {curriculum.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.04}>
                  <div className="flex gap-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h3 className="font-heading font-bold text-fg">{c.title}</h3>
                      <p className="mt-0.5 text-sm text-muted">{c.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Who it's for" title="Made for every stage of life" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {audiences.map((a, i) => {
                const Icon = audienceIcons[i];
                return (
                  <Reveal key={a.title} delay={i * 0.06}>
                    <div className="h-full rounded-2xl border border-line bg-card p-6 shadow-soft">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 font-heading font-bold text-fg">{a.title}</h3>
                      <p className="mt-1 text-sm text-muted">{a.body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
