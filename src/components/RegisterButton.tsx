"use client";

import type { MouseEvent, ReactNode } from "react";
import { track } from "@/lib/analytics";
import { SELECT_BATCH_EVENT, type SelectBatchDetail } from "@/lib/batches";

type Props = SelectBatchDetail & {
  children: ReactNode;
  className?: string;
};

/**
 * Scrolls to the enquiry form and preselects this course / batch in it.
 * If the page has no form, it falls back to the home page's form.
 */
export function RegisterButton({ interest, batchId, waitlist, children, className }: Props) {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    track(waitlist ? "waitlist_click" : "register_click", { course: interest, batch_id: batchId ?? "next" });
    const contact = document.getElementById("contact");
    if (!document.getElementById("enquiry") || !contact) return;
    e.preventDefault();
    window.dispatchEvent(new CustomEvent<SelectBatchDetail>(SELECT_BATCH_EVENT, { detail: { interest, batchId, waitlist } }));
    contact.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <a href="/#contact" onClick={onClick} className={className}>
      {children}
    </a>
  );
}
