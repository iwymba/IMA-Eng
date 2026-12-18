/** Date and batch helpers. Safe to import from both server and client components. */

import type { Batch, BatchCourse } from "./types";

/** Fired by "Register" buttons so the enquiry form can preselect the course and batch. */
export const SELECT_BATCH_EVENT = "ima:select-batch";

export type SelectBatchDetail = {
  interest: string;
  batchId?: string;
  waitlist?: boolean;
};

export const courseLabels: Record<BatchCourse, { short: string; mode: string }> = {
  online: { short: "Online", mode: "Zoom · live online" },
  physical: { short: "Malabe", mode: "In person · IMA Academy, Malabe" },
};

/** Today's date in Sri Lanka as YYYY-MM-DD, whatever time zone the server runs in. */
export function todayInColombo(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Colombo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** "Tue, 2 Feb 2027". The same output on server and browser, so no hydration mismatch. */
export function formatDate(iso: string, withWeekday = true) {
  return new Intl.DateTimeFormat("en-GB", {
    ...(withWeekday ? { weekday: "short" as const } : {}),
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

/** Visible batches that have not started yet, soonest first. */
export function upcomingBatches(list: Batch[], today: string) {
  return list
    .filter((b) => b.status !== "closed" && b.startDate >= today)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export function isEarlyBird(b: Batch, today: string) {
  return Boolean(b.earlyBirdFee && b.earlyBirdUntil && b.earlyBirdUntil >= today);
}

export function batchLabel(b: Batch) {
  return `${courseLabels[b.course].short} · starts ${formatDate(b.startDate)} · ${b.days}, ${b.time}`;
}
