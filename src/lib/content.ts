/**
 * Loads the content that the teacher can change without a code edit.
 *
 * If the Google Sheet tabs are published (see docs/UPDATING-THE-SITE.md) and their
 * CSV links are set in the environment, batches, fees and testimonials come from
 * the sheet and refresh every 5 minutes. Otherwise, or if the sheet cannot be
 * reached, the values in src/lib/site.ts are used. Server-only: do not import
 * this file from a "use client" component.
 */

import { cache } from "react";
import { upcomingBatches, todayInColombo } from "./batches";
import { batches as localBatches, faqs as localFaqs, fees as localFees, site, testimonials as localTestimonials } from "./site";
import type { Batch, BatchCourse, CourseId, Faq, Fees, LiveContent, Testimonial } from "./types";

const SHEET_REFRESH_SECONDS = 300;

type Row = Record<string, string>;

/** Minimal RFC 4180 CSV parser (quoted fields, escaped quotes, CRLF). */
export function parseCsv(text: string): Row[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') {
        quoted = false;
      } else {
        field += c;
      }
    } else if (c === '"') {
      quoted = true;
    } else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += c;
    }
  }
  if (field !== "" || row.length) {
    row.push(field);
    rows.push(row);
  }

  const [header, ...body] = rows;
  if (!header) return [];
  const keys = header.map((h) => h.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""));
  return body
    .filter((r) => r.some((v) => v.trim() !== ""))
    .map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? "").trim()])));
}

/** Accepts 2027-02-02 (recommended), 2/2/2027 (read as day/month, the Sri Lankan way) or "2 Feb 2027". */
function normalizeDate(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const v = value.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
  const dmy = v.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
  if (dmy) {
    const [, d, m, y] = dmy;
    return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
  }
  const parsed = Date.parse(`${v} UTC`);
  return Number.isNaN(parsed) ? undefined : new Date(parsed).toISOString().slice(0, 10);
}

function toCourse(value: string | undefined): CourseId | undefined {
  const v = (value ?? "").trim().toLowerCase();
  if (v === "online" || v === "physical" || v === "seminar" || v === "schools") return v;
  if (/online|zoom/.test(v)) return "online";
  if (/physical|malabe|in.?person/.test(v)) return "physical";
  if (/seminar|free/.test(v) && !/o\/?l|school/.test(v)) return "seminar";
  if (/school|o\/?l|workshop/.test(v)) return "schools";
  return undefined;
}

function toBatch(r: Row): Batch | null {
  const course = toCourse(r.course);
  const startDate = normalizeDate(r.start_date ?? r.start);
  if ((course !== "online" && course !== "physical") || !startDate) return null;

  const status = (r.status ?? "").toLowerCase();
  const seats = Number.parseInt(r.seats_left ?? "", 10);
  return {
    id: r.id || `${course}-${startDate}`,
    course: course as BatchCourse,
    startDate,
    days: r.days ?? "",
    time: r.time ?? "",
    status: /full|wait/.test(status) ? "full" : /closed|hide|hidden|cancel/.test(status) ? "closed" : "open",
    seatsLeft: Number.isFinite(seats) ? seats : undefined,
    fee: r.fee || undefined,
    earlyBirdFee: r.early_bird_fee || undefined,
    earlyBirdUntil: normalizeDate(r.early_bird_until),
    note: r.note || undefined,
  };
}

async function fetchSheet(url: string | undefined): Promise<Row[] | null> {
  if (!url) return null;
  try {
    const res = await fetch(url, { next: { revalidate: SHEET_REFRESH_SECONDS, tags: ["sheet"] } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return parseCsv(await res.text());
  } catch (err) {
    console.error(`[content] Could not load ${url}, using src/lib/site.ts instead.`, err);
    return null;
  }
}

function feesFaq(fees: Fees): Faq[] {
  const published = fees.online || fees.physical;
  if (!published) return localFaqs;
  return localFaqs.map((f) =>
    f.id === "fees"
      ? {
          ...f,
          a: `Current fees are shown on each course and with every upcoming batch, including any early-bird price. For payment questions, call or WhatsApp ${site.phone.display}.`,
        }
      : f,
  );
}

/** Cached per request, so every component on a page shares one set of sheet fetches. */
export const getContent = cache(async (): Promise<LiveContent> => {
  const [batchRows, feeRows, testimonialRows] = await Promise.all([
    fetchSheet(process.env.SHEET_BATCHES_CSV_URL),
    fetchSheet(process.env.SHEET_FEES_CSV_URL),
    fetchSheet(process.env.SHEET_TESTIMONIALS_CSV_URL),
  ]);

  const allBatches = batchRows ? batchRows.map(toBatch).filter((b): b is Batch => b !== null) : localBatches;

  const fees: Fees = { ...localFees };
  if (feeRows) {
    for (const r of feeRows) {
      const course = toCourse(r.course);
      if (course) fees[course] = r.fee ? { amount: r.fee, note: r.note || undefined } : null;
    }
  }

  const testimonials: Testimonial[] = testimonialRows
    ? testimonialRows
        .filter((r) => r.name && r.quote && !/^(no|hide|hidden)$/i.test(r.show ?? ""))
        .map((r) => ({ name: r.name, role: r.role || undefined, quote: r.quote, course: r.course || undefined }))
    : localTestimonials;

  const today = todayInColombo();
  return {
    today,
    batches: upcomingBatches(allBatches, today),
    fees,
    testimonials,
    faqs: feesFaq(fees),
  };
});
