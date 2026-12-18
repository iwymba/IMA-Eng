import { Globe, MapPin, Phone } from "lucide-react";
import { batchLabel } from "@/lib/batches";
import { site, whatsappLink } from "@/lib/site";
import type { Batch, CourseId } from "@/lib/types";
import { EnquiryForm } from "./EnquiryForm";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { WhatsAppIcon } from "./ui/icons";

type Props = {
  batches: Batch[];
  defaultInterest?: CourseId;
};

export function Contact({ batches, defaultInterest }: Props) {
  const batchOptions = batches.map((b) => ({ id: b.id, course: b.course, label: batchLabel(b), full: b.status === "full" }));
  const canSave = Boolean(process.env.ENQUIRY_WEBHOOK_URL);

  const cards = [
    { icon: WhatsAppIcon, label: "WhatsApp", value: site.phone.display, href: whatsappLink(), external: true },
    { icon: Phone, label: "Call", value: site.phone.display, href: `tel:${site.phone.tel}` },
    {
      icon: MapPin,
      label: "Physical class",
      value: `${site.location.name}, ${site.location.city}`,
      href: site.location.mapsUrl,
      external: true,
    },
  ];

  return (
    <section id="contact" className="bg-bg py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contact"
              title="Book your place in the next batch"
              intro="Register for a batch, join the waiting list, or ask about fees and the free introductory seminar. Students and parents are both welcome to contact us."
            />
            <Reveal delay={0.1} className="mt-8 space-y-3">
              {cards.map(({ icon: Icon, label, value, href, external }) => (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-card p-4 shadow-soft transition hover:border-primary"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary transition group-hover:bg-brand group-hover:text-on-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-medium text-muted">{label}</span>
                    <span className="block font-semibold text-fg">{value}</span>
                  </span>
                </a>
              ))}
              <div className="flex items-center gap-4 rounded-2xl border border-line bg-card p-4 shadow-soft">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                  <Globe className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-medium text-muted">Course portals</span>
                  <span className="flex flex-wrap gap-x-4 font-semibold text-fg">
                    {site.websites.map((w) => (
                      <a key={w.href} href={w.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                        {w.label}
                      </a>
                    ))}
                  </span>
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl border border-line bg-card p-5 shadow-lift sm:p-10">
              <h3 className="font-heading text-2xl font-bold text-fg">Register or send an enquiry</h3>
              <p className="mt-1 mb-7 text-sm text-muted">It takes about 20 seconds. No account needed.</p>
              <EnquiryForm batches={batchOptions} defaultInterest={defaultInterest} canSave={canSave} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
