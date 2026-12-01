"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cases } from "@/content/cases";

const STEP_MS = 620;
const HOLD_MS = 2600;
const MAX_LINES = 9;

/** Console that keeps replaying each case study's route. Clicking it opens that case study. */
export function AgentConsole() {
  const [ci, setCi] = useState(0);
  const [shown, setShown] = useState(0); // route steps shown; route.length + 1 = result line shown
  const c = cases[ci];
  const total = c.route.length + 1;

  useEffect(() => {
    const wait = shown < total ? STEP_MS : HOLD_MS;
    const id = setTimeout(() => {
      if (shown < total) setShown(shown + 1);
      else {
        setCi((i) => (i + 1) % cases.length);
        setShown(0);
      }
    }, wait);
    return () => clearTimeout(id);
  }, [shown, total]);

  const lines: React.ReactNode[] = [
    <div key="cmd" className="text-fg">
      <span className="text-accent">→</span> agent.run(&quot;{c.slug}&quot;)
    </div>,
    ...c.route.slice(0, Math.min(shown, c.route.length)).map((r, j) => (
      <div key={j} className="truncate animate-[lineIn_.5s_var(--ease)_both]">
        <span className="text-subtle">{String(j + 1).padStart(2, "0")}</span> <span className="text-fg">{r.name}</span>{" "}
        <span className="text-subtle">· {r.tool}</span>
      </div>
    )),
  ];
  if (shown >= total)
    lines.push(
      <div key="ok" className="animate-[lineIn_.5s_var(--ease)_both] text-ok">
        ✓ {c.results[0].value} {c.results[0].label}
      </div>,
    );

  const pct = Math.round((Math.min(shown, c.route.length) / c.route.length) * 100);

  return (
    <Link
      href={`/work/${c.slug}`}
      data-cursor="Open"
      aria-label={`Live console replaying the ${c.label} case study. Open the case study.`}
      className="group block border border-line-2 bg-card/75 backdrop-blur-xl transition-[border-color] duration-500 hover:border-fg/40"
    >
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span className="label shrink-0 whitespace-nowrap !tracking-[0.14em] text-fg">{c.company}</span>
        <span className="idx truncate">/ {c.slug}</span>
        <span className="ml-auto flex shrink-0 items-center gap-2 idx !text-ok">
          <span className="pulse-dot" /> live
        </span>
      </div>
      <div className="term h-[232px] overflow-hidden px-4 py-3 text-muted max-sm:h-[188px]" aria-hidden>
        {lines.slice(-MAX_LINES)}
        {shown < total && <div className="cursor-blink" />}
      </div>
      <div className="relative flex items-center justify-between border-t border-line px-4 py-3 text-[13px]">
        <span className="absolute top-[-1px] left-0 h-px bg-accent transition-[width] duration-500" style={{ width: `${pct}%` }} />
        <span className="min-w-0 truncate text-muted">
          Replaying <span className="text-fg">{c.label}</span>
        </span>
        <span className="label ml-3 shrink-0 whitespace-nowrap !tracking-[0.14em] text-fg transition-transform duration-500 group-hover:translate-x-1">
          Open Case →
        </span>
      </div>
    </Link>
  );
}
