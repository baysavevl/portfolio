# Concierge chatbot + Telegram traffic notifier

Two opt-in features that stay **fully off until you add secrets**. With no keys,
the chatbot shows a scripted navigation menu and the notifier is a silent no-op —
the site builds and runs normally either way.

All four values are **server-only**. Never prefix any of them with
`NEXT_PUBLIC_`, or the key ships to the browser and gets scraped.

## 1. Gemini chatbot

The chatbot (`ChatWidget`, bottom-right on every page) answers questions about
Vincent and routes visitors to the right page. It is **grounded**: the server
builds its knowledge from the same typed content the site renders
(`src/lib/chat/knowledge.ts`), and the system prompt forbids inventing facts, so
it cannot make up claims about a real person.

**Setup**

1. Create a key at <https://aistudio.google.com/apikey>.
2. Add it to `.env.local` (local) and to Vercel project env (production):

   ```
   GEMINI_API_KEY=your-key-here
   # optional, defaults to gemini-2.5-flash
   GEMINI_MODEL=gemini-2.5-flash
   ```

**How it's protected**

- Key lives only in the server route `src/app/api/chat/route.ts`.
- Per-IP limit (15 req / 5 min) + a global daily cap (600/day) guard the bill.
- Structured JSON output; suggested links are filtered to real site pages only.
- On any error/quota/missing key → graceful scripted fallback.

## 2. Telegram traffic notifier

Pings a Telegram group **you own** on high-intent moments — not every pageview:

| Event | Fires when |
|-------|-----------|
| 👀 arrival | first page of a session (once per session) |
| 🎯 fde_view | the `/work/fde` page is reached (once per session) |
| 📄 resume_download | a visitor opens the CV / a `.pdf` link |
| ✉️ contact_click | a visitor clicks email or LinkedIn |
| 💬 chatbot started | someone sends a first chatbot message |

Messages carry only coarse, non-personal context (country, city, mobile/desktop).
No IPs, names, or identifiers are sent.

**Setup**

1. In Telegram, message **@BotFather** → `/newbot` → copy the **bot token**.
2. Create a group, add your bot to it.
3. Get the group **chat id** (e.g. add **@RawDataBot** briefly, or call
   `https://api.telegram.org/bot<TOKEN>/getUpdates` after posting in the group).
   Group ids look like `-100xxxxxxxxxx`.
4. Add to `.env.local` and Vercel env:

   ```
   TELEGRAM_BOT_TOKEN=123456:ABC-...
   TELEGRAM_CHAT_ID=-100xxxxxxxxxx
   ```

**Code**

- Notifier lib: `src/lib/notify/telegram.ts` (no-op when unset).
- Event endpoint: `src/app/api/track/route.ts`.
- Client beacons: `src/components/analytics/site-tracker.tsx` +
  `src/lib/track/beacon.ts` (uses `navigator.sendBeacon`).

## Not included (needs storage)

A **daily aggregate digest** (total visits, top pages, referrers) needs a
persistent store (e.g. Upstash Redis via the Vercel Marketplace) to count across
serverless instances. The current notifier is event-based and stateless. Add a
store + a Vercel Schedule if you want the daily roll-up.
