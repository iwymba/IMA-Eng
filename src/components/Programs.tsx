import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, MonitorPlay, School, Ticket, Users } from "lucide-react";
import clsx from "clsx";
import { programs, whatsappLink } from "@/lib/site";
import type { Fees } from "@/lib/types";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const icons = {
  online: MonitorPlay,
  physical: Users,
  seminar: Ticket,
  schools: School,
} as const;

export function Programs({ fees }: { fees: Fees }) {
  const coreFeesPublished = Boolean(fees.online || fees.physical);

  return (
    <section id="courses" className="bg-soft py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Courses"
            title="Choose the class that fits you"
            intro={
              coreFeesPublished
                ? "Both core programs run for 3 months. Fees are listed on each course, and the next start dates are under Upcoming batches."
                : "Both core programs run for 3 months. Ask on WhatsApp or call for fees, and see the next start dates under Upcoming batches."
            }
          />
        </div>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 md:grid-cols-2">
          {programs.map((p, i) => {
            const Icon = icons[p.id];
            const featured = "featured" in p && p.featured;
            const fee = fees[p.id];
            return (
              <Reveal key={p.id} delay={i * 0.06}>
                <article
                  className={clsx(
                    "group relative flex h-full flex-col rounded-3xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-9",
                    featured ? "border-primary shadow-lift ring-4 ring-primary/10" : "border-line shadow-soft",
                  )}
                >
                  {featured && (
                    <span className="absolute top-6 right-6 rounded-full sm:top-7 sm:right-7 bg-accent px-3 py-1 text-xs font-bold text-[#1a1305]">
                      Most popular
                    </span>
                  )}
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary-soft text-primary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="mt-5 text-sm font-semibold text-primary sm:mt-6">{p.tag}</p>
                  <h3 className="mt-1 font-heading text-xl font-bold sm:text-2xl text-fg">
                    <Link href={`/courses/${p.slug}`} className="hover:text-primary">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>
                  <ul className="mt-6 space-y-2.5">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-[15px] text-fg">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1 rounded-2xl bg-soft px-4 py-3">
                    <span className="text-xs font-semibold text-muted">Fee</span>
                    <span className="font-heading text-lg font-bold text-fg">{fee?.amount ?? "Ask for fees"}</span>
                    {fee?.note && <span className="text-xs text-muted">· {fee.note}</span>}
                  </div>

                  <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row sm:flex-wrap sm:items-center">
                    <a
                      href={whatsappLink(p.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={clsx(
                        "flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition sm:inline-flex sm:w-auto sm:py-3",
                        featured
                          ? "bg-brand text-on-primary hover:bg-brand-strong"
                          : "bg-primary-soft text-primary hover:bg-brand hover:text-on-primary",
                      )}
                    >
                      {p.cta}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <Link
                      href={`/courses/${p.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 px-2 py-2 text-sm font-semibold text-primary hover:underline"
                    >
                      Course details <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
