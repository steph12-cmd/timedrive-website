import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CtaBand, PageHero, YouTubeButton } from "@/components/ui";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Core technology, media production and digital technology, and educational training: IT infrastructure, CCTV, networking, videography, photography, LED screens, sound, live streaming and ICT training.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Technology, media and training under one roof"
        text="Three service areas: core technology, media production and digital technology, and educational training, delivered by one dependable team."
      />

      {services.map((s, idx) => (
        <section key={s.id} id={s.id} className={`section scroll-mt-16 ${idx % 2 ? "bg-white" : ""}`}>
          <div className="container-x">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-brand"><Icon name={s.icon} className="h-7 w-7" /></span>
                <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">{s.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-ink/70">{s.description}</p>
                <h3 className="mt-8 font-display text-sm font-semibold uppercase tracking-wider text-ink/50">Benefits</h3>
                <ul className="mt-3 space-y-2">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex gap-2 text-ink/80"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand" />{b}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={`/contact?service=${encodeURIComponent(s.enquiry)}`} className="btn-primary">Enquire about this service</Link>
                  {s.id === "training" && <Link href="/training" className="btn-outline">See programmes</Link>}
                  {s.id === "media-production" && <YouTubeButton label="Watch on YouTube" />}
                </div>
              </div>

              <div className="rounded-2xl border border-ink/10 bg-paper p-7">
                <h3 className="font-display text-lg font-semibold">What we offer</h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {s.items.map((i) => (
                    <li key={i} className="flex gap-2.5 rounded-xl bg-white p-3.5 text-sm shadow-sm">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      <CtaBand title="Not sure which service fits?" text="Describe what you're trying to achieve and we'll recommend the right solution." />
    </>
  );
}