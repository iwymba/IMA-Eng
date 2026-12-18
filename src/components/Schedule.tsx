"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Clock, Info, MapPin, MonitorPlay } from "lucide-react";
import clsx from "clsx";
import { schedule, site, whatsappLink } from "@/lib/site";
import { SectionHeading } from "./ui/SectionHeading";
import { WhatsAppIcon } from "./ui/icons";

type Tab = keyof typeof schedule;

const tabs: { id: Tab; label: string; icon: typeof MonitorPlay }[] = [
  { id: "online", label: "Online (Zoom)", icon: MonitorPlay },
  { id: "physical", label: "Physical (Malabe)", icon: MapPin },
];

export function Schedule({ feesPublished = false }: { feesPublished?: boolean }) {
  const [tab, setTab] = useState<Tab>("online");
  const data = schedule[tab];

  return (
    <section id="schedule" className="bg-soft py-16 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:gap-12 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Class schedule"
            title="Class times"
            intro="Join live on Zoom from anywhere, or come to the Sunday class at IMA Academy, Malabe. Class days are confirmed for each new batch."
          />
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-line bg-card p-5 shadow-soft">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <p className="text-sm leading-relaxed text-muted">
              <span className="font-semibold text-fg">Next start dates</span> are under{" "}
              <a href="/#batches" className="font-semibold text-primary hover:underline">
                Upcoming batches
              </a>
              .{" "}
              {feesPublished ? (
                "Fees are listed on each course."
              ) : (
                <>
                  For fees, call or WhatsApp{" "}
                  <a href={`tel:${site.phone.tel}`} className="font-semibold text-primary hover:underline">
                    {site.phone.display}
                  </a>
                  .
                </>
              )}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div role="tablist" aria-label="Class type" className="flex w-full rounded-full border border-line bg-card p-1 shadow-soft sm:inline-flex sm:w-auto">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={clsx(
                  "relative flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-3 py-2.5 text-[13px] font-semibold transition-colors sm:flex-none sm:px-5 sm:text-sm",
                  tab === id ? "text-on-primary" : "text-muted hover:text-fg",
                )}
              >
                {tab === id && (
                  <motion.span
                    layoutId="schedule-pill"
                    className="absolute inset-0 rounded-full bg-brand"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
                  />
                )}
                <Icon className="relative h-4 w-4" />
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              role="tabpanel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="mt-6 overflow-hidden rounded-3xl border border-line bg-card shadow-lift"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-5 sm:px-7 sm:py-6">
                <div>
                  <h3 className="font-heading text-xl font-bold text-fg">{data.title}</h3>
                  <p className="mt-1 text-sm text-muted">{data.detail}</p>
                </div>
                <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-fg">3 months</span>
              </div>

              <div className="divide-y divide-line">
                {data.options.map((o, i) => (
                  <div key={o.days} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-7 sm:py-5">
                    <div>
                      <p className="font-heading text-lg font-bold text-fg">{o.days}</p>
                      {data.options.length > 1 && <p className="text-xs text-muted">Time slot {i + 1}</p>}
                    </div>
                    <p className="flex items-center gap-2 rounded-full bg-primary-soft px-4 py-2 text-sm font-semibold text-primary">
                      <Clock className="h-4 w-4" /> {o.time}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-line bg-soft/60 px-5 py-5 sm:px-7 sm:py-6">
                <p className="text-sm text-muted">{data.note}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {data.perks.map((p) => (
                    <li key={p} className="flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-xs font-medium text-fg">
                      <Check className="h-3.5 w-3.5 text-primary" /> {p}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(
                    `Hi Ruwan sir, what are the dates and fees for the next ${tab === "online" ? "ONLINE (Zoom)" : "PHYSICAL (Malabe)"} batch?`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm sm:inline-flex sm:w-auto sm:py-3 font-semibold text-on-primary transition hover:bg-brand-strong"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Check next batch dates
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
