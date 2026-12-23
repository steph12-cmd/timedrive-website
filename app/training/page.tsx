import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHero, SectionHeading } from "@/components/ui";
import { trainingProgrammes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Training",
  description: "Computer appreciation and ICT training, digital skills and certification courses, academic project support, corporate staff training and entrepreneurial skill development.",
};

export default function TrainingPage({ searchParams }: { searchParams: { programme?: string } }) {
  const defaultProgramme = trainingProgrammes.find((t) => t.title === searchParams.programme)?.title;

  return (
    <>
      <PageHero
        eyebrow="Educational Academic / Training"
        title="Practical, career-focused skills"
        text="Training for learners, professionals and organisations, delivered by skilled professionals with hands-on experience and a practical approach."
      />

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Programmes" title="Available training programmes" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {trainingProgrammes.map((t) => (
              <article key={t.id} id={t.id} className="flex scroll-mt-20 flex-col rounded-2xl border border-ink/10 bg-white p-7 shadow-card">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink text-brand"><Icon name={t.icon} className="h-6 w-6" /></span>
                  <div>
                    <h3 className="font-display text-xl font-bold">{t.title}</h3>
                    <p className="mt-1.5 text-ink/65">{t.description}</p>
                  </div>
                </div>

                <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-ink/50">Skills you&apos;ll gain</h4>
                <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                  {t.skills.map((s) => (
                    <li key={s} className="flex gap-2 text-sm text-ink/80"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{s}</li>
                  ))}
                </ul>

                <dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-paper p-4 text-sm">
                  <div><dt className="text-ink/50">Duration</dt><dd className="mt-0.5 font-semibold">{t.duration}</dd></div>
                  <div><dt className="text-ink/50">Format</dt><dd className="mt-0.5 font-semibold">{t.format}</dd></div>
                </dl>

                <a href={`/training?programme=${encodeURIComponent(t.title)}#register`} className="btn-outline mt-6 self-start">Register interest</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="register" className="section scroll-mt-16 bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Register" title="Register or ask about a programme" text="Tell us which programme interests you and we'll share dates, fees and how to enrol." />
            <ul className="mt-8 space-y-3 text-ink/75">
              {["Practical, hands-on learning", "For learners, professionals and organisations", "Taught by experienced professionals"].map((x) => (
                <li key={x} className="flex gap-2"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand" />{x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-paper p-6 sm:p-8">
            <EnquiryForm
              key={defaultProgramme || "none"}
              type="training"
              interestLabel="Programme"
              interestOptions={trainingProgrammes.map((t) => t.title)}
              defaultInterest={defaultProgramme}
              messagePlaceholder="Tell us about your experience level and preferred start date."
            />
          </div>
        </div>
      </section>
    </>
  );
}
