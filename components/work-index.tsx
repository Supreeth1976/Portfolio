"use client";

import Link from "next/link";
import { useEffect, useRef, useState, ViewTransition, type CSSProperties } from "react";
import type { CaseStudy } from "@/content/cases";

/**
 * Editorial index of case studies. Hovering a row dims the others and shows a floating
 * preview of that system's route, which trails the pointer with inertia.
 */
export function WorkIndex({ cases }: { cases: CaseStudy[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    let x = 0, y = 0, px = 0, py = 0, raf = 0, first = true;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (first) {
        px = x;
        py = y;
        first = false;
      }
    };
    const loop = () => {
      px += (x - px) * 0.12;
      py += (y - py) * 0.12;
      const tilt = Math.max(-8, Math.min(8, (x - px) * 0.08));
      if (preview.current) preview.current.style.transform = `translate3d(${px + 28}px, ${py - 120}px, 0) rotate(${tilt}deg)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
    };
  }, []);

  const active = hover !== null ? cases[hover] : null;

  return (
    <div className="relative" onPointerLeave={() => setHover(null)}>
      <ol>
        {cases.map((c, i) => {
          const dim = hover !== null && hover !== i;
          return (
            <li key={c.slug} className="relative" data-reveal="up" style={{ "--d": `${i * 70}ms` } as CSSProperties}>
              <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-line-2" data-reveal="rule" style={{ "--d": `${i * 70}ms` } as CSSProperties} />
              <Link
                href={`/work/${c.slug}`}
                data-cursor="View"
                onPointerEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className={`cols group items-baseline gap-y-3 py-7 transition-opacity duration-500 sm:py-9 ${dim ? "opacity-30" : "opacity-100"}`}
              >
                <div className="cell col-span-2 md:col-span-1">
                  <p className="idx">{String(i + 1).padStart(2, "0")}</p>
                  <p className="label mt-2 text-fg">{c.company}</p>
                  {c.client && !c.client.includes(",") && <p className="mt-1 text-[13px] text-muted">For {c.client.replace(/^A /, "a ")}</p>}
                  <p className="mt-1 text-[13px] text-subtle">{c.period}</p>
                </div>
                <div className="cell col-span-2">
                  <ViewTransition name={`case-title-${c.slug}`}>
                    <h3 className="display text-[clamp(23px,2.2vw,36px)] leading-[1.12] tracking-[-0.03em] transition-[transform,color] duration-700 ease-[var(--ease)] group-hover:translate-x-3 group-hover:text-accent">
                      {c.title}
                    </h3>
                  </ViewTransition>
                  <p className="mt-3 max-w-[58ch] text-[15.5px] leading-relaxed text-muted">{c.summary}</p>
                </div>
                <div className="cell col-span-2 flex items-end justify-between gap-4 md:col-span-1 md:flex-col md:items-end md:text-right">
                  <div>
                    <p className="display text-[clamp(24px,2.2vw,36px)] tracking-[-0.04em]">{c.results[0].value}</p>
                    <p className="mt-1 text-[13px] text-muted">{c.results[0].label}</p>
                  </div>
                  <span
                    aria-hidden
                    className="grid size-10 place-items-center rounded-full border border-line-2 transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-fg group-hover:bg-fg group-hover:text-bg"
                  >
                    →
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
      <span aria-hidden className="block h-px bg-line-2" />

      {/* floating preview */}
      <div
        ref={preview}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-40 hidden w-[300px] md:block"
      >
        <div
          className={`origin-bottom-left border border-line-2 bg-card/90 p-5 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)] backdrop-blur-xl transition-[opacity,transform,clip-path] duration-500 ease-[var(--ease)] ${
            active ? "scale-100 opacity-100 [clip-path:inset(0_0_0_0)]" : "scale-95 opacity-0 [clip-path:inset(0_0_100%_0)]"
          }`}
        >
          {active && (
            <div key={active.slug}>
              <p className="label text-fg">System Route</p>
              <ol className="mt-4 space-y-2">
                {active.route.map((r, j) => (
                  <li
                    key={j}
                    className="flex items-baseline gap-3 text-[13px] animate-[lineIn_.6s_var(--ease)_both]"
                    style={{ animationDelay: `${j * 55}ms` }}
                  >
                    <span className="idx w-5 shrink-0">{String(j + 1).padStart(2, "0")}</span>
                    <span className="text-fg">{r.name}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-5 flex items-end justify-between border-t border-line pt-4">
                <span className="display text-2xl tracking-[-0.04em]">{active.results[0].value}</span>
                <span className="label">Click to Replay</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
