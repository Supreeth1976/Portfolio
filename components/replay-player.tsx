"use client";

import { useEffect, useRef, useState } from "react";
import type { RouteStep } from "@/content/cases";

const STEP_MS = 1400;

/** Step-through replay of a system: route on the left, trace log on the right. */
export function ReplayPlayer({ route, name }: { route: RouteStep[]; name: string }) {
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const n = route.length;
  const done = step >= n - 1;

  useEffect(() => {
    if (!playing || done) return;
    const id = setTimeout(
      () => {
        setStep(step + 1);
        if (step + 1 >= n - 1) setPlaying(false);
      },
      step < 0 ? 200 : STEP_MS,
    );
    return () => clearTimeout(id);
  }, [playing, step, done, n]);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [step]);

  function run() {
    if (playing) return setPlaying(false);
    // Always step through one at a time: the pacing is the point of the replay.
    if (done) setStep(-1);
    setPlaying(true);
  }
  function next() {
    setPlaying(false);
    setStep((s) => (s >= n - 1 ? 0 : s + 1));
  }
  function jump(j: number) {
    setPlaying(false);
    setStep(j);
  }

  const status = playing ? "running" : done ? "complete" : step < 0 ? "idle" : "paused";
  const pct = step < 0 ? 0 : ((step + 1) / n) * 100;

  return (
    <div className="border border-line-2 bg-card/70">
      {/* progress hairline */}
      <div className="h-px bg-line">
        <div className="h-px bg-accent transition-[width] duration-700 ease-[var(--ease)]" style={{ width: `${pct}%` }} />
      </div>
      <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <ol className="p-3 sm:p-4" aria-label="Steps">
          {route.map((r, j) => {
            const state = j < step ? "done" : j === step ? "cur" : "todo";
            return (
              <li key={j}>
                <button
                  type="button"
                  onClick={() => jump(j)}
                  aria-current={state === "cur" ? "step" : undefined}
                  className={`group flex w-full items-baseline gap-4 px-3 py-3 text-left transition-colors duration-500 ${state === "cur" ? "bg-bg-2" : "hover:bg-bg-2/60"}`}
                >
                  <span className={`idx w-6 shrink-0 transition-colors duration-500 ${state !== "todo" ? "!text-accent" : ""}`}>
                    {String(j + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block text-[16px] leading-snug transition-colors duration-500 ${state === "todo" ? "text-muted" : "text-fg"} ${state === "cur" ? "font-normal" : ""}`}
                    >
                      {r.name}
                    </span>
                    <span className="block text-[13px] text-subtle">{r.tool}</span>
                  </span>
                  <span
                    aria-hidden
                    className={`ml-auto size-1.5 shrink-0 self-center rounded-full transition-all duration-500 ${
                      state === "cur" ? "scale-100 bg-accent" : state === "done" ? "scale-75 bg-accent/50" : "scale-0 bg-line-2"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ol>

        <div className="flex min-h-[400px] flex-col border-t border-line md:border-t-0 md:border-l">
          <div className="flex items-center gap-3 border-b border-line px-5 py-3">
            <span className={`size-1.5 rounded-full transition-colors ${playing ? "bg-ok" : "bg-line-2"}`} />
            <span className="idx truncate">
              trace · {status}
              {step >= 0 && ` · ${step + 1}/${n}`}
            </span>
            <span className="ml-auto flex shrink-0 gap-2">
              <button type="button" onClick={run} className="btn btn-solid !h-9 !px-4">
                {playing ? "Pause" : done ? "Replay" : "Run"} <span className="ring" />
              </button>
              <button type="button" onClick={next} className="btn btn-line !h-9 !px-4">
                Step
              </button>
            </span>
          </div>
          <div ref={logRef} data-lenis-prevent className="term max-h-[480px] flex-1 overflow-y-auto p-5" aria-live="polite">
            {step < 0 ? (
              <p className="text-subtle">
                Press Run to replay the {n} steps of the {name} system, or pick any step on the left.
              </p>
            ) : (
              route.slice(0, step + 1).map((r, j) => (
                <div key={j} className="mb-4 animate-[lineIn_.6s_var(--ease)_both]">
                  <span className="text-accent">{String(j + 1).padStart(2, "0")}</span>{" "}
                  <span className="text-fg">
                    {r.name} · {r.tool}
                  </span>
                  <p className="mt-1 font-sans text-[15px] leading-relaxed text-muted">{r.detail}</p>
                </div>
              ))
            )}
            {done ? <div className="text-ok">✓ Run complete</div> : <div className="cursor-blink" />}
          </div>
        </div>
      </div>
    </div>
  );
}
