import { NextResponse, type NextRequest } from "next/server";
import { interests } from "@/content/site";
import { leadRequestSchema } from "@/lib/lead";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/lead
 * 1. honeypot  → pretend success, drop silently
 * 2. rate limit per IP (5 / 10 min)
 * 3. zod validation
 * 4. forward to Google Sheets (Apps Script web app, LEADS_WEBHOOK_URL)
 * 5. optional ping to Slack/Discord (LEADS_NOTIFY_WEBHOOK_URL)
 */
export async function POST(req: NextRequest) {
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // 1. honeypot — bots fill every field. Look successful so they don't retry.
  if (body && typeof body === "object" && "website" in body && String((body as { website?: unknown }).website ?? "").trim()) {
    console.warn("[lead] honeypot triggered", { ip });
    return NextResponse.json({ ok: true });
  }

  // 2. rate limit
  const rl = rateLimit(ip);
  if (!rl.ok) {
    console.warn("[lead] rate limited", { ip });
    return NextResponse.json({ ok: false, error: "Too many requests" }, { status: 429, headers: { "Retry-After": String(rl.retryAfter) } });
  }

  // 3. validate
  const parsed = leadRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid lead", issues: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const d = parsed.data;
  const lead = {
    timestamp: new Date().toISOString(),
    name: d.name,
    phone: `+91${d.phone}`,
    interest: interests.find((i) => i.id === d.interest)?.label ?? d.interest,
    teamSize: d.teamSize,
    start: d.start,
    company: d.company || "",
    email: d.email || "",
    visitDate: d.visitDate || "",
    utm_source: d.meta.utm_source || "",
    utm_medium: d.meta.utm_medium || "",
    utm_campaign: d.meta.utm_campaign || "",
    utm_term: d.meta.utm_term || "",
    utm_content: d.meta.utm_content || "",
    ref: d.meta.ref || "",
    pageUrl: d.meta.pageUrl || "",
    referrer: d.meta.referrer || "",
    device: d.meta.device || "",
    clientTimestamp: d.meta.clientTimestamp || "",
    userAgent: (req.headers.get("user-agent") ?? "").slice(0, 300),
  };

  // 4. Google Sheets
  const sheetUrl = process.env.LEADS_WEBHOOK_URL;
  if (!sheetUrl) {
    // No destination configured: log the full payload so nothing is lost (visible in Vercel logs).
    console.warn("[lead] LEADS_WEBHOOK_URL not set — lead logged only:", JSON.stringify(lead));
  } else {
    try {
      const res = await fetch(sheetUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, secret: process.env.LEADS_WEBHOOK_SECRET || "" }),
        redirect: "follow", // Apps Script answers with a 302 to googleusercontent.com
        signal: AbortSignal.timeout(10000),
      });
      const text = await res.text();
      if (!res.ok || /"ok"\s*:\s*false/.test(text)) throw new Error(`Sheets ${res.status}: ${text.slice(0, 200)}`);
      console.info("[lead] saved", { name: lead.name, interest: lead.interest, ref: lead.ref });
    } catch (err) {
      console.error("[lead] sheet webhook failed", err, JSON.stringify(lead));
      return NextResponse.json({ ok: false, error: "Could not save lead" }, { status: 502 });
    }
  }

  // 5. instant ping (never blocks or fails the request)
  const notifyUrl = process.env.LEADS_NOTIFY_WEBHOOK_URL;
  if (notifyUrl) {
    const text = `New Workbae lead: *${lead.name}* (${lead.phone}) — ${lead.interest}, ${lead.teamSize}, starting ${lead.start}${lead.visitDate ? `, visit ${lead.visitDate}` : ""}${lead.ref ? ` · ref ${lead.ref}` : ""}`;
    await fetch(notifyUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, content: text.replace(/\*/g, "**") }), // Slack uses text, Discord uses content
      signal: AbortSignal.timeout(5000),
    }).catch((e) => console.error("[lead] notify failed", e));
  }

  return NextResponse.json({ ok: true });
}

export function GET() {
  return NextResponse.json({ ok: false, error: "Method not allowed" }, { status: 405 });
}
