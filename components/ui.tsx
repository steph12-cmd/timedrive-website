import Link from "next/link";
import { Icon } from "./Icon";
import { site } from "@/lib/site";

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="grid-bg relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/20 blur-3xl" />
      <div className="container-x relative py-16 sm:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-white/70">{text}</p>
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, text, center = false, light = false }: {
  eyebrow?: string; title: string; text?: string; center?: boolean; light?: boolean;
}) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={`mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl ${light ? "text-white" : ""}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg ${light ? "text-white/70" : "text-ink/65"}`}>{text}</p>}
    </div>
  );
}

/** "Watch on YouTube" button. Shows nothing until site.youtubeUrl is set in lib/site.ts */
export function YouTubeButton({ label = "Watch our videos on YouTube" }: { label?: string }) {
  if (!site.youtubeUrl) return null;
  return (
    <a href={site.youtubeUrl} target="_blank" rel="noopener noreferrer" className="btn bg-[#FF0000] text-white hover:bg-[#cc0000]">
      <Icon name="youtube" className="h-4 w-4" /> {label}
    </a>
  );
}

export function CtaBand({ title, text, primary = { label: "Get a Quote", href: "/contact" } }: {
  title: string; text: string; primary?: { label: string; href: string };
}) {
  return (
    <section className="bg-brand">
      <div className="container-x flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl font-bold text-ink">{title}</h2>
          <p className="mt-2 text-ink/75">{text}</p>
        </div>
        <Link href={primary.href} className="btn-dark shrink-0">
          {primary.label} <Icon name="arrow" className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}