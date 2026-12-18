import { CalendarCheck, Languages, MessagesSquare, PlayCircle } from "lucide-react";
import { highlights } from "@/lib/site";
import { Reveal } from "./ui/Reveal";

const icons = [Languages, MessagesSquare, PlayCircle, CalendarCheck];

export function Highlights() {
  return (
    <section aria-label="Why choose IMA English" className="border-y border-line bg-bg py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center text-sm font-semibold text-muted">Why students and parents choose IMA English</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {highlights.map((h, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={h.title} delay={i * 0.06}>
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-fg">{h.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{h.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
