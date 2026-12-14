"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { ArrowUp, LoaderCircle, RotateCcw, X } from "lucide-react";
import avatar from "@/assets/bot-avatar.webp";
import { cn } from "@/lib/utils";

type ChatMessage = { role: "user" | "assistant"; content: string };
type StreamEvent =
  | { type: "turn" }
  | { type: "text"; text: string }
  | { type: "tool"; name: string }
  | { type: "retry" }
  | { type: "done" }
  | { type: "error"; message: string };

const STORAGE_KEY = "tt-assistant-v1";
const GREETING =
  "Hi! I'm TamaTech's AI assistant. Tell me a little about your business and what you'd like to achieve, and I'll point you to the right service.";
const SUGGESTIONS = [
  "Which service fits my business?",
  "How could AI agents help a small business?",
  "I'd like a quote for a website",
  "Book an AI discovery consultation",
];
const toolLabels: Record<string, string> = {
  save_lead: "Passing your details to the team…",
  request_consultation: "Requesting your consultation…",
};

function MarkdownMessage({ content }: { content: string }) {
  return (
    <ReactMarkdown
      skipHtml
      disallowedElements={["img"]}
      components={{
        a: ({ href = "", children }) =>
          href.startsWith("/") ? (
            <Link href={href} className="font-medium text-azure underline underline-offset-2">
              {children}
            </Link>
          ) : (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="font-medium text-azure underline underline-offset-2"
            >
              {children}
            </a>
          ),
        p: ({ children }) => <p className="[&:not(:first-child)]:mt-2">{children}</p>,
        ul: ({ children }) => <ul className="mt-2 list-disc space-y-1 pl-5">{children}</ul>,
        ol: ({ children }) => <ol className="mt-2 list-decimal space-y-1 pl-5">{children}</ol>,
      }}
    >
      {content}
    </ReactMarkdown>
  );
}

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const loaded = useRef(false);

  // Restore this tab's conversation (kept only in the browser session).
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from sessionStorage
      if (saved) setMessages(JSON.parse(saved) as ChatMessage[]);
    } catch {
      /* ignore */
    }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      /* ignore */
    }
  }, [messages]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, status, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const send = useCallback(
    async (text: string) => {
      const content = text.trim().slice(0, 2000);
      if (!content || busy) return;
      setError(null);
      setInput("");
      const history: ChatMessage[] = [...messages, { role: "user", content }];
      setMessages([...history, { role: "assistant", content: "" }]);
      setBusy(true);

      let reply = "";
      let turnStart = 0;
      const render = () =>
        setMessages((prev) => {
          const next = prev.slice();
          next[next.length - 1] = { role: "assistant", content: reply };
          return next;
        });

      try {
        const res = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history.slice(-20) }),
        });
        if (!res.ok || !res.body) {
          const data = (await res.json().catch(() => null)) as { error?: string } | null;
          throw new Error(data?.error ?? "The assistant is unavailable right now.");
        }
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            if (!line.trim()) continue;
            const event = JSON.parse(line) as StreamEvent;
            if (event.type === "turn") {
              if (reply && !reply.endsWith("\n")) reply += "\n\n";
              turnStart = reply.length;
            } else if (event.type === "text") {
              setStatus(null);
              reply += event.text;
              render();
            } else if (event.type === "tool") {
              setStatus(toolLabels[event.name] ?? "Working on it…");
            } else if (event.type === "retry") {
              reply = reply.slice(0, turnStart);
              render();
            } else if (event.type === "error") {
              setError(event.message);
            }
          }
        }
        reply = reply.trim();
        if (reply) render();
        else setMessages(history); // drop the empty placeholder
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
        setMessages((prev) => (prev.at(-1)?.content ? prev : prev.slice(0, -1)));
      } finally {
        setBusy(false);
        setStatus(null);
      }
    },
    [busy, messages],
  );

  const reset = () => {
    setMessages([]);
    setError(null);
    sessionStorage.removeItem(STORAGE_KEY);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="tt-assistant"
        className={cn(
          "fixed right-4 bottom-4 z-40 flex items-center gap-2.5 rounded-full bg-midnight py-1.5 pr-4 pl-1.5 text-sm font-medium text-white shadow-[0_18px_40px_-16px_rgba(6,11,29,0.7)] ring-1 ring-white/15 transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6",
          open && "max-sm:hidden",
        )}
      >
        <span className="relative">
          <Image src={avatar} alt="" className="size-9 rounded-full bg-navy-800" sizes="36px" />
          <span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full bg-emerald-400 ring-2 ring-midnight" />
        </span>
        {open ? "Close assistant" : "Ask TamaTech AI"}
      </button>

      <section
        id="tt-assistant"
        aria-label="TamaTech AI assistant"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 z-50 flex h-[100dvh] flex-col overflow-hidden bg-white shadow-[0_30px_80px_-20px_rgba(6,11,29,0.55)] ring-1 ring-line sm:inset-x-auto sm:right-6 sm:bottom-24 sm:h-[min(640px,calc(100dvh-8rem))] sm:w-[400px] sm:rounded-2xl"
      >
        <header className="flex items-center gap-3 bg-midnight px-4 py-3 text-white">
          <Image src={avatar} alt="" className="size-10 rounded-full bg-navy-800" sizes="40px" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-sm font-semibold">TamaTech Assistant</p>
            <p className="text-xs text-white/55">AI assistant · a person approves any quote</p>
          </div>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex size-9 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
              aria-label="Start a new conversation"
              title="New conversation"
            >
              <RotateCcw className="size-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex size-9 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
            aria-label="Close assistant"
          >
            <X className="size-5" />
          </button>
        </header>

        <div
          ref={scrollRef}
          className="flex-1 space-y-4 overflow-y-auto px-4 py-5"
          aria-live="polite"
        >
          <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-surface px-4 py-3 text-sm leading-relaxed text-ink">
            {GREETING}
          </div>
          {messages.length === 0 && (
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-full border border-line px-3 py-1.5 text-left text-xs text-ink/80 transition-colors hover:border-azure hover:text-azure"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          {messages.map((m, i) =>
            m.role === "user" ? (
              <div
                key={i}
                className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-azure px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap text-white"
              >
                {m.content}
              </div>
            ) : m.content ? (
              <div
                key={i}
                className="max-w-[88%] rounded-2xl rounded-tl-sm bg-surface px-4 py-3 text-sm leading-relaxed text-ink"
              >
                <MarkdownMessage content={m.content} />
              </div>
            ) : null,
          )}
          {busy && (
            <p className="flex items-center gap-2 text-xs text-muted">
              <LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" />
              {status ?? "Thinking…"}
            </p>
          )}
          {error && (
            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
              {error} You can also{" "}
              <Link href="/contact" className="underline">
                contact us
              </Link>{" "}
              directly.
            </p>
          )}
        </div>

        <form
          className="border-t border-line p-3"
          onSubmit={(e) => {
            e.preventDefault();
            void send(input);
          }}
        >
          <div className="flex items-end gap-2 rounded-xl border border-line bg-white p-1.5 focus-within:border-azure">
            <label htmlFor="tt-assistant-input" className="sr-only">
              Message
            </label>
            <textarea
              id="tt-assistant-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send(input);
                }
              }}
              rows={1}
              maxLength={2000}
              placeholder="Ask about services, AI or your project…"
              className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted/70"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-azure text-white transition-colors hover:bg-azure-600 disabled:opacity-40"
              aria-label="Send message"
            >
              <ArrowUp className="size-4" />
            </button>
          </div>
          <p className="mt-2 px-1 text-[11px] leading-snug text-muted">
            Answers are AI-generated and may be inaccurate. Please don&apos;t share sensitive
            information. We only keep your details if you agree.{" "}
            <Link href="/privacy#assistant" className="underline">
              Privacy
            </Link>
          </p>
        </form>
      </section>
    </>
  );
}
