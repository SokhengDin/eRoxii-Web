// POST /api/quote: a quotation request for the parking system, sent to a Telegram chat.
//
// Environment (server only, never sent to the browser):
//   TELEGRAM_BOT_TOKEN        bot token from @BotFather
//   TELEGRAM_CHAT_ID          chat (or group) that receives the requests
//   TELEGRAM_THREAD_ID        optional: topic id in a forum group
//   QUOTE_COUNTRY_HEADER      optional: a header set by the proxy with the visitor's country code
//                             (cf-ipcountry behind Cloudflare); anything but KH is refused
//   TELEGRAM_API_BASE         optional: defaults to https://api.telegram.org (tests point it at a fake)

import type { NextRequest } from "next/server";

import { LANES, PROVINCES, SITE_TYPES, normalizeKhPhone, validateQuote, type QuoteInput } from "@/lib/quote";

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_IP = 5;
const hits = new Map<string, number[]>();

// limited: at most MAX_PER_IP requests per address per hour (in memory, per container).
function limited(ip: string): boolean {
  const now  = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_PER_IP) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return false;
}

function clientIp(req: NextRequest): string {
  return (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function reply(status: number, body: Record<string, unknown>) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  const countryHeader = process.env.QUOTE_COUNTRY_HEADER;
  if (countryHeader) {
    const country = (req.headers.get(countryHeader) || "").toUpperCase();
    if (country && country !== "KH") return reply(403, { ok: false, error: "cambodia_only" });
  }

  let q: QuoteInput;
  try {
    q = await req.json();
  } catch {
    return reply(400, { ok: false, error: "bad_request" });
  }
  if (!q || typeof q !== "object") return reply(400, { ok: false, error: "bad_request" });

  // A filled honeypot is a bot: answer as if it worked and send nothing.
  if (q.website) return reply(200, { ok: true });

  const fields = validateQuote(q);
  if (Object.keys(fields).length) return reply(422, { ok: false, error: "invalid", fields });

  if (limited(clientIp(req))) return reply(429, { ok: false, error: "too_many" });

  const token  = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error("quote: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set");
    return reply(503, { ok: false, error: "unavailable" });
  }

  const province = PROVINCES.find((p) => p.code === q.province)!;
  const siteType = SITE_TYPES.find((s) => s.code === q.siteType);
  const lanes    = LANES.find((l) => l.code === q.lanes);
  const phone    = normalizeKhPhone(q.phone)!;
  const when     = new Date().toLocaleString("en-GB", { timeZone: "Asia/Phnom_Penh", dateStyle: "medium", timeStyle: "short" });

  const lines = [
    "<b>New quotation request: Parking ALPR</b>",
    "",
    `<b>Name:</b> ${esc(q.name.trim())}`,
    `<b>Phone:</b> ${esc(phone)}`,
    `<b>Email:</b> ${esc(q.email.trim())}`,
    `<b>Parking place:</b> ${esc(q.place.trim())}`,
    `<b>Province:</b> ${province.name.en} (${province.name.km})`,
    siteType ? `<b>Type of site:</b> ${siteType.name.en}` : "",
    lanes ? `<b>Lanes:</b> ${lanes.name.en}` : "",
    q.message?.trim() ? `<b>Message:</b>\n${esc(q.message.trim())}` : "",
    "",
    `Sent ${when} (Phnom Penh), page language ${q.lang === "en" ? "English" : "Khmer"}.`,
  ].filter((l, i, all) => l !== "" || (i > 0 && all[i - 1] !== ""));

  const base = (process.env.TELEGRAM_API_BASE || "https://api.telegram.org").replace(/\/+$/, "");
  try {
    const res = await fetch(`${base}/bot${token}/sendMessage`, {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({
        chat_id:                  chatId,
        message_thread_id:        process.env.TELEGRAM_THREAD_ID ? Number(process.env.TELEGRAM_THREAD_ID) : undefined,
        text:                     lines.join("\n"),
        parse_mode:               "HTML",
        disable_web_page_preview: true,
      }),
      signal:  AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("quote: telegram answered", res.status, await res.text().catch(() => ""));
      return reply(502, { ok: false, error: "unavailable" });
    }
  } catch (err) {
    console.error("quote: telegram unreachable", err);
    return reply(502, { ok: false, error: "unavailable" });
  }
  return reply(200, { ok: true });
}
