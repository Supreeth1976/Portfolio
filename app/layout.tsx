import type { Metadata, Viewport } from "next";
import { Geist_Mono, Rubik } from "next/font/google";
import { ViewTransition } from "react";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { GridOverlay } from "@/components/grid-overlay";
import { Cursor } from "@/components/cursor";
import { SmoothScroll } from "@/components/smooth-scroll";
import { RevealObserver } from "@/components/reveal-observer";
import { CommandMenu } from "@/components/command-menu";
import { Backdrop } from "@/components/backdrop";
import { profile } from "@/content/profile";

const sans = Rubik({ variable: "--font-rubik", subsets: ["latin"], weight: ["300", "400", "500", "600"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// Vercel sets VERCEL_PROJECT_PRODUCTION_URL; locally fall back to localhost.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} · AI Engineer`,
    template: `%s · ${profile.name}`,
  },
  description:
    "Supreeth Shivakumar, AI engineer heading into Tech & AI consulting. LLM pipelines, RAG systems and AI agents in production at Orange and AI Partners.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2eee6" },
    { media: "(prefers-color-scheme: dark)", color: "#070605" },
  ],
};

// Runs before paint: picks the theme (saved choice, else system) and marks JS as available,
// so reveal animations only hide content when they can also show it.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t}catch(e){d.dataset.theme='dark'}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-fg focus:px-3 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <Backdrop />
        <Header />
        <ViewTransition>
          <main id="main">{children}</main>
        </ViewTransition>
        <Footer />
        <GridOverlay />
        <CommandMenu />
        <Cursor />
        <SmoothScroll />
        <RevealObserver />
      </body>
    </html>
  );
}
