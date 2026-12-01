"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { fallback, greeting, qa } from "@/content/qa";
import { matchQuestion } from "@/lib/match";

type Msg = { id: number; who: "you" | "me"; text: string; link?: { href: string; label: string } };

const SUGGESTIONS = qa.filter((x) => x.q);

/** "Ask me" chat. Free and local: answers are matched from content/qa.ts and typed out word by word. */
export function Ask() {
  const [msgs, setMsgs] = useState<Msg[]>([{ id: 0, who: "me", text: greeting }]);
  const [typing, setTyping] = useState<{ id: number; words: number } | null>(null);
  const [value, setValue] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  function ask(question: string) {
    const q = question.trim();
    if (!q || typing) return;
    const m = matchQuestion(q);
    const answer = m === "greeting" ? { text: greeting } : m ? { text: m.a, link: m.link } : { text: fallback };
    const you: Msg = { id: nextId.current++, who: "you", text: q };
    const me: Msg = { id: nextId.current++, who: "me", ...answer };
    setMsgs((x) => [...x, you]);
    setValue("");

    const total = me.text.split(" ").length;
    // a short "thinking" pause, then the answer is typed out a couple of words at a time
    const start = window.setTimeout(() => {
      setMsgs((x) => [...x, me]);
      setTyping({ id: me.id, words: 0 });
      let w = 0;
      const step = () => {
        w = Math.min(total, w + 2);
        setTyping(w >= total ? null : { id: me.id, words: w });
        if (w < total) timers.current.push(window.setTimeout(step, 32));
      };
      timers.current.push(window.setTimeout(step, 32));
    }, 600);
    timers.current.push(start);
  }

  const thinking = msgs[msgs.length - 1]?.who === "you";

  return (
    <div className="border border-line-2 bg-card/60">
      <div ref={log} data-lenis-prevent className="h-[min(440px,60svh)] space-y-6 overflow-y-auto p-5 sm:p-7" aria-live="polite">
        {msgs.map((m) => {
          const words = m.text.split(" ");
          const shownText = typing?.id === m.id ? words.slice(0, typing.words).join(" ") : m.text;
          const done = typing?.id !== m.id;
          return (
            <div key={m.id} className="grid grid-cols-[84px_minmax(0,1fr)] gap-4 animate-[lineIn_.6s_var(--ease)_both]">
              <p className={`label pt-1.5 ${m.who === "me" ? "text-accent" : ""}`}>{m.who === "me" ? "Supreeth" : "You"}</p>
              <div>
                <p className={m.who === "you" ? "display text-[clamp(20px,1.8vw,26px)] leading-snug" : "text-[16px] leading-relaxed text-fg/90 sm:text-[17px]"}>
                  {shownText}
                  {!done && <span className="cursor-blink" />}
                </p>
                {done && m.link && (
                  <Link href={m.link.href} className="ulink-on mt-3 inline-block text-[14px] text-muted hover:text-fg">
                    {m.link.label} →
                  </Link>
                )}
              </div>
            </div>
          );
        })}
        {thinking && (
          <div className="grid grid-cols-[84px_minmax(0,1fr)] gap-4">
            <p className="label pt-1 text-accent">Supreeth</p>
            <p className="flex gap-1.5 pt-2" aria-label="Thinking">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-1.5 rounded-full bg-muted animate-[dotPulse_1.2s_ease-in-out_infinite]" style={{ animationDelay: `${i * 150}ms` }} />
              ))}
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 border-t border-line px-5 py-4 sm:px-7">
        {SUGGESTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => ask(s.q!)}
            disabled={!!typing}
            className="rounded-full border border-line-2 px-3.5 py-1.5 text-[13px] text-muted transition-colors duration-300 hover:border-fg hover:text-fg disabled:opacity-40"
          >
            {s.q}
          </button>
        ))}
      </div>

      <form
        className="flex items-center gap-3 border-t border-line px-5 py-3 sm:px-7"
        onSubmit={(e) => {
          e.preventDefault();
          ask(value);
        }}
      >
        <label htmlFor="ask-input" className="sr-only">
          Your question
        </label>
        <input
          id="ask-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type a question…"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent py-3 text-[clamp(18px,1.6vw,22px)] outline-none placeholder:text-subtle"
        />
        <button type="submit" aria-label="Ask" disabled={!value.trim() || !!typing} className="btn btn-solid !px-5 disabled:opacity-30">
          Ask <span className="ring" />
        </button>
      </form>
    </div>
  );
}
