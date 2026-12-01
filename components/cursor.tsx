"use client";

import { useEffect, useRef } from "react";

/**
 * Two-ring cursor: the dot follows the pointer exactly, the ring trails with inertia.
 * It grows over links and buttons, and shows a word over elements with data-cursor="View".
 * Only on fine pointers; touch devices keep their native behaviour.
 */
export function Cursor() {
  const inner = useRef<HTMLDivElement>(null);
  const outer = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const html = document.documentElement;
    let x = innerWidth / 2,
      y = innerHeight / 2,
      ox = x,
      oy = y,
      raf = 0,
      shown = false;

    // What's under the pointer decides the cursor state. Re-checked on scroll too,
    // since content moves under a still mouse.
    const sense = (t: Element | null) => {
      const labelled = t?.closest<HTMLElement>("[data-cursor]");
      const interactive = t?.closest("a, button, [role=button], input, label");
      html.classList.toggle("cur-label", !!labelled);
      html.classList.toggle("cur-hover", !labelled && !!interactive);
      if (labelled && label.current) label.current.textContent = labelled.dataset.cursor ?? "";
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        shown = true;
        ox = x;
        oy = y;
        html.classList.add("has-cursor");
      }
      if (inner.current) inner.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      sense(e.target as Element | null);
    };
    let scrollRaf = 0;
    const onScroll = () => {
      if (!shown || scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        sense(document.elementFromPoint(x, y));
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    const leave = () => {
      shown = false;
      html.classList.remove("has-cursor", "cur-hover", "cur-label");
    };
    const loop = () => {
      ox += (x - ox) * 0.16;
      oy += (y - oy) * 0.16;
      if (outer.current) outer.current.style.transform = `translate3d(${ox}px, ${oy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(scrollRaf);
      removeEventListener("scroll", onScroll);
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      html.classList.remove("has-cursor", "cur-hover", "cur-label");
    };
  }, []);

  return (
    <>
      <div ref={outer} aria-hidden className="cur-out">
        <span ref={label} />
      </div>
      <div ref={inner} aria-hidden className="cur-in" />
    </>
  );
}
