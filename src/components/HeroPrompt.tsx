"use client";

import { ArrowUp, ChevronDown, RotateCcw, Sparkles, Square, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePortfolioConversation } from "./ChatProvider";
import { Avatar, ChatMessages, starters } from "./PortfolioChat";

/** Three short starters for the chips under the bar. */
const chips = starters.slice(1, 4);

/**
 * The hero's slim prompt bar. Answers open in a panel that floats over the
 * content below, so nothing on the page moves when the chat is used.
 */
export function HeroPrompt() {
  const { messages, busy, announcement, send, stop, reset } =
    usePortfolioConversation();
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(true);
  const logRef = useRef<HTMLDivElement>(null);
  const hasMessages = messages.length > 0;
  const showPanel = hasMessages && open;

  useEffect(() => {
    const log = logRef.current;
    if (log && showPanel)
      log.scrollTo({ top: log.scrollHeight, behavior: busy ? "instant" : "smooth" });
  }, [messages, busy, showPanel]);

  // Escape hides the answers, unless the chat window is open and owns the key.
  useEffect(() => {
    if (!showPanel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector("dialog[open]")) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [showPanel]);

  function ask(question: string) {
    const q = question.trim();
    if (!q || busy) return;
    send(q);
    setOpen(true);
    setInput("");
    // Bring the answer panel on screen if it opens below the fold.
    requestAnimationFrame(() =>
      document.getElementById("hero-chat-panel")?.scrollIntoView({
        block: "nearest",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      }),
    );
  }

  return (
    <section
      id="ask"
      aria-labelledby="hero-chat-title"
      className="relative mt-6 max-w-xl no-print"
    >
      <h2 id="hero-chat-title" className="sr-only">
        Ask Mikias’s AI
      </h2>
      <form
        className="flex items-center gap-2 rounded-full border border-line bg-surface py-1.5 pl-4 pr-1.5 shadow-sm transition focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/15"
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
      >
        <Sparkles className="size-4 shrink-0 text-muted" aria-hidden />
        <label htmlFor="portfolio-question" className="sr-only">
          Ask Mikias’s AI assistant
        </label>
        <input
          id="portfolio-question"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => setOpen(true)}
          maxLength={2000}
          placeholder="Ask about my work or skills"
          autoComplete="off"
          enterKeyHint="send"
          className="min-h-11 min-w-0 flex-1 sm:min-h-10 border-0 bg-transparent text-base outline-none placeholder:text-muted focus:outline-none focus-visible:outline-none sm:text-sm"
        />
        <button
          className="btn-grad inline-grid size-11 shrink-0 sm:size-10 place-items-center rounded-full text-on-accent transition active:scale-95 disabled:cursor-not-allowed"
          type={busy ? "button" : "submit"}
          disabled={!busy && !input.trim()}
          onClick={busy ? () => stop() : undefined}
          aria-label={busy ? "Stop answer" : "Send question"}
        >
          {busy ? <Square className="size-3.5 fill-current" /> : <ArrowUp className="size-5" />}
        </button>
      </form>

      {/* Chips and controls share one grid cell, so swapping them never changes the height. */}
      <div className="mt-3 grid">
        <div
          className={`col-start-1 row-start-1 flex flex-wrap items-center gap-2 ${hasMessages ? "" : "invisible"}`}
        >
          {hasMessages ? (
          <>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={showPanel}
              aria-controls="hero-chat-panel"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-3.5 text-sm font-medium text-text transition hover:border-text"
            >
              <ChevronDown
                className={`size-4 transition-transform duration-200 ${showPanel ? "rotate-180" : ""}`}
                aria-hidden
              />
              {showPanel ? "Hide answers" : "Show answers"}
            </button>
            {!busy ? (
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted transition hover:text-text"
              >
                <RotateCcw className="size-3.5" aria-hidden /> New chat
              </button>
            ) : null}
          </>
          ) : null}
        </div>
        <div className={`col-start-1 row-start-1 ${hasMessages ? "invisible" : ""}`}>
          <ul
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
            aria-label="Suggested questions"
          >
            {chips.map((q) => (
              <li key={q} className="shrink-0">
                <button
                  type="button"
                  onClick={() => ask(q)}
                  tabIndex={hasMessages ? -1 : undefined}
                  className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full border border-line px-3.5 text-sm text-muted transition hover:border-text hover:text-text sm:min-h-9"
                >
                  {q}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {showPanel ? (
        <div
          id="hero-chat-panel"
          className="msg-in absolute inset-x-0 border border-line bg-surface top-full z-30 mt-2 flex max-h-[min(26rem,62vh)] flex-col overflow-hidden rounded-2xl shadow-card"
        >
          <div className="flex items-center gap-2.5 border-b border-line px-4 py-2.5">
            <Avatar size={28} />
            <p className="flex-1 text-sm font-semibold">Mikias’s AI</p>
            <button
              type="button"
              className="inline-grid size-10 place-items-center rounded-full transition hover:bg-surface-2"
              aria-label="Close answers"
              onClick={() => setOpen(false)}
            >
              <X className="size-4" />
            </button>
          </div>
          <div
            ref={logRef}
            className="chat-scroll flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain p-4"
            role="log"
            aria-live="off"
            aria-label="Conversation"
            tabIndex={0}
          >
            <ChatMessages />
          </div>
        </div>
      ) : null}

      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </section>
  );
}
