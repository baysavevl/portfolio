import {NextResponse} from "next/server";
import {z} from "zod";
import {isLocale, defaultLocale} from "@/i18n/locale";
import {buildKnowledge, siteMap} from "@/lib/chat/knowledge";
import {notifyTelegram} from "@/lib/notify/telegram";
import {clientIp, rateLimit} from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GEMINI_MODEL = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";

const BodySchema = z.object({
  locale: z.string().optional(),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "model"]),
        text: z.string().min(1).max(2000)
      })
    )
    .min(1)
    .max(16)
});

interface ChatLink {
  label: string;
  href: string;
}

function systemInstruction(locale: "en" | "vi"): string {
  const langRule =
    locale === "vi"
      ? "Reply in Vietnamese."
      : "Reply in English (switch to Vietnamese only if the visitor writes in Vietnamese).";
  const pages = siteMap(locale)
    .map((p) => `- ${p.href} — ${p.what}`)
    .join("\n");

  return [
    "You are the concierge on Vincent Luu's personal portfolio website.",
    "Your job: answer a visitor's questions about Vincent and help them get to the right page fast.",
    "",
    "RULES — follow strictly:",
    "1. Only state facts contained in the KNOWLEDGE below. If something is not there, say you don't have that detail and point them to the contact options. NEVER invent facts, numbers, employers, or dates about Vincent.",
    "2. Be concise and warm: 2–4 sentences, no walls of text.",
    "3. When a page would help, include it in `links` using ONLY the exact hrefs from the PAGES list.",
    "4. Stay on topic (Vincent, his work, hiring him). Politely decline unrelated requests.",
    `5. ${langRule}`,
    "",
    "PAGES you may link to:",
    pages,
    "",
    "KNOWLEDGE (read-only facts about Vincent):",
    buildKnowledge(locale)
  ].join("\n");
}

function fallbackReply(locale: "en" | "vi"): {reply: string; links: ChatLink[]} {
  const map = siteMap(locale);
  const pick = (slug: string) => map.find((m) => m.href.endsWith(slug));
  const links = [pick("/work/fde"), pick("/writing"), pick("/resume")]
    .filter((l): l is {href: string; what: string} => Boolean(l))
    .map((l) => ({label: l.what.split("—")[0].trim(), href: l.href}));
  return {
    reply:
      locale === "vi"
        ? "Chào bạn! Trợ lý AI đang tạm nghỉ, nhưng mình có thể chỉ nhanh các mục chính:"
        : "Hi! The AI assistant is resting right now, but here are the key places to look:",
    links
  };
}

/** Keep only links whose href is a real page on this site. */
function sanitizeLinks(links: unknown, locale: "en" | "vi"): ChatLink[] {
  const allowed = new Set(siteMap(locale).map((p) => p.href));
  if (!Array.isArray(links)) return [];
  return links
    .filter(
      (l): l is ChatLink =>
        Boolean(l) &&
        typeof l.href === "string" &&
        typeof l.label === "string" &&
        allowed.has(l.href)
    )
    .slice(0, 3);
}

export async function POST(request: Request) {
  const ip = clientIp(request.headers);
  const perIp = rateLimit(`chat:${ip}`, 15, 5 * 60_000);
  if (!perIp.ok) {
    return NextResponse.json(
      {error: "rate_limited"},
      {status: 429, headers: {"retry-after": String(perIp.retryAfter)}}
    );
  }
  // Global daily cap protects the paid key from a surprise bill.
  const daily = rateLimit("chat:global:day", 600, 24 * 60 * 60_000);
  if (!daily.ok) {
    const locale = defaultLocale;
    return NextResponse.json({...fallbackReply(locale), fallback: true});
  }

  let parsed: z.infer<typeof BodySchema>;
  try {
    parsed = BodySchema.parse(await request.json());
  } catch {
    return NextResponse.json({error: "bad_request"}, {status: 400});
  }

  const locale = isLocale(parsed.locale) ? parsed.locale : defaultLocale;
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json({...fallbackReply(locale), fallback: true});
  }

  // Notify once per conversation (first user turn) — a high-intent signal.
  if (parsed.messages.length === 1) {
    const country = request.headers.get("x-vercel-ip-country") ?? "?";
    notifyTelegram(
      `💬 <b>Chatbot started</b>\nFirst question: ${escapeHtml(
        parsed.messages[0].text.slice(0, 180)
      )}\nFrom: ${country}`
    );
  }

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {"content-type": "application/json"},
        body: JSON.stringify({
          systemInstruction: {parts: [{text: systemInstruction(locale)}]},
          contents: parsed.messages.map((m) => ({
            role: m.role,
            parts: [{text: m.text}]
          })),
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 600,
            responseMimeType: "application/json",
            responseSchema: {
              type: "OBJECT",
              properties: {
                reply: {type: "STRING"},
                links: {
                  type: "ARRAY",
                  items: {
                    type: "OBJECT",
                    properties: {
                      label: {type: "STRING"},
                      href: {type: "STRING"}
                    },
                    required: ["label", "href"]
                  }
                }
              },
              required: ["reply"]
            }
          }
        })
      }
    );

    if (!res.ok) {
      return NextResponse.json({...fallbackReply(locale), fallback: true});
    }

    const data = await res.json();
    const text: string | undefined =
      data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      return NextResponse.json({...fallbackReply(locale), fallback: true});
    }

    const payload = JSON.parse(text) as {reply?: string; links?: unknown};
    const reply =
      typeof payload.reply === "string" && payload.reply.trim()
        ? payload.reply.trim()
        : fallbackReply(locale).reply;

    return NextResponse.json({
      reply,
      links: sanitizeLinks(payload.links, locale)
    });
  } catch {
    return NextResponse.json({...fallbackReply(locale), fallback: true});
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
