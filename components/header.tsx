"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { openCommandMenu } from "@/components/command-menu";
import { profile } from "@/content/profile";
import { scrollToId } from "@/lib/scroll";

const nav = [
  { id: "work", label: "Work" },
  { id: "approach", label: "Approach" },
  { id: "experience", label: "Experience" },
  { id: "ask", label: "Ask" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [mac, setMac] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 24);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    const t = requestAnimationFrame(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform)));
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(t);
    };
  }, []);

  // Underline the section currently in view (home page only).
  useEffect(() => {
    if (pathname !== "/") return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["top", ...nav.map((n) => n.id), "projects", "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  const go = (id: string) => (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      scrollToId(id);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[var(--head)] border-b transition-[background-color,border-color,backdrop-filter] duration-700 ${
        scrolled ? "border-line bg-bg/70 backdrop-blur-xl" : "border-line bg-transparent"
      }`}
    >
      <div className="frame flex h-full items-center justify-between">
        <Link href="/" onClick={go("top")} className="cell text-[12px] font-medium tracking-[0.32em] uppercase">
          <span className="hidden sm:inline">{profile.name}</span>
          <span className="sm:hidden">S. Shivakumar</span>
        </Link>

        <nav aria-label="Sections" className="hidden items-center gap-5 md:flex">
          {nav.map((n, i) => (
            <Fragment key={n.id}>
              {i > 0 && <span aria-hidden className="size-[3px] rounded-full bg-line-2" />}
              <Link
                href={`/#${n.id}`}
                onClick={go(n.id)}
                className={`ulink text-[10.5px] font-medium tracking-[0.2em] uppercase transition-colors ${active === n.id ? "is-on text-fg" : "text-muted hover:text-fg"}`}
              >
                {n.label}
              </Link>
            </Fragment>
          ))}
        </nav>

        <div className="cell flex items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={openCommandMenu}
            className="flex h-9 items-center gap-2 rounded-full px-3 text-[10.5px] font-medium tracking-[0.2em] text-muted uppercase transition-colors hover:text-fg"
          >
            <span className="md:hidden">Menu</span>
            <span className="hidden md:inline">Search</span>
            <kbd className="hidden rounded border border-line-2 px-1.5 py-0.5 font-mono text-[10px] tracking-normal md:inline">{mac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <ThemeToggle />
          <Link href="/#contact" onClick={go("contact")} className="btn btn-solid !hidden !h-9 sm:!inline-flex">
            Contact <span className="ring" />
          </Link>
        </div>
      </div>
    </header>
  );
}
