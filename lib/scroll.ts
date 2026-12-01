import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  lenis = l;
}

export function getLenis() {
  return lenis;
}

/** Smoothly scroll to an element id (e.g. "work"), accounting for the fixed header. */
export function scrollToId(id: string) {
  const el = id === "top" ? null : document.getElementById(id);
  const head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--head")) || 72;
  if (lenis) {
    lenis.scrollTo(el ?? 0, { offset: el ? -head : 0, duration: 1.6 });
  } else if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}
