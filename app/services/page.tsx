import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CtaBand, PageHero } from "@/components/ui";
import { ProjectCard } from "@/components/PortfolioGrid";
import { portfolio, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Media coverage and production, media training, and technology installation: photography, video, graphic design, CCTV, networking and workstation setup.",
};

const relatedCategories: Record<string, string[]> = {
  "media-production": ["Photography", "Videography", "Graphic Design", "Media Coverage"],
  "media-training": [],
  technology: ["CCTV", "Networking & Workstations"],
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything you need to look professional and run reliably"
        text="Three service areas: media production, media training and technology installation, delivered by one dependable team."
      />

      {services.map((s, idx) => {
        const related = portfolio.filter((p) => relatedCategories[s.id]?.includes(p.category)).slice(0, 3);
        return (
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
                    {s.id === "media-training" && <Link href="/training" className="btn-outline">See programmes</Link>}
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

              {related.length > 0 && (
                <div className="mt-12">
                  <h3 className="font-display text-lg font-semibold">Related work</h3>
                  <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {related.map((p) => <ProjectCard key={p.id} item={p} />)}
                  </div>
                </div>
              )}
            </div>
          </section>
        );
      })}

      <CtaBand title="Not sure which service fits?" text="Describe what you're trying to achieve and we'll recommend the right solution." />
    </>
  );
}
