import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition, type CSSProperties } from "react";
import { ReplayPlayer } from "@/components/replay-player";
import { CountUp } from "@/components/count-up";
import { Split } from "@/components/split";
import { JoinList } from "@/components/slash-list";
import { cases, getCase } from "@/content/cases";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) return {};
  return { title: c.title, description: c.summary };
}

function Label({ n, children }: { n?: string; children: React.ReactNode }) {
  return (
    <p className="label flex items-center gap-3" data-reveal="fade">
      {n && <span className="idx text-accent">{n}</span>}
      {n && <span aria-hidden className="h-px w-6 bg-line-2" />}
      {children}
    </p>
  );
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();
  const i = cases.indexOf(c);
  const next = cases[(i + 1) % cases.length];

  const facts = [
    { k: "Company", v: c.company },
    { k: "Role", v: c.role },
    { k: "Period", v: c.period },
    c.client ? { k: "Client", v: c.client } : { k: "Location", v: c.location },
  ];

  return (
    <article>
      {/* ---------- header ---------- */}
      <header id="top" data-story className="relative overflow-hidden pt-[calc(var(--head)+48px)] pb-16 sm:pb-24">
        <div className="frame cols gap-y-6">
          <div className="cell col-span-2 md:col-span-1">
            <Link href="/#work" className="ulink-on label !text-fg">
              ← All Work
            </Link>
          </div>
          <div className="cell col-span-2 md:col-span-3">
            <Label n={String(i + 1).padStart(2, "0")}>{c.label}</Label>
          </div>
        </div>

        <div className="frame mt-14 sm:mt-20">
          <ViewTransition name={`case-title-${c.slug}`}>
            <h1 className="cell display max-w-[20ch] text-[clamp(38px,5.4vw,92px)] leading-[1.04] tracking-[-0.045em]">{c.title}</h1>
          </ViewTransition>
        </div>

        <div className="frame cols mt-12 gap-y-8 sm:mt-16">
          <dl className="cell col-span-2 grid grid-cols-2 gap-x-6 gap-y-5" data-reveal="up" style={d(200)}>
            {facts.map((f) => (
              <div key={f.k}>
                <dt className="label">{f.k}</dt>
                <dd className="mt-1.5 text-[16px] font-medium">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="cell col-span-2 lead" data-reveal="up" style={d(300)}>
            {c.summary}
          </p>
        </div>
      </header>

      {/* ---------- results ---------- */}
      <section aria-label="Results" className="border-y border-line bg-bg/40 backdrop-blur-[2px]">
        <dl className="frame cols">
          {c.results.map((r, k) => (
            <div key={r.label} className={`cell col-span-2 py-10 md:col-span-1 sm:py-12 ${k > 0 ? "max-md:border-t max-md:border-line" : ""}`} data-reveal="up" style={d(k * 100)}>
              <dt className="sr-only">{r.label}</dt>
              <dd className="display text-[clamp(34px,3.8vw,62px)] tracking-[-0.05em]">
                <CountUp value={r.value} />
              </dd>
              <dd className="mt-3 text-[15px] text-muted">{r.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- story ---------- */}
      <section id="story" data-story className="pt-[clamp(90px,11vw,170px)]">
        {[
          { n: "A", k: "The Problem", v: c.problem },
          { n: "B", k: "What I Did", v: c.approach },
        ].map((b, k) => (
          <div key={b.n} className="frame relative">
            <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-line" data-reveal="rule" />
            <div className={`cols gap-y-5 pt-8 ${k === 0 ? "pb-20 sm:pb-28" : ""}`}>
              <div className="cell col-span-2 md:col-span-1">
                <Label n={b.n}>{b.k}</Label>
              </div>
              <p
                className="cell col-span-2 text-[clamp(20px,1.9vw,29px)] leading-[1.45] font-light tracking-[-0.01em] md:col-span-3"
                data-reveal="split"
                style={{ "--step": "12ms" } as CSSProperties}
              >
                <Split text={b.v} />
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* ---------- replay ---------- */}
      <section id="replay" data-story className="pt-[clamp(110px,13vw,200px)]">
        <div className="frame cols mb-12 items-end gap-y-6">
          <div className="cell col-span-2 md:col-span-1 md:pb-3">
            <Label n="C">How It Works</Label>
          </div>
          <h2 className="cell col-span-2 display text-[clamp(36px,4.4vw,76px)] tracking-[-0.045em]" data-reveal="split">
            <Split text="Replay the *System*" />
          </h2>
          <p className="cell col-span-2 text-[15.5px] text-muted md:col-span-1 md:pb-3" data-reveal="up" style={d(200)}>
            Press Run to follow a request through all {c.route.length} steps, or pick any step to jump to it.
          </p>
        </div>
        <div className="frame" data-reveal="up">
          <ReplayPlayer route={c.route} name={c.label} />
        </div>
        <div className="frame cols mt-14 gap-y-4">
          <div className="cell col-span-2 md:col-span-1">
            <p className="label">Stack</p>
          </div>
          <div className="cell col-span-2 md:col-span-3">
            <p className="text-[clamp(19px,1.6vw,24px)] leading-snug tracking-[-0.015em]">
              <JoinList items={c.stack} />
            </p>
            <p className="mt-5 text-[14px] text-subtle">{c.note}</p>
          </div>
        </div>
      </section>

      {/* ---------- next ---------- */}
      <section className="pt-[clamp(110px,13vw,200px)] pb-10">
        <Link href={`/work/${next.slug}`} data-cursor="Next" className="group block">
          <div className="frame relative">
            <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-line-2" />
            <div className="cols gap-y-6 py-10">
              <div className="cell col-span-2 md:col-span-1">
                <p className="label">Next Case Study</p>
                <p className="mt-1.5 text-[14px] text-muted">{next.company}</p>
              </div>
              <p className="cell col-span-2 display text-[clamp(28px,3.4vw,56px)] leading-[1.08] tracking-[-0.04em] transition-[transform,color] duration-700 ease-[var(--ease)] group-hover:translate-x-4 group-hover:text-accent md:col-span-3">
                {next.title} <span className="inline-block text-accent transition-transform duration-700 group-hover:translate-x-3">→</span>
              </p>
            </div>
          </div>
        </Link>
      </section>
    </article>
  );
}
