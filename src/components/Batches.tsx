import { ArrowRight, CalendarClock, CalendarDays, Clock, Hourglass, MapPin, MonitorPlay, Sparkles } from "lucide-react";
import clsx from "clsx";
import { courseLabels, formatDate, isEarlyBird } from "@/lib/batches";
import type { Batch, BatchCourse, Fees } from "@/lib/types";
import { RegisterButton } from "./RegisterButton";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

type Props = {
  batches: Batch[];
  fees: Fees;
  today: string;
  /** Show only one course's batches (used on course pages). */
  course?: BatchCourse;
  className?: string;
};

const courseIcons = { online: MonitorPlay, physical: MapPin } as const;

const primaryBtn =
  "flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-on-primary transition hover:bg-brand-strong";
const softBtn =
  "flex w-full items-center justify-center gap-2 rounded-full border border-line bg-card px-6 py-3.5 text-sm font-semibold text-fg transition hover:border-primary hover:text-primary";

export function Batches({ batches, fees, today, course, className }: Props) {
  const list = course ? batches.filter((b) => b.course === course) : batches;

  return (
    <section id="batches" className={clsx("bg-bg py-16 sm:py-24 lg:py-32", className)}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Upcoming batches"
          title={list.length ? "Reserve your place in the next intake" : "New dates are on the way"}
          intro={
            list.length
              ? "Register early to keep your seat and get any early-bird price. When a batch is full, join the waiting list and you'll be contacted first if a place opens."
              : "The next start dates haven't been announced yet. Join the waiting list and you'll hear about them first, before they're posted on social media."
          }
        />

        {list.length ? (
          <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {list.map((b, i) => (
              <Reveal key={b.id} delay={i * 0.06} className="h-full">
                <BatchCard batch={b} fees={fees} today={today} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="mt-10 sm:mt-14">
            <div className="flex flex-col items-start gap-6 rounded-3xl border border-dashed border-line bg-soft p-6 sm:flex-row sm:items-center sm:justify-between sm:p-9">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                  <CalendarClock className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-heading text-lg font-bold text-fg">Be first to hear about the next batch</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    Leave your name and we&apos;ll contact you as soon as the dates and fees are confirmed.
                  </p>
                </div>
              </div>
              <RegisterButton interest={course ?? "online"} waitlist className={clsx(primaryBtn, "sm:w-auto sm:shrink-0")}>
                <Hourglass className="h-4 w-4" /> Join the waiting list
              </RegisterButton>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function BatchCard({ batch: b, fees, today }: { batch: Batch; fees: Fees; today: string }) {
  const Icon = courseIcons[b.course];
  const full = b.status === "full";
  const fewSeats = !full && b.seatsLeft !== undefined && b.seatsLeft <= 5;
  const earlyBird = !full && isEarlyBird(b, today);
  const regularFee = b.fee ?? fees[b.course]?.amount;
  const feeNote = b.fee ? undefined : fees[b.course]?.note;

  return (
    <article
      className={clsx(
        "flex h-full flex-col rounded-3xl border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-7",
        full ? "border-line" : "border-primary/30",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
          <Icon className="h-3.5 w-3.5" /> {courseLabels[b.course].mode}
        </span>
        <span
          className={clsx(
            "rounded-full px-3 py-1 text-xs font-bold",
            full ? "bg-card-2 text-muted" : fewSeats ? "bg-accent text-[#1a1305]" : "bg-accent-soft text-fg",
          )}
        >
          {full ? "Full · waiting list" : fewSeats ? `Only ${b.seatsLeft} seats left` : "Open for registration"}
        </span>
      </div>

      <p className="mt-6 text-sm font-medium text-muted">Starts</p>
      <p className="font-heading text-2xl font-bold text-fg">{formatDate(b.startDate)}</p>

      <ul className="mt-5 space-y-2.5 text-[15px] text-fg">
        <li className="flex items-center gap-3">
          <CalendarDays className="h-4 w-4 shrink-0 text-primary" /> {b.days}
        </li>
        <li className="flex items-center gap-3">
          <Clock className="h-4 w-4 shrink-0 text-primary" /> {b.time}
        </li>
      </ul>

      <div className="mt-6 rounded-2xl bg-soft px-4 py-3.5">
        {earlyBird ? (
          <>
            <p className="flex items-center gap-2 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Early-bird until {formatDate(b.earlyBirdUntil!, false)}
            </p>
            <p className="mt-0.5 font-heading text-xl font-bold text-fg">{b.earlyBirdFee}</p>
            {regularFee && <p className="text-xs text-muted">Regular fee {regularFee}</p>}
          </>
        ) : (
          <>
            <p className="text-xs font-semibold text-muted">Course fee</p>
            <p className="mt-0.5 font-heading text-lg font-bold text-fg">{regularFee ?? "Ask for fees"}</p>
            {feeNote && <p className="text-xs text-muted">{feeNote}</p>}
          </>
        )}
      </div>

      {b.note && <p className="mt-4 text-sm text-muted">{b.note}</p>}

      <div className="mt-auto pt-6">
        <RegisterButton interest={b.course} batchId={b.id} waitlist={full} className={full ? softBtn : primaryBtn}>
          {full ? (
            <>
              <Hourglass className="h-4 w-4" /> Join the waiting list
            </>
          ) : (
            <>
              Register for this batch <ArrowRight className="h-4 w-4" />
            </>
          )}
        </RegisterButton>
      </div>
    </article>
  );
}
