import { Quote } from "lucide-react";
import { results } from "@/lib/site";
import type { Testimonial } from "@/lib/types";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

/** Hidden until at least one real testimonial or result has been added. */
export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials.length && !results.length) return null;

  return (
    <section id="stories" className="bg-soft py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Student stories"
          title="What students and parents say"
          intro="In their own words, from people who have taken the classes."
        />

        {results.length > 0 && (
          <Reveal className="mt-10 sm:mt-14">
            <dl className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {results.map((r) => (
                <div key={r.label} className="flex flex-col rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-7">
                  <dt className="text-sm text-muted">{r.label}</dt>
                  <dd className="order-first font-heading text-3xl font-bold text-primary sm:text-4xl">{r.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}

        {testimonials.length > 0 && (
          <div className="mt-10 columns-1 gap-4 sm:mt-14 sm:gap-6 md:columns-2 xl:columns-3">
            {testimonials.map((t, i) => (
              <Reveal key={`${t.name}-${i}`} delay={(i % 3) * 0.06} className="mb-4 break-inside-avoid sm:mb-6">
                <figure className="rounded-3xl border border-line bg-card p-6 shadow-soft sm:p-7">
                  <Quote className="h-6 w-6 text-primary" />
                  <blockquote className="mt-4 leading-relaxed text-fg">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-5 border-t border-line pt-4">
                    <p className="font-heading font-bold text-fg">{t.name}</p>
                    {(t.role || t.course) && (
                      <p className="text-sm text-muted">{[t.role, t.course].filter(Boolean).join(" · ")}</p>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
