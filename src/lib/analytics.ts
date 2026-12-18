/**
 * Visitor statistics (Google Analytics 4).
 * Nothing is loaded or sent until NEXT_PUBLIC_GA_ID is set (see docs/UPDATING-THE-SITE.md).
 * Browser-only helpers: call them from event handlers or effects.
 */

import { sendGAEvent } from "@next/third-parties/google";

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type Params = Record<string, string | number | boolean | undefined>;

export function track(event: string, params: Params = {}) {
  if (!GA_ID || typeof window === "undefined") return;
  sendGAEvent("event", event, params);
}

const SOURCE_KEY = "ima:source";

/**
 * Remembers where this visit came from (e.g. "facebook / jan-batch-post" or "google.com"),
 * once per browser session, so an enquiry made several pages later still knows its source.
 * Add ?utm_source=facebook&utm_campaign=jan-batch to links you post on social media.
 */
export function rememberSource() {
  try {
    if (sessionStorage.getItem(SOURCE_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const utm = params.get("utm_source");
    let source = "direct";
    if (utm) {
      const campaign = params.get("utm_campaign");
      source = campaign ? `${utm} / ${campaign}` : utm;
    } else if (document.referrer) {
      const host = new URL(document.referrer).hostname.replace(/^www\./, "");
      if (host !== window.location.hostname.replace(/^www\./, "")) source = host;
    }
    sessionStorage.setItem(SOURCE_KEY, source);
  } catch {
    // Private mode or blocked storage: the source is simply unknown.
  }
}

export function getSource() {
  try {
    return sessionStorage.getItem(SOURCE_KEY) ?? "direct";
  } catch {
    return "unknown";
  }
}
