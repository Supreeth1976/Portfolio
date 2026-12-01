"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { getLenis, scrollToId, setLenis } from "@/lib/scroll";

/** Inertial scrolling for wheel/trackpad. Touch keeps native scrolling. Off for reduced motion. */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true });
    setLenis(lenis);
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // New page: recompute the scroll height and start at the top, or just below the header at the hash target.
  useEffect(() => {
    getLenis()?.resize();
    const id = location.hash.slice(1);
    if (id && document.getElementById(id)) requestAnimationFrame(() => scrollToId(id, true));
    else getLenis()?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
