import {NextResponse} from "next/server";
import {z} from "zod";
import {notifyTelegram, telegramConfigured} from "@/lib/notify/telegram";
import {clientIp, rateLimit} from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Only these high-intent events are worth a ping — not every pageview. */
const EVENTS = {
  arrival: "👀 New visitor",
  fde_view: "🎯 Viewed the FDE page",
  resume_download: "📄 Opened the résumé / CV",
  contact_click: "✉️ Clicked a contact link"
} as const;

const BodySchema = z.object({
  event: z.enum(["arrival", "fde_view", "resume_download", "contact_click"]),
  path: z.string().max(256).optional(),
  ref: z.string().max(256).optional(),
  detail: z.string().max(120).optional()
});

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function POST(request: Request) {
  const ip = clientIp(request.headers);

  // Cheap abuse brake: at most a handful of pings per IP per minute.
  const perIp = rateLimit(`track:${ip}`, 12, 60_000);
  if (!perIp.ok) return new NextResponse(null, {status: 204});

  if (!telegramConfigured()) return new NextResponse(null, {status: 204});

  let body: z.infer<typeof BodySchema>;
  try {
    body = BodySchema.parse(await request.json());
  } catch {
    return new NextResponse(null, {status: 400});
  }

  // Aggregate context only — no IPs, names, or other personal data.
  const country = request.headers.get("x-vercel-ip-country") ?? "?";
  const city = request.headers.get("x-vercel-ip-city");
  const ua = request.headers.get("user-agent") ?? "";
  const device = /mobile/i.test(ua) ? "📱 mobile" : "💻 desktop";

  const label = EVENTS[body.event];
  const parts = [`<b>${label}</b>`];
  if (body.path) parts.push(`Page: ${escapeHtml(body.path)}`);
  if (body.ref) parts.push(`From: ${escapeHtml(body.ref)}`);
  if (body.detail) parts.push(`Detail: ${escapeHtml(body.detail)}`);
  parts.push(
    `Where: ${device} · ${escapeHtml(
      city ? `${decodeURIComponent(city)}, ${country}` : country
    )}`
  );

  notifyTelegram(parts.join("\n"));
  return new NextResponse(null, {status: 204});
}
