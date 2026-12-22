import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ProjectCard } from "@/components/PortfolioGrid";
import { CtaBand, SectionHeading } from "@/components/ui";
import { SHOW_PLACEHOLDER_TAGS, portfolio, services, site, testimonials, trainingProgrammes, waLink, whyChoose } from "@/lib/site";

export default function HomePage() {
  const featured = portfolio.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="grid-bg relative overflow-hidden bg-ink text-white">
        <div className="pointer-events-none absolute -right-32 top-0 h-[28rem] w-[28rem] rounded-full bg-brand/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-signal/15 blur-3xl" />
        <div className="container-x relative grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow">Media · Training · Technology</p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] sm:text-6xl">
              Capture it. Learn it.{" "}
              <span className="text-brand">Install it.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/70">
              TimeDrive helps individuals, businesses, churches and institutions with professional media production, practical media training and reliable technology installation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Get a Free Quote <Icon name="arrow" className="h-4 w-4" /></Link>
              <a href={waLink("Hello TimeDrive, I'd like to make an enquiry.")} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <Icon name="message" className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <ul className="grid gap-3">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/services#${s.id}`} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition hover:border-brand/60 hover:bg-white/10">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                  <span className="font-display font-semibold">{s.title}</span>
                  <Icon name="arrow" className="ml-auto h-4 w-4 text-white/40" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Intro */}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading eyebrow="Who we are" title="A single partner for your media and technology needs" />
          <p className="text-lg leading-relaxed text-ink/70">
            TimeDrive is the official name behind professional photography, video production, creative training and technology installation. We help you look better, learn faster and run on technology you can depend on.
          </p>
        </div>
      </section>

      {/* Services overview */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="What we do" title="Three services, one standard of quality" center />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((s) => (
              <article key={s.id} className="flex flex-col rounded-2xl border border-ink/10 bg-paper p-7 transition hover:-translate-y-1 hover:shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-brand"><Icon name={s.icon} className="h-6 w-6" /></span>
                <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 flex-1 text-ink/65">{s.short}</p>
                <ul className="mt-5 space-y-1.5 text-sm text-ink/75">
                  {s.items.slice(0, 3).map((i) => (
                    <li key={i} className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{i}</li>
                  ))}
                </ul>
                <Link href={`/services#${s.id}`} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-brand">
                  Learn more <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="section bg-ink text-white">
        <div className="container-x">
          <SectionHeading eyebrow="Why TimeDrive" title="Why choose TimeDrive?" light />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((w) => (
              <div key={w.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <Icon name={w.icon} className="h-7 w-7 text-brand" />
                <h3 className="mt-4 font-display text-lg font-semibold">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Portfolio" title="Featured projects" text="A look at recent media work and completed installations." />
            <Link href="/portfolio" className="btn-outline">View all projects</Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => <ProjectCard key={p.id} item={p} />)}
          </div>
        </div>
      </section>

      {/* Training */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Media training" title="Learn practical media skills" text="Programmes that combine theory with hands-on practice." />
            <Link href="/training" className="btn-dark">All programmes</Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {trainingProgrammes.map((t) => (
              <Link key={t.id} href="/training" className="group flex items-start gap-4 rounded-2xl border border-ink/10 bg-paper p-5 transition hover:border-brand">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-brand"><Icon name={t.icon} className="h-5 w-5" /></span>
                <span>
                  <span className="block font-display font-semibold group-hover:text-brand-dark">{t.title}</span>
                  <span className="mt-1 block text-sm text-ink/60">{t.format}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Testimonials" title="What clients say" center />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure key={i} className="flex flex-col rounded-2xl bg-white p-7 shadow-card">
                <Icon name="quote" className="h-7 w-7 text-brand" />
                <blockquote className="mt-4 flex-1 leading-relaxed text-ink/80">“{t.quote}”</blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-semibold">{t.name}</span>
                  <span className="text-ink/55"> · {t.role}</span>
                  {SHOW_PLACEHOLDER_TAGS && <span className="ml-2 rounded-full bg-ink/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-ink/60">Sample</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Ready to start your project?" text={`Tell us what you need and we'll get back to you. Call ${site.phoneDisplay} or send an enquiry.`} />
    </>
  );
}
