"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AgentConsole } from "@/components/agent-console";
import { Split } from "@/components/split";
import { profile } from "@/content/profile";
import { scrollToId } from "@/lib/scroll";

type State = "before" | "active" | "after";
const SWITCH = 0.42; // scroll progress through the hero where scene 1 hands over to scene 2

/**
 * Two-scene sticky hero. Scroll progress through the (tall) section drives the shader palette
 * and which scene is on stage; each scene's text builds in letter by letter.
 */
export function Hero() {
  const section = useRef<HTMLElement>(null);
  const [scene, setScene] = useState<0 | 1 | -1>(-1); // -1 until mounted, so the intro animates in

  useEffect(() => {
    let raf = 0;
    const first = requestAnimationFrame(() => setScene(0));
    const tick = () => {
      const el = section.current;
      if (el) {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
        el.style.setProperty("--p", p.toFixed(4));
        setScene((s) => (s === -1 ? s : p < SWITCH ? 0 : 1));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(first);
    };
  }, []);

  const s0: State = scene === -1 ? "before" : scene === 0 ? "active" : "after";
  const s1: State = scene === 1 ? "active" : "before";

  return (
    <section ref={section} id="top" data-story className="relative h-[230svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* the wave field is the site-wide Backdrop; these gradients keep the text legible over it */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/30 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-bg/70 to-transparent" />

        {/* ---------- scene 1: name ---------- */}
        <div className="slide absolute inset-0 flex flex-col justify-between gap-8 pt-[calc(var(--head)+28px)] pb-10 sm:pb-14" data-state={s0}>
          <div className="frame cols gap-y-5">
            {[
              ["01", "Role", "AI Engineer"],
              ["02", "Next", "Tech & AI Consulting"],
              ["03", "Based In", "France"],
              ["04", "Status", "Open to Roles in 2027"],
            ].map(([n, k, v], i) => (
              <div key={n} className="cell fade-in" style={{ "--d": `${500 + i * 90}ms` } as CSSProperties}>
                <p className="label text-muted">
                  <span className="idx mr-2.5 text-accent">{n}</span>
                  {k}
                </p>
                <p className="mt-1.5 flex items-center gap-2 text-[15px] font-normal">
                  {i === 3 && <span className="pulse-dot" />}
                  {v}
                </p>
              </div>
            ))}
          </div>

          <div>
            <h1
              className="frame cell display text-[clamp(54px,11.2vw,196px)] leading-[0.92] tracking-[-0.05em] text-fg"
              style={{ "--step": "42ms", "--d": "150ms" } as CSSProperties}
            >
              <Split text={`${profile.first}\n${profile.last}`} by="char" />
            </h1>
            <div className="frame cols mt-8 gap-y-5 sm:mt-10">
              <p className="cell fade-in text-[15px] leading-relaxed text-muted sm:text-base" style={{ "--d": "900ms" } as CSSProperties}>
                I build <span className="text-fg">LLM pipelines, RAG systems and AI agents</span> that run in production.
              </p>
              <p className="cell fade-in text-[15px] leading-relaxed text-muted sm:text-base" style={{ "--d": "1000ms" } as CSSProperties}>
                Most recently at <span className="text-fg">Orange</span> and <span className="text-fg">AI Partners</span>. From 2027, I’m
                moving into <span className="text-fg">Tech & AI consulting</span>.
              </p>
              <div className="cell fade-in col-span-2 hidden items-end justify-end md:flex" style={{ "--d": "1200ms" } as CSSProperties}>
                <button type="button" onClick={() => scrollToId("work")} className="group flex items-center gap-3 label text-fg">
                  Scroll to explore
                  <span className="relative block h-10 w-px overflow-hidden bg-line-2">
                    <span className="absolute inset-x-0 top-0 h-1/2 animate-[drip_2.2s_var(--ease)_infinite] bg-fg" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- scene 2: point of view + live console ---------- */}
        <div className="slide hero-fit absolute inset-0 flex flex-col pt-[calc(var(--head)+24px)] pb-10 sm:pb-14" data-state={s1}>
          <div className="frame cols items-end gap-y-8">
            <div className="cell col-span-2">
              <p className="label fade-in text-muted">How I Think</p>
              <h2
                className="display mt-5 max-w-[14ch] text-[clamp(36px,4.3vw,74px)] leading-[1.02] tracking-[-0.045em] text-fg"
                style={{ "--step": "38ms" } as CSSProperties}
              >
                <Split text="The Interesting Part Comes *Before* the Code" by="word" />
              </h2>
              <p className="hero-para fade-in mt-6 max-w-[46ch] text-[15px] leading-relaxed text-muted sm:text-base" style={{ "--d": "450ms" } as CSSProperties}>
                Deciding where AI genuinely helps, and where plain, reliable software is the better answer. Then building it so it holds up in
                production.
              </p>
              <div className="hero-ctas fade-in mt-7 flex flex-wrap gap-3" style={{ "--d": "600ms" } as CSSProperties}>
                <button type="button" onClick={() => scrollToId("work")} className="btn btn-solid">
                  See the work <span className="ring" />
                </button>
                <a href={profile.cv} className="btn btn-line">
                  Download CV
                </a>
              </div>
            </div>
            <div className="hero-console cell col-span-2 lg:col-span-2 lg:pl-[calc(var(--pad)*2)]">
              <div className="wipe">
                <AgentConsole />
              </div>
              <p className="hero-note fade-in mt-3 text-[13px] text-subtle" style={{ "--d": "700ms" } as CSSProperties}>
                A live replay of my case studies.{" "}
                <Link href="/#work" onClick={(e) => (e.preventDefault(), scrollToId("work"))} className="ulink-on text-muted">
                  Browse all six
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
