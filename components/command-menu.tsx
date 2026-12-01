"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { cases } from "@/content/cases";
import { profile } from "@/content/profile";
import { scrollToId } from "@/lib/scroll";
import { toggleTheme } from "@/components/theme-toggle";

type Item = { group: string; label: string; hint: string; run: () => void };

export const openCommandMenu = () => dispatchEvent(new Event("open-cmdk"));

/** ⌘K / Ctrl K menu. Also serves as the navigation menu on phones. */
export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const router = useRouter();
  const pathname = usePathname();
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<Element | null>(null);
  const [copied, setCopied] = useState(false);

  const items: Item[] = useMemo(() => {
    const go = (id: string) => () => (pathname === "/" ? scrollToId(id) : router.push(id === "top" ? "/" : `/#${id}`));
    return [
      { group: "Sections", label: "Home", hint: "↑", run: go("top") },
      { group: "Sections", label: "Selected Work", hint: "01", run: go("work") },
      { group: "Sections", label: "How I Build", hint: "02", run: go("approach") },
      { group: "Sections", label: "Experience", hint: "03", run: go("experience") },
      { group: "Sections", label: "Projects & Skills", hint: "04", run: go("projects") },
      { group: "Sections", label: "Ask Me Anything", hint: "05", run: go("ask") },
      { group: "Sections", label: "Contact", hint: "06", run: go("contact") },
      ...cases.map((c, i) => ({
        group: "Case studies",
        label: c.title,
        hint: String(i + 1).padStart(2, "0"),
        run: () => router.push(`/work/${c.slug}`),
      })),
      {
        group: "Actions",
        label: "Copy Email Address",
        hint: "copy",
        run: () => {
          navigator.clipboard.writeText(profile.email).then(() => setCopied(true), () => {});
        },
      },
      { group: "Actions", label: "Open LinkedIn", hint: "link", run: () => window.open(profile.linkedin, "_blank", "noopener") },
      { group: "Actions", label: "Download CV", hint: "pdf", run: () => (location.href = profile.cv) },
      { group: "Actions", label: "Switch Light and Dark Theme", hint: "theme", run: () => toggleTheme() },
    ];
  }, [pathname, router]);

  const shown = q ? items.filter((i) => (i.label + " " + i.group).toLowerCase().includes(q.toLowerCase())) : items;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    addEventListener("keydown", onKey);
    addEventListener("open-cmdk", onOpen);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("open-cmdk", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      opener.current = document.activeElement;
      const t = requestAnimationFrame(() => {
        setQ("");
        setSel(0);
        setCopied(false);
        input.current?.focus();
      });
      document.documentElement.style.overflow = "hidden";
      return () => {
        cancelAnimationFrame(t);
        document.documentElement.style.overflow = "";
      };
    } else {
      (opener.current as HTMLElement | null)?.focus?.();
    }
  }, [open]);

  function pick(i: number) {
    const it = shown[i];
    if (!it) return;
    if (it.hint === "copy") return it.run();
    setOpen(false);
    // Run after the menu has closed: while open it locks page scrolling, which would swallow a jump.
    setTimeout(it.run, 80);
  }

  if (!open) return null;

  let lastGroup = "";
  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-bg/60 px-4 pt-[12vh] backdrop-blur-md animate-[fadeIn_.3s_var(--ease)_both]"
      onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Jump to"
        className="w-full max-w-[600px] border border-line-2 bg-card shadow-[0_40px_120px_-30px_rgb(0_0_0/0.6)] animate-[popIn_.45s_var(--ease)_both]"
      >
        <input
          ref={input}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setSel(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setSel((s) => Math.min(s + 1, shown.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setSel((s) => Math.max(s - 1, 0));
            } else if (e.key === "Enter") {
              e.preventDefault();
              pick(sel);
            } else if (e.key === "Escape") setOpen(false);
          }}
          placeholder="Jump to a section, case study or action…"
          aria-label="Search"
          className="w-full border-b border-line bg-transparent px-6 py-5 text-[19px] outline-none placeholder:text-subtle"
        />
        <ul data-lenis-prevent role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
          {shown.length === 0 && <li className="px-4 py-6 text-muted">No matches.</li>}
          {shown.map((it, i) => {
            const head = it.group !== lastGroup;
            lastGroup = it.group;
            return (
              <li key={it.group + it.label} role="presentation">
                {head && <p className="label px-4 pt-4 pb-2">{it.group}</p>}
                <button
                  type="button"
                  role="option"
                  aria-selected={i === sel}
                  onMouseEnter={() => setSel(i)}
                  onClick={() => pick(i)}
                  className={`flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left text-[15px] transition-colors ${
                    i === sel ? "bg-bg-2 text-fg" : "text-muted"
                  }`}
                >
                  <span className="truncate">{it.hint === "copy" && copied ? "Copied ✓" : it.label}</span>
                  <span className="idx shrink-0">{it.hint}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="flex justify-between border-t border-line px-6 py-3 idx">
          <span>↑↓ to move · ↵ to open</span>
          <span>esc to close</span>
        </div>
      </div>
    </div>
  );
}
