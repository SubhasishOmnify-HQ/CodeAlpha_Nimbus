"use client";

import { useEffect, useRef, useState } from "react";
import { Send, Trash2, Copy, Check, Bot, User } from "lucide-react";
import { api, RelatedQuestion } from "@/lib/api";
import { SyncRing } from "@/components/sync-ring";
import { NimbusMark } from "@/components/nimbus-mark";

interface Message {
  id: string;
  role: "user" | "bot";
  text: string;
  confidence?: number;
  isConfident?: boolean;
  matchedQuestion?: string | null;
  relatedQuestions?: RelatedQuestion[];
  timestamp: Date;
}

const STARTER_PROMPTS = [
  "How do I reset my password?",
  "What's the maximum file size I can upload?",
  "How do I share a file with someone?",
  "Is my data encrypted?",
];

function timeLabel(d: Date) {
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Hi, I'm the Nimbus FAQ assistant. Ask me anything about your account, billing, storage, sharing, or security — I'll match it against the knowledge base and tell you how confident I am.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function send(question: string) {
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = { id: crypto.randomUUID(), role: "user", text: trimmed, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await api.chat(trimmed);
      const botMsg: Message = {
        id: crypto.randomUUID(),
        role: "bot",
        text: res.answer,
        confidence: res.confidence,
        isConfident: res.is_confident,
        matchedQuestion: res.matched_question,
        relatedQuestions: res.related_questions,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "bot",
          text: "I couldn't reach the Nimbus backend. Make sure the FastAPI server is running on port 8000.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function copyText(id: string, text: string) {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  }

  function clearChat() {
    setMessages([
      {
        id: "welcome-" + Date.now(),
        role: "bot",
        text: "Chat cleared. What would you like to know?",
        timestamp: new Date(),
      },
    ]);
  }

  return (
    <div className="flex h-[calc(100vh-0px)] md:h-screen flex-col">
      <div className="flex items-center justify-between border-b border-(--color-border) bg-(--color-surface) px-6 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-(--color-signal-soft)">
            <NimbusMark size={18} />
          </div>
          <div>
            <div className="font-display font-semibold text-[14px] text-(--color-ink) leading-tight">
              Ask Nimbus
            </div>
            <div className="text-[11.5px] text-(--color-ink-muted)">FAQ matching engine</div>
          </div>
        </div>
        <button
          onClick={clearChat}
          className="flex items-center gap-1.5 rounded-lg border border-(--color-border) px-3 py-1.5 text-[12.5px] font-medium text-(--color-ink-muted) hover:bg-(--color-border-soft) hover:text-(--color-ink) transition"
        >
          <Trash2 size={13} />
          Clear chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6">
        <div className="mx-auto max-w-2xl flex flex-col gap-5">
          {messages.map((m) => (
            <ChatBubble key={m.id} message={m} onCopy={copyText} copied={copiedId === m.id} onAsk={send} />
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-(--color-ink-faint) animate-fade-up">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-(--color-signal-soft)">
                <Bot size={13} className="text-(--color-signal)" />
              </div>
              <div className="flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-(--color-ink-faint) animate-pulse-dot" />
                <span
                  className="h-1.5 w-1.5 rounded-full bg-(--color-ink-faint) animate-pulse-dot"
                  style={{ animationDelay: "0.15s" }}
                />
                <span
                  className="h-1.5 w-1.5 rounded-full bg-(--color-ink-faint) animate-pulse-dot"
                  style={{ animationDelay: "0.3s" }}
                />
              </div>
            </div>
          )}

          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 mt-1">
              {STARTER_PROMPTS.map((p) => (
                <button
                  key={p}
                  onClick={() => send(p)}
                  className="rounded-full border border-(--color-border) bg-(--color-surface) px-3.5 py-1.5 text-[12.5px] text-(--color-ink-muted) hover:border-(--color-signal) hover:text-(--color-signal) transition"
                >
                  {p}
                </button>
              ))}
            </div>
          )}
          <div ref={scrollRef} />
        </div>
      </div>

      <div className="border-t border-(--color-border) bg-(--color-surface) px-4 md:px-6 py-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="mx-auto flex max-w-2xl items-center gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question…"
            className="flex-1 rounded-full border border-(--color-border) bg-(--color-bg) px-4 py-2.5 text-[14px] text-(--color-ink) placeholder:text-(--color-ink-faint) outline-none focus:border-(--color-signal) transition"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-(--color-signal) text-white disabled:opacity-40 hover:brightness-110 transition"
            aria-label="Send"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}

function ChatBubble({
  message,
  onCopy,
  copied,
  onAsk,
}: {
  message: Message;
  onCopy: (id: string, text: string) => void;
  copied: boolean;
  onAsk: (q: string) => void;
}) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end animate-fade-up">
        <div className="flex items-end gap-2 max-w-[85%]">
          <div className="rounded-2xl rounded-br-sm bg-(--color-signal) px-4 py-2.5 text-[14px] text-white">
            {message.text}
          </div>
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-(--color-border-soft)">
            <User size={12} className="text-(--color-ink-muted)" />
          </div>
        </div>
        <span className="sr-only">{timeLabel(message.timestamp)}</span>
      </div>
    );
  }

  return (
    <div className="flex justify-start animate-fade-up">
      <div className="flex items-start gap-2.5 max-w-[90%]">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-(--color-signal-soft) mt-0.5">
          <Bot size={13} className="text-(--color-signal)" />
        </div>
        <div className="flex flex-col gap-2 min-w-0">
          <div
            className={`rounded-2xl rounded-tl-sm border px-4 py-3 text-[14px] leading-relaxed ${
              message.isConfident === false
                ? "border-(--color-warn) bg-(--color-warn-soft) text-(--color-ink)"
                : "border-(--color-border) bg-(--color-surface) text-(--color-ink)"
            }`}
          >
            {message.text}
          </div>

          {message.confidence !== undefined && (
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2 rounded-full border border-(--color-border) bg-(--color-surface) pl-1.5 pr-3 py-1">
                <SyncRing confidence={message.confidence} size={26} />
                <span className="text-[11.5px] font-mono text-(--color-ink-muted)">
                  {message.isConfident ? "Confident match" : "Low confidence"}
                </span>
              </div>
              <button
                onClick={() => onCopy(message.id, message.text)}
                className="flex items-center gap-1 text-[11.5px] text-(--color-ink-faint) hover:text-(--color-ink-muted) transition"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                {copied ? "Copied" : "Copy"}
              </button>
              <span className="text-[11px] font-mono text-(--color-ink-faint)">
                {timeLabel(message.timestamp)}
              </span>
            </div>
          )}

          {message.relatedQuestions && message.relatedQuestions.length > 0 && (
            <div className="flex flex-col gap-1.5 mt-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-(--color-ink-faint)">
                Related questions
              </span>
              <div className="flex flex-col gap-1">
                {message.relatedQuestions.map((rq) => (
                  <button
                    key={rq.id}
                    onClick={() => onAsk(rq.question)}
                    className="text-left rounded-lg border border-(--color-border) bg-(--color-surface) px-3 py-2 text-[13px] text-(--color-ink-muted) hover:border-(--color-signal) hover:text-(--color-signal) transition"
                  >
                    {rq.question}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
