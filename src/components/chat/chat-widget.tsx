"use client";

import Link from "next/link";
import {useEffect, useId, useRef, useState} from "react";
import type {Locale} from "@/i18n/locale";
import {getChatCopy} from "@/lib/chat/copy";

interface ChatLink {
  label: string;
  href: string;
}

interface ChatMessage {
  role: "user" | "model";
  text: string;
  links?: ChatLink[];
}

export function ChatWidget({locale}: {locale: Locale}) {
  const copy = getChatCopy(locale);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const panelId = useId();
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({top: scrollRef.current.scrollHeight});
  }, [messages, busy]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    const nextHistory: ChatMessage[] = [
      ...messages,
      {role: "user", text: trimmed}
    ];
    setMessages(nextHistory);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {"content-type": "application/json"},
        body: JSON.stringify({
          locale,
          messages: nextHistory.map((m) => ({role: m.role, text: m.text}))
        })
      });
      if (!res.ok) throw new Error("bad status");
      const data = (await res.json()) as {reply: string; links?: ChatLink[]};
      setMessages((prev) => [
        ...prev,
        {role: "model", text: data.reply, links: data.links}
      ]);
    } catch {
      setMessages((prev) => [...prev, {role: "model", text: copy.error}]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="cw" data-open={open}>
      {open ? (
        <section
          className="cw__panel"
          id={panelId}
          role="dialog"
          aria-label={copy.title}
        >
          <header className="cw__head">
            <div>
              <p className="cw__title">{copy.title}</p>
              <p className="cw__subtitle">{copy.subtitle}</p>
            </div>
            <button
              type="button"
              className="cw__close"
              onClick={() => setOpen(false)}
              aria-label={copy.close}
            >
              ✕
            </button>
          </header>

          <div className="cw__scroll" ref={scrollRef}>
            <div className="cw__msg cw__msg--bot">
              <p>{copy.greeting}</p>
            </div>

            {messages.length === 0 ? (
              <ul className="cw__suggestions">
                {copy.suggestions.map((s) => (
                  <li key={s}>
                    <button type="button" onClick={() => send(s)}>
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}

            {messages.map((m, i) => (
              <div
                key={i}
                className={`cw__msg ${
                  m.role === "user" ? "cw__msg--user" : "cw__msg--bot"
                }`}
              >
                <p>{m.text}</p>
                {m.links && m.links.length > 0 ? (
                  <ul className="cw__links">
                    {m.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} onClick={() => setOpen(false)}>
                          {l.label} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}

            {busy ? (
              <div className="cw__msg cw__msg--bot cw__msg--typing">
                <span className="cw__dots" aria-label={copy.thinking}>
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            ) : null}
          </div>

          <form
            className="cw__form"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              ref={inputRef}
              className="cw__input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={copy.placeholder}
              aria-label={copy.placeholder}
              maxLength={2000}
            />
            <button
              type="submit"
              className="cw__send"
              disabled={busy || !input.trim()}
            >
              {copy.send}
            </button>
          </form>
          <p className="cw__disclaimer">{copy.disclaimer}</p>
        </section>
      ) : null}

      <button
        type="button"
        className="cw__launcher"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="cw__launcher-dot" aria-hidden="true" />
        {copy.launcher}
      </button>
    </div>
  );
}
