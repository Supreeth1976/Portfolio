"use client";

import { useEffect, useRef } from "react";

/** A 1px line that fills as its parent section scrolls past the middle of the screen. */
export function Beam({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    let raf = 0;
    let cur = 0;
    const tick = () => {
      const r = host.getBoundingClientRect();
      const target = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
      cur += (target - cur) * 0.1;
      el.style.transform = `scaleY(${cur})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <span
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute top-0 bottom-0 w-px origin-top bg-gradient-to-b from-accent via-accent to-accent-2 ${className}`}
      style={{ transform: "scaleY(0)" }}
    />
  );
}
