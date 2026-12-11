import "server-only";

/**
 * Minimal Telegram notifier. The bot token and chat id are SERVER-ONLY secrets
 * (never NEXT_PUBLIC_) and are read lazily so the site builds and runs fine when
 * they are absent — in that case every call is a safe no-op.
 *
 * Create the bot with @BotFather, add it to your group, and set:
 *   TELEGRAM_BOT_TOKEN=...        (from BotFather)
 *   TELEGRAM_CHAT_ID=-100xxxxxxx  (your group's chat id)
 */
export function telegramConfigured(): boolean {
  return Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);
}

export async function sendTelegram(text: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return false;

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {"content-type": "application/json"},
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "HTML",
          disable_web_page_preview: true
        })
      }
    );
    return res.ok;
  } catch {
    // Notifications are best-effort; never let them break a request.
    return false;
  }
}

/** Fire-and-forget: notify without awaiting, swallowing any error. */
export function notifyTelegram(text: string): void {
  void sendTelegram(text).catch(() => {});
}
