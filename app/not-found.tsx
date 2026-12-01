import Link from "next/link";

export default function NotFound() {
  return (
    <section className="frame pt-[calc(var(--head)+120px)] pb-32">
      <p className="cell idx">
        <span className="text-accent">→</span> agent.run(&quot;this page&quot;) <span className="text-accent">✗ 404</span>
      </p>
      <h1 className="cell display mt-8 text-[clamp(48px,7vw,120px)] tracking-[-0.05em]">
        Nothing <em>Here</em>
      </h1>
      <p className="cell mt-6 max-w-[44ch] text-muted">This page doesn’t exist, or it moved. The home page has everything.</p>
      <div className="cell mt-10">
        <Link href="/" className="btn btn-solid">
          Back Home <span className="ring" />
        </Link>
      </div>
    </section>
  );
}
