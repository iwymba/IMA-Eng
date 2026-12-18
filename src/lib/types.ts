/** Shared content types. Safe to import from both server and client components. */

export type CourseId = "online" | "physical" | "seminar" | "schools";

/** A course that runs in batches (has start dates and class times). */
export type BatchCourse = "online" | "physical";

export type Fee = {
  /** Shown exactly as written, e.g. "LKR 15,000" or "Free". */
  amount: string;
  /** Optional small print, e.g. "full 3-month course" or "per month". */
  note?: string;
};

export type Fees = Record<CourseId, Fee | null>;

export type Batch = {
  id: string;
  course: BatchCourse;
  /** First class, as YYYY-MM-DD. */
  startDate: string;
  days: string;
  time: string;
  /** open = taking registrations · full = waiting list only · closed = hidden from the site */
  status: "open" | "full" | "closed";
  seatsLeft?: number;
  /** Overrides the course fee for this batch only. */
  fee?: string;
  earlyBirdFee?: string;
  /** Last day of the early-bird price, as YYYY-MM-DD. */
  earlyBirdUntil?: string;
  note?: string;
};

export type Testimonial = {
  name: string;
  /** e.g. "University student, Kandy" or "Parent of an O/L student" */
  role?: string;
  quote: string;
  /** Which course they took, e.g. "Online Spoken English" */
  course?: string;
};

export type Result = { value: string; label: string };

export type Faq = { id?: string; q: string; a: string };

/** Everything the pages need that can change without a code edit. */
export type LiveContent = {
  /** Today in Sri Lanka, YYYY-MM-DD. */
  today: string;
  /** Upcoming, visible batches only, soonest first. */
  batches: Batch[];
  fees: Fees;
  testimonials: Testimonial[];
  faqs: Faq[];
};
