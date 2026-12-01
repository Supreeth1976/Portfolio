"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { WaveField } from "@/components/wave-field";

/**
 * One living background for the whole site: the liquid-metal wave field, fixed behind everything.
 * It moves from bronze to sapphire over the length of the page. At the top of the home page it is
 * shown at full strength (the hero); further down a veil dims it so the content stays easy to read.
 */
export function Backdrop() {
  const progress = useRef(0);
  const veil = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const home = pathname === "/";
    const update = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      progress.current = Math.min(1, scrollY / max);
      // home: clear during the hero, then dim. other pages: dimmed from the start, a little more below the fold
      const hero = document.getElementById("top");
      const heroEnd = home && hero ? hero.offsetHeight - innerHeight * 0.6 : 0;
      const k = home ? Math.min(1, Math.max(0, (scrollY - heroEnd) / (innerHeight * 0.8))) : Math.min(1, 0.55 + scrollY / (innerHeight * 2));
      if (veil.current) veil.current.style.opacity = String(0.86 * k);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <WaveField progress={progress} className="absolute inset-0" />
      <div ref={veil} className="absolute inset-0 bg-bg transition-opacity duration-300" />
      <div className="grain absolute inset-0" />
    </div>
  );
}
