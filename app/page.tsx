import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Hero } from "@/components/hero";
import { WorkIndex } from "@/components/work-index";
import { CountUp } from "@/components/count-up";
import { Beam } from "@/components/beam";
import { Ask } from "@/components/ask";
import { CopyEmail } from "@/components/copy-email";
import { Split } from "@/components/split";
import { JoinList, joinList } from "@/components/slash-list";
import { cases } from "@/content/cases";
import { experience, metrics, principles, profile, projects, skills } from "@/content/profile";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function Home() {
  return (
    <>
      <Hero />

      {/* ---------- numbers ---------- */}
      <section aria-label="Impact" className="relative border-y border-line bg-bg/40 backdrop-blur-[2px]">
        <dl className="frame cols">
          {metrics.map((m, i) => (
            <div key={m.value} className={`cell py-10 sm:py-14 ${i >= 2 ? "max-md:border-t max-md:border-line" : ""}`} data-reveal="up" style={d(i * 90)}>
              <dt className="sr-only">{m.label}</dt>
              <dd className="display text-[clamp(44px,5.4vw,92px)] tracking-[-0.05em]">
                <CountUp value={m.value} />
              </dd>
              <dd className="mt-4 max-w-[28ch] text-[15px] leading-snug text-muted">{m.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- 01 work ---------- */}
      <Section
        id="work"
        n="01"
        label="Selected Work"
        title="Six Systems and How They *Actually* Run"
        lead="Each case study replays how a request moves through the system, step by step. The code stays with the companies, but the thinking is all here."
      >
        <div className="frame">
          <WorkIndex cases={cases} />
        </div>
      </Section>

      {/* ---------- 02 approach ---------- */}
      <Section
        id="approach"
        n="02"
        label="How I Build"
        title="Deterministic Where Possible, *AI* Where It Earns Its Place"
        lead="Four rules I keep coming back to. Each one comes from a real project, with a result to show for it."
      >
        <div className="frame cols gap-y-14">
          {principles.map((p, i) => (
            <article key={p.title} className="cell col-span-2 flex flex-col md:col-span-1" data-reveal="up" style={d(i * 110)}>
              <p className="display text-[56px] leading-none tracking-[-0.05em] text-accent">{String(i + 1).padStart(2, "0")}</p>
              <span aria-hidden className="mt-6 block h-px bg-line-2" data-reveal="rule" style={d(200 + i * 110)} />
              <h3 className="mt-6 text-[clamp(21px,1.7vw,25px)] leading-[1.2] font-medium tracking-[-0.02em]">{p.title}</h3>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted">{p.text}</p>
              <p className="mt-auto pt-6 text-[14px] text-fg">
                <span className="mr-1.5 text-accent">↳</span>
                {p.proof}
              </p>
              <Link href={`/work/${p.caseSlug}`} className="ulink-on mt-3 self-start text-[14px] text-muted hover:text-fg">
                See It in the Case Study
              </Link>
            </article>
          ))}
        </div>
      </Section>

      {/* ---------- 03 experience ---------- */}
      <Section id="experience" n="03" label="Experience" title="From a Computer Science Engineering Degree in Bangalore to *AI in Production* in Paris">
        <div className="frame relative">
          <Beam className="left-0 md:left-1/4" />
          <ol>
            {experience.map((x, i) => (
              <li key={x.org} className="relative">
                <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-line" data-reveal="rule" style={d(i * 80)} />
                <div className="cols gap-y-4 py-10 sm:py-12">
                  <p className="cell col-span-2 display text-[clamp(36px,3.6vw,60px)] leading-none tracking-[-0.05em] text-subtle md:col-span-1" data-reveal="up">
                    {x.year}
                  </p>
                  <div className="cell col-span-2 md:col-span-1" data-reveal="up" style={d(80)}>
                    <h3 className="text-[19px] leading-snug font-medium">{x.role}</h3>
                    <p className="mt-1 text-[15px] text-muted">{x.org}</p>
                    <p className="idx mt-2">{x.period}</p>
                  </div>
                  <div className="cell col-span-2" data-reveal="up" style={d(160)}>
                    <p className="text-[16.5px] leading-relaxed text-muted">{x.text}</p>
                    <p className="idx mt-4 leading-relaxed">{joinList(x.tags)}</p>
                    {x.caseSlug && (
                      <Link href={`/work/${x.caseSlug}`} className="ulink-on mt-5 inline-block text-[15px] text-fg">
                        Read the Case Study →
                      </Link>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* ---------- 04 projects & skills ---------- */}
      <Section id="projects" n="04" label="Projects & Skills" title="A Competition Win, a Capstone and the *Toolkit*">
        <div className="frame cols gap-y-16">
          {projects.map((p, i) => (
            <article key={p.title} className="cell col-span-2" data-reveal="up" style={d(i * 120)}>
              <div className="relative aspect-[16/9] overflow-hidden border border-line bg-bg-2/70" data-reveal="mask" style={d(i * 120)}>
                {i === 0 ? <SphereArt /> : <GridArt />}
              </div>
              <p className="label mt-6 text-accent">{p.tag}</p>
              <h3 className="display mt-3 text-[clamp(30px,3vw,48px)] tracking-[-0.04em]">{p.title}</h3>
              <p className="mt-1 text-[clamp(18px,1.5vw,22px)] text-muted">{p.sub}</p>
              <p className="mt-4 max-w-[58ch] text-[16.5px] leading-relaxed text-muted">{p.text}</p>
              <p className="idx mt-4">{joinList(p.stack)}</p>
            </article>
          ))}
        </div>

        <div className="frame mt-24 sm:mt-32">
          {skills.map((s, i) => (
            <div key={s.h} className="relative">
              <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-line" data-reveal="rule" style={d(i * 60)} />
              <div className="cols gap-y-2 py-6" data-reveal="up" style={d(i * 60)}>
                <p className="cell col-span-2 label pt-1.5 md:col-span-1">{s.h}</p>
                <p className="cell col-span-2 text-[clamp(19px,1.6vw,25px)] leading-snug font-normal tracking-[-0.015em] md:col-span-3">
                  <JoinList items={s.l} />
                </p>
              </div>
            </div>
          ))}
          <span aria-hidden className="block h-px bg-line" />
        </div>
      </Section>

      {/* ---------- 05 ask ---------- */}
      <Section id="ask" n="05" label="Ask" title="Ask Me Anything About My *Work*">
        <div className="frame cols gap-y-8">
          <div className="cell col-span-2 md:col-span-1" data-reveal="up">
            <p className="text-[16px] leading-relaxed text-muted">
              Recruiters tend to ask the same questions, so I wrote the answers down. Everything here comes from my CV and case studies.
            </p>
            <p className="idx mt-4">No LLM yet. Answers are matched locally.</p>
          </div>
          <div className="cell col-span-2 md:col-span-3" data-reveal="up" style={d(120)}>
            <Ask />
          </div>
        </div>
      </Section>

      {/* ---------- 06 contact ---------- */}
      <section id="contact" data-story className="relative pt-[clamp(110px,13vw,200px)] pb-24">
        <div className="frame">
          <SectionLabel n="06" label="Contact" />
          <h2
            className="cell display mt-8 text-[clamp(50px,8.4vw,150px)] leading-[0.95] tracking-[-0.05em]"
            data-reveal="split"
            style={{ "--step": "26ms" } as CSSProperties}
          >
            <Split text={"Let’s Build\nSomething *Useful*"} by="char" />
          </h2>
        </div>
        <div className="frame cols mt-16 gap-y-10">
          <div className="cell col-span-2" data-reveal="up">
            <p className="label">Email</p>
            <a href={`mailto:${profile.email}`} className="ulink-on mt-3 inline-block text-[clamp(20px,2.1vw,32px)] font-medium tracking-[-0.02em] break-all">
              {profile.email}
            </a>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn btn-solid">
                Write to Me <span className="ring" />
              </a>
              <CopyEmail email={profile.email} className="btn btn-line" />
            </div>
            <p className="mt-5 text-[14px] text-subtle">At school: {profile.schoolEmail}</p>
          </div>
          <div className="cell" data-reveal="up" style={d(100)}>
            <p className="label">Elsewhere</p>
            <ul className="mt-3 space-y-2 text-[16px]">
              <li>
                <a href={profile.linkedin} className="ulink-on">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href={profile.cv} className="ulink-on">
                  CV (PDF) ↓
                </a>
              </li>
            </ul>
          </div>
          <div className="cell" data-reveal="up" style={d(200)}>
            <p className="label">Status</p>
            <p className="mt-3 flex items-center gap-2 text-[16px]">
              <span className="pulse-dot" /> Open to Roles in 2027
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">{profile.languages}</p>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionLabel({ n, label }: { n: string; label: string }) {
  return (
    <p className="cell label flex items-center gap-3" data-reveal="fade">
      <span className="idx text-accent">{n}</span>
      <span aria-hidden className="h-px w-6 bg-line-2" />
      {label}
    </p>
  );
}

function Section({ id, n, label, title, lead, children }: { id: string; n: string; label: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} data-story className="relative pt-[clamp(110px,13vw,200px)]">
      <div className="frame cols mb-14 gap-y-6 sm:mb-20">
        <div className="col-span-2 md:col-span-1 md:pt-4">
          <SectionLabel n={n} label={label} />
        </div>
        <div className="col-span-2 md:col-span-3">
          <h2 className="cell display text-[clamp(34px,4.4vw,76px)] leading-[1.02] tracking-[-0.045em]" data-reveal="split">
            <Split text={title} />
          </h2>
          {lead && (
            <p className="cell lead mt-6 max-w-[62ch]" data-reveal="up" style={d(250)}>
              {lead}
            </p>
          )}
        </div>
      </div>
      {children}
    </section>
  );
}

/** Wireframe sphere for Sphaera, drawn in the theme's line colour and slowly turning. */
function SphereArt() {
  return (
    <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full text-fg" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.55" style={{ transformOrigin: "200px 112px" }} className="animate-[spin_60s_linear_infinite]">
        {Array.from({ length: 9 }, (_, i) => (
          <ellipse key={`m${i}`} cx="200" cy="112" rx={8 + i * 9.5} ry="86" />
        ))}
        {Array.from({ length: 7 }, (_, i) => {
          const y = 112 + (i - 3) * 24;
          const rx = Math.sqrt(Math.max(0, 86 * 86 - (y - 112) ** 2));
          return <ellipse key={`p${i}`} cx="200" cy={y} rx={rx} ry={rx * 0.12} />;
        })}
      </g>
      <circle cx="200" cy="112" r="86" fill="none" stroke="var(--accent)" strokeWidth="1" />
      <circle cx="262" cy="64" r="3" fill="var(--accent)" />
    </svg>
  );
}

/** Feature-map grid for the CNN capstone: a few cells "activate". */
function GridArt() {
  const cells = [];
  for (let r = 0; r < 7; r++)
    for (let c = 0; c < 14; c++) {
      const on = (r * 7 + c * 3) % 11 === 0 || (r === 3 && c > 4 && c < 9);
      cells.push(
        <rect key={`${r}-${c}`} x={34 + c * 24} y={30 + r * 24} width="16" height="16" fill={on ? "var(--accent)" : "currentColor"} opacity={on ? 0.9 : 0.12} />,
      );
    }
  return (
    <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full text-fg" aria-hidden>
      {cells}
    </svg>
  );
}
