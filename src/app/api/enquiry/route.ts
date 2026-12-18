/**
 * Saves each enquiry / registration to the teacher's own Google Sheet
 * (through a Google Apps Script web app, see docs/UPDATING-THE-SITE.md).
 *
 *   ENQUIRY_WEBHOOK_URL     the Apps Script web-app URL
 *   ENQUIRY_WEBHOOK_SECRET  any long random text, the same value as in the script
 *
 * Without these, the route answers { saved: false } and the form still works
 * through WhatsApp exactly as before.
 */

const LIMITS: Record<string, number> = {
  name: 80,
  phone: 30,
  role: 60,
  level: 30,
  interest: 80,
  batch: 160,
  type: 30,
  message: 1000,
  source: 160,
  page: 160,
};

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max) : "";
}

/** Stops a cell such as "=HYPERLINK(...)" from running as a formula in the sheet. */
function sheetSafe(value: string) {
  return /^[=+\-@]/.test(value) ? `'${value}` : value;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: a hidden field real visitors never fill in.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: true, saved: false });
  }

  const entry: Record<string, string> = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    entry[key] = sheetSafe(clean(body[key], max));
  }
  // The "message" field may hold line breaks; keep them.
  entry.message = sheetSafe(typeof body.message === "string" ? body.message.trim().slice(0, LIMITS.message) : "");

  if (!entry.name) {
    return Response.json({ ok: false, error: "Name is required" }, { status: 400 });
  }

  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) {
    return Response.json({ ok: true, saved: false });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: process.env.ENQUIRY_WEBHOOK_SECRET ?? "",
        receivedAt: new Date().toISOString(),
        ...entry,
      }),
      cache: "no-store",
    });
    const reply = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (!res.ok || !reply?.ok) throw new Error(`Webhook answered ${res.status}`);
    return Response.json({ ok: true, saved: true });
  } catch (err) {
    console.error("[enquiry] Could not save to the sheet:", err);
    return Response.json({ ok: false, saved: false, error: "Could not save" }, { status: 502 });
  }
}
