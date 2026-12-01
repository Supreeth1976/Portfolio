"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { getLenis, setLenis } from "@/lib/scroll";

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

  // New page: recompute the scroll height and start at the top (or at the hash target).
  useEffect(() => {
    const lenis = getLenis();
    if (!lenis) return;
    lenis.resize();
    const id = location.hash.slice(1);
    if (id) {
      const el = document.getElementById(id);
      if (el) requestAnimationFrame(() => lenis.scrollTo(el, { immediate: true, offset: -72 }));
    } else {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  return null;
}
