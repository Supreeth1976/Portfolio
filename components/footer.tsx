import { profile } from "@/content/profile";
import { ParisClock } from "@/components/paris-clock";

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="frame cols gap-y-6 py-10 text-[13px] text-subtle">
        <p className="cell">© 2026 {profile.name}</p>
        <p className="cell">
          Paris <ParisClock />
        </p>
        <p className="cell col-span-2 md:col-span-1">Internship work appears as case studies; the code belongs to the companies.</p>
        <p className="cell col-span-2 md:col-span-1 md:text-right">
          <a href={profile.linkedin} className="ulink-on text-muted hover:text-fg">
            LinkedIn
          </a>
          <span className="mx-2">·</span>
          <a href={profile.cv} className="ulink-on text-muted hover:text-fg">
            CV
          </a>
          <span className="mx-2">·</span>
          <a href={`mailto:${profile.email}`} className="ulink-on text-muted hover:text-fg">
            Email
          </a>
        </p>
      </div>
    </footer>
  );
}
