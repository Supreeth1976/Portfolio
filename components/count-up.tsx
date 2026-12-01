"use client";

import { useEffect, useRef, useState } from "react";

/** Counts a value like "250M", "−60%", "1,600+ lines" or "<5s" up from zero when it scrolls into view. */
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const parsed = parse(value);
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !parsed) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 1900;
        const step = (t: number) => {
          const k = Math.min(1, (t - t0) / dur);
          const eased = k === 1 ? 1 : 1 - Math.pow(2, -10 * k); // ease-out expo
          setN(parsed.num * eased);
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    setN(0); // start from zero once JS is running
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [parsed?.num]); // eslint-disable-line react-hooks/exhaustive-deps

  const text =
    parsed && n !== null
      ? parsed.prefix + format(n, parsed.decimals, parsed.comma) + parsed.suffix
      : value;

  return (
    <span ref={ref} className={`tabular-nums ${className}`} aria-label={value}>
      <span aria-hidden>{text}</span>
    </span>
  );
}

function parse(v: string) {
  const groups = v.match(/\d[\d,.]*/g);
  if (!groups || groups.length !== 1) return null;
  const m = v.match(/^(.*?)(\d[\d,.]*)(.*)$/);
  if (!m) return null;
  const raw = m[2];
  const comma = raw.includes(",");
  const clean = raw.replace(/,/g, "");
  const decimals = clean.includes(".") ? clean.split(".")[1].length : 0;
  return { prefix: m[1], num: parseFloat(clean), suffix: m[3], decimals, comma };
}

function format(n: number, decimals: number, comma: boolean) {
  const fixed = n.toFixed(decimals);
  if (!comma) return fixed;
  const [i, d] = fixed.split(".");
  return i.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (d ? "." + d : "");
}
