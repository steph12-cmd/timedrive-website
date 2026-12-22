import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { about } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn who TimeDrive is: our background, mission, vision, values and how we deliver quality media and technology services.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="Who TimeDrive is" text={about.who} />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our background" title="Media, skills and technology, together" />
            <p className="mt-5 text-lg leading-relaxed text-ink/70">{about.background}</p>
            <h3 className="mt-8 font-display text-lg font-semibold">Who we work with</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {about.audiences.map((a) => (
                <li key={a} className="flex gap-2 text-sm text-ink/75"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{a}</li>
              ))}
            </ul>
          </div>
          <div className="grid gap-5">
            <div className="rounded-2xl bg-ink p-8 text-white">
              <p className="eyebrow">Mission</p>
              <p className="mt-3 text-lg leading-relaxed text-white/85">{about.mission}</p>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-white p-8">
              <p className="eyebrow">Vision</p>
              <p className="mt-3 text-lg leading-relaxed text-ink/80">{about.vision}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Our values" title="What we stand for" center />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <div key={v.title} className="rounded-2xl border border-ink/10 bg-paper p-6">
                <span className="font-display text-3xl font-bold text-brand/70">0{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-ink/65">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-ink text-white">
        <div className="container-x">
          <SectionHeading eyebrow="How we work" title="Our approach to quality" light />
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {about.approach.map((a, i) => (
              <li key={a.step} className="relative rounded-2xl border border-white/10 bg-white/5 p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand font-display font-bold text-ink">{i + 1}</span>
                <h3 className="mt-4 font-display text-lg font-semibold">{a.step}</h3>
                <p className="mt-2 text-sm text-white/65">{a.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title="Let's work together" text="Tell us about your project and we'll show you how we can help." />
    </>
  );
}
