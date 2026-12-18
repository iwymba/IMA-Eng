"use client";

import { useEffect } from "react";
import { rememberSource, track } from "@/lib/analytics";

/**
 * Records where visitors came from, and which WhatsApp / call buttons they press,
 * without having to wire up every link by hand. Renders nothing.
 */
export function AnalyticsEvents() {
  useEffect(() => {
    rememberSource();

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const area = link.closest("section[id], header, footer, nav[aria-label]");
      const params = {
        location: area?.id || area?.getAttribute("aria-label") || area?.tagName.toLowerCase() || "page",
        page: window.location.pathname,
        label: link.textContent?.trim().replace(/\s+/g, " ").slice(0, 80) || link.getAttribute("aria-label") || "",
      };

      if (href.includes("wa.me/")) track("whatsapp_click", params);
      else if (href.startsWith("tel:")) track("call_click", params);
      else if (link.dataset.track) track(link.dataset.track, params);
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
