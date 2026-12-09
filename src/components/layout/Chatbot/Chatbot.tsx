"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Icon } from "@/components/ui";

interface ChatMessage {
  id: number;
  role: "assistant" | "user";
  text: string;
}

const initialMessages: ChatMessage[] = [
  {
    id: 1,
    role: "assistant",
    text: "Hello! How can we help with your aviation consultancy requirements?",
  },
];

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = input.trim();
    if (!message) return;

    const id = Date.now();
    setMessages((current) => [
      ...current,
      { id, role: "user", text: message },
      {
        id: id + 1,
        role: "assistant",
        // prev: "Thanks for your message. This preview assistant is frontend-only; please use Contact Us for a response from our team."
        // "frontend-only" is internal language; visitors do not know what it means.
        text: "Thanks for your message. This assistant cannot reach our consultants directly — please send it through the Contact Us page and a member of the team will reply.",
      },
    ]);
    setInput("");
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6 min-[100em]:right-[3vw] min-[100em]:bottom-[3vh]">
      {open ? (
        <section
          aria-label="Polaris assistant"
          className="mb-3 flex h-[min(32rem,calc(100dvh-7rem))] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-(--border) bg-(--card) shadow-float"
        >
          <header className="flex items-center justify-between bg-(--heading) px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-full bg-(--accent)">
                <Icon name="chat" size={18} />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-white">Polaris Assistant</h2>
                {/* prev: className="text-[11px] text-white/70">Frontend preview
                    — build label shown to visitors; size also below the 12px floor. */}
                <p className="text-xs text-white/70">Ask a question</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chatbot"
              className="flex size-9 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
            >
              <Icon name="close" size={18} />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-(--page-alt) p-4" aria-live="polite">
            {messages.map((message) => (
              <div
                key={message.id}
                className={
                  message.role === "user"
                    ? "ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-(--accent) px-3.5 py-2.5 text-sm leading-relaxed text-white"
                    : "max-w-[85%] rounded-2xl rounded-bl-sm border border-(--border) bg-(--card) px-3.5 py-2.5 text-sm leading-relaxed text-(--text)"
                }
              >
                {message.text}
              </div>
            ))}
          </div>

          <form onSubmit={sendMessage} className="flex gap-2 border-t border-(--border) bg-(--card) p-3">
            <label htmlFor="chatbot-message" className="sr-only">
              Type your message
            </label>
            <input
              id="chatbot-message"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type your message…"
              autoComplete="off"
              className="min-w-0 flex-1 rounded-lg border border-(--border) bg-(--page) px-3.5 text-sm text-(--heading) outline-none placeholder:text-(--text-muted) focus:border-(--accent)"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-(--accent) text-white transition-colors hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
            >
              <Icon name="send" size={17} />
            </button>
          </form>
        </section>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Close chatbot" : "Open chatbot"}
        aria-expanded={open}
        className="ml-auto flex size-14 items-center justify-center rounded-full bg-(--accent) text-white shadow-float transition-[transform,background-color] hover:scale-105 hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) motion-reduce:transition-none motion-reduce:hover:scale-100"
      >
        <Icon name={open ? "close" : "chat"} size={23} />
      </button>
    </div>
  );
}
