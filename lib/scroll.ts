import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  lenis = l;
}

export function getLenis() {
  return lenis;
}

/** Header height from CSS (72px desktop, 60px phones). */
export const headerHeight = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--head")) || 72;

/** Scroll to an element id (e.g. "work") so it starts just below the fixed header. */
export function scrollToId(id: string, immediate = false) {
  const el = id === "top" ? null : document.getElementById(id);
  const top = el ? el.getBoundingClientRect().top + scrollY - headerHeight() : 0;
  if (lenis) {
    lenis.scrollTo(top, { duration: 1.6, immediate });
  } else {
    window.scrollTo({ top, behavior: immediate ? "instant" : "smooth" });
  }
}
