"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Hourglass, Send } from "lucide-react";
import { getSource, track } from "@/lib/analytics";
import { SELECT_BATCH_EVENT, type SelectBatchDetail } from "@/lib/batches";
import { site, whatsappLink } from "@/lib/site";
import type { CourseId } from "@/lib/types";
import { WhatsAppIcon } from "./ui/icons";

export type BatchOption = {
  id: string;
  course: "online" | "physical";
  label: string;
  full: boolean;
};

const interests: { id: CourseId; label: string }[] = [
  { id: "online", label: "Online spoken English (Zoom)" },
  { id: "physical", label: "Physical class (Malabe)" },
  { id: "seminar", label: "Free introductory seminar" },
  { id: "schools", label: "O/L seminar / school workshop" },
];

const roles = ["I'm a student", "I'm a parent", "I'm a teacher / school"];

const levels = ["Beginner", "Intermediate", "Advanced", "Not sure"];

const field =
  "w-full min-h-12 rounded-xl border border-line bg-soft px-4 py-3 text-base text-fg placeholder:text-muted/70 outline-none transition focus:border-primary focus:bg-card focus:ring-4 focus:ring-primary/10";

const label = "mb-1.5 block text-sm font-medium text-fg";

type Kind = "registration" | "waiting list" | "enquiry";
type Status = { tone: "ok" | "info" | "error"; text: string } | null;

type Props = {
  batches: BatchOption[];
  defaultInterest?: CourseId;
  /** True when enquiries are also saved to the teacher's Google Sheet. */
  canSave: boolean;
};

export function EnquiryForm({ batches, defaultInterest = "online", canSave }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [interest, setInterest] = useState<CourseId>(defaultInterest);
  const [batchId, setBatchId] = useState("");
  const [wantsWaitlist, setWantsWaitlist] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  const isBatchCourse = interest === "online" || interest === "physical";
  const courseBatches = batches.filter((b) => b.course === interest);
  const chosen = courseBatches.find((b) => b.id === batchId);

  let kind: Kind = "enquiry";
  if (isBatchCourse) {
    kind = courseBatches.length === 0 || chosen?.full || wantsWaitlist ? "waiting list" : "registration";
  }

  // "Register" buttons elsewhere on the page preselect the course and batch here.
  useEffect(() => {
    const onSelect = (e: Event) => {
      const { interest: next, batchId: nextBatch, waitlist } = (e as CustomEvent<SelectBatchDetail>).detail;
      if (interests.some((i) => i.id === next)) setInterest(next as CourseId);
      setBatchId(nextBatch ?? "");
      setWantsWaitlist(Boolean(waitlist && !nextBatch));
      setStatus(null);
      window.setTimeout(() => formRef.current?.querySelector<HTMLInputElement>("input[name=name]")?.focus({ preventScroll: true }), 700);
    };
    window.addEventListener(SELECT_BATCH_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_BATCH_EVENT, onSelect);
  }, []);

  const collect = () => {
    const data = new FormData(formRef.current!);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const course = interests.find((i) => i.id === interest)?.label ?? interest;
    const batch = !isBatchCourse
      ? ""
      : chosen
        ? chosen.label
        : courseBatches.length
          ? kind === "waiting list"
            ? "Waiting list for the next intake"
            : "Any upcoming batch"
          : "Waiting list for the next intake";
    return {
      name: get("name"),
      phone: get("phone"),
      role: get("role"),
      level: get("level"),
      message: get("message"),
      website: get("website"),
      interest: course,
      batch,
      type: kind,
      source: getSource(),
      page: window.location.pathname,
    };
  };

  const save = (entry: ReturnType<typeof collect>) =>
    fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
      keepalive: true,
    })
      .then((r) => r.json() as Promise<{ ok: boolean; saved?: boolean }>)
      .catch(() => ({ ok: false, saved: false }));

  const opening: Record<Kind, string> = {
    registration: "Hi Ruwan sir, I'd like to register for IMA English.",
    "waiting list": "Hi Ruwan sir, please add me to the waiting list for IMA English.",
    enquiry: "Hi Ruwan sir, I'd like to know more about IMA English.",
  };

  // Primary path: WhatsApp, with the details also saved in the background.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const entry = collect();
    const lines = [
      opening[kind],
      "",
      `Name: ${entry.name}`,
      entry.role,
      entry.phone ? `Phone: ${entry.phone}` : null,
      `Course: ${entry.interest}`,
      entry.batch ? `Batch: ${entry.batch}` : null,
      `English level: ${entry.level}`,
      entry.message ? `Message: ${entry.message}` : null,
    ].filter((l) => l !== null);

    // Open WhatsApp first, inside the click, so pop-up blockers allow it.
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    track("enquiry_submit", { method: "whatsapp", type: kind, course: interest });
    setStatus({ tone: "info", text: "WhatsApp opened. Just press send." });

    if (canSave) {
      void save(entry).then((r) => {
        if (r.saved) {
          setStatus({ tone: "ok", text: "WhatsApp opened. Your details are saved too, so we'll follow up even if the message isn't sent." });
        }
      });
    }
  };

  // Secondary path for visitors without WhatsApp (needs a phone number so we can call back).
  const onSubmitWithoutWhatsApp = async () => {
    const form = formRef.current!;
    const phone = form.querySelector<HTMLInputElement>("input[name=phone]")!;
    phone.required = true;
    const valid = form.reportValidity();
    phone.required = false;
    if (!valid) return;

    setBusy(true);
    const entry = collect();
    const r = await save(entry);
    setBusy(false);
    if (r.saved) {
      track("enquiry_submit", { method: "form", type: kind, course: interest });
      form.reset();
      setBatchId("");
      setWantsWaitlist(false);
      setStatus({
        tone: "ok",
        text:
          kind === "waiting list"
            ? "You're on the waiting list. We'll call you as soon as places open."
            : "Thank you! We've received your details and will call you soon.",
      });
    } else {
      setStatus({
        tone: "error",
        text: `Sorry, that didn't go through. Please call or WhatsApp ${site.phone.display}.`,
      });
    }
  };

  return (
    <form ref={formRef} id="enquiry" onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label>
        <span className={label}>Your name</span>
        <input name="name" required maxLength={80} autoComplete="name" placeholder="Full name" className={field} />
      </label>
      <label>
        <span className={label}>Phone {canSave ? "(needed if not using WhatsApp)" : "(optional)"}</span>
        <input name="phone" type="tel" maxLength={30} autoComplete="tel" placeholder="07X XXX XXXX" className={field} />
      </label>
      <label>
        <span className={label}>I am</span>
        <select name="role" className={field} defaultValue={roles[0]}>
          {roles.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </label>
      <label>
        <span className={label}>English level</span>
        <select name="level" className={field} defaultValue={levels[0]}>
          {levels.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </label>
      <label className="sm:col-span-2">
        <span className={label}>Interested in</span>
        <select
          name="interest"
          className={field}
          value={interest}
          onChange={(e) => {
            setInterest(e.target.value as CourseId);
            setBatchId("");
            setWantsWaitlist(false);
          }}
        >
          {interests.map((i) => (
            <option key={i.id} value={i.id}>
              {i.label}
            </option>
          ))}
        </select>
      </label>

      {isBatchCourse &&
        (courseBatches.length > 0 ? (
          <label className="sm:col-span-2">
            <span className={label}>Batch</span>
            <select
              name="batch"
              className={field}
              value={wantsWaitlist && !batchId ? "__waitlist" : batchId}
              onChange={(e) => {
                const v = e.target.value;
                setWantsWaitlist(v === "__waitlist");
                setBatchId(v === "__waitlist" ? "" : v);
              }}
            >
              <option value="">Any upcoming batch</option>
              {courseBatches.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.label}
                  {b.full ? " (full, waiting list)" : ""}
                </option>
              ))}
              <option value="__waitlist">None of these, add me to the waiting list</option>
            </select>
          </label>
        ) : (
          <p className="flex items-start gap-3 rounded-xl border border-dashed border-line bg-soft px-4 py-3 text-sm text-muted sm:col-span-2">
            <Hourglass className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            Dates for the next intake aren&apos;t announced yet. Send your details and we&apos;ll add you to the waiting
            list and contact you first.
          </p>
        ))}

      <label className="sm:col-span-2">
        <span className={label}>Message (optional)</span>
        <textarea name="message" rows={3} maxLength={1000} placeholder="Your question…" className={`${field} resize-none`} />
      </label>

      {/* Honeypot for spam bots: hidden from people and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:flex-wrap sm:items-center">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-on-primary shadow-soft transition hover:bg-brand-strong sm:w-auto"
        >
          <WhatsAppIcon className="h-4 w-4" />
          {kind === "registration" ? "Register on WhatsApp" : kind === "waiting list" ? "Join waiting list on WhatsApp" : "Send on WhatsApp"}
        </button>
        {canSave && (
          <button
            type="button"
            onClick={onSubmitWithoutWhatsApp}
            disabled={busy}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line bg-card px-6 py-3.5 text-sm font-semibold text-fg transition hover:border-primary hover:text-primary disabled:opacity-60 sm:w-auto"
          >
            <Send className="h-4 w-4" /> {busy ? "Sending…" : "Send without WhatsApp"}
          </button>
        )}
      </div>

      <p
        className={
          status?.tone === "error"
            ? "text-sm font-medium text-red-600 dark:text-red-400 sm:col-span-2"
            : status?.tone === "ok"
              ? "flex items-start gap-2 text-sm font-medium text-fg sm:col-span-2"
              : "text-sm text-muted sm:col-span-2"
        }
        aria-live="polite"
      >
        {status?.tone === "ok" && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />}
        {status?.text ??
          (canSave
            ? "Opens WhatsApp with your details filled in. No WhatsApp? Use the second button and we'll call you."
            : "Opens WhatsApp with your details filled in.")}
      </p>
    </form>
  );
}
