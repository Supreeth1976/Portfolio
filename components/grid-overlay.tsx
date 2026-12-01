"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Five fixed hairlines that the whole layout aligns to. Dots drift along them with scroll,
 * and the last line carries a "stories" progress indicator, one dash per [data-story] section.
 */
export function GridOverlay() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [count, setCount] = useState(0);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const sections = [...document.querySelectorAll<HTMLElement>("[data-story]")];
    const syncCount = requestAnimationFrame(() => setCount(sections.length));
    const dots = [...root.querySelectorAll<HTMLElement>(".gd")];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let smooth = scrollY;
    let raf = 0;

    const tick = () => {
      smooth += (scrollY - smooth) * 0.08;
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const p = smooth / max;
      dots.forEach((dot, i) => {
        const start = ((i * 17) % 80) + 10;
        let speed = 90 + ((i * 55) % 180);
        if (i % 2 === 0) speed = -speed;
        const y = (((start + p * speed) % 100) + 100) % 100;
        dot.style.top = `${y}%`;
      });
      const fills = root.querySelectorAll<HTMLElement>(".story b");
      sections.forEach((s, i) => {
        const r = s.getBoundingClientRect();
        const prog = Math.min(1, Math.max(0, (innerHeight * 0.5 - r.top) / Math.max(1, r.height)));
        if (fills[i]) fills[i].style.transform = `scaleY(${prog})`;
      });
      if (!reduce) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const onScroll = () => reduce && tick();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(syncCount);
      removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return (
    <div ref={ref} aria-hidden className="grid-overlay">
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className="gl">
          <span className="gd" />
          <span className="gd" />
          {i === 4 && count > 0 && (
            <div className="story">
              {Array.from({ length: count }, (_, k) => (
                <i key={k}>
                  <b />
                </i>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
