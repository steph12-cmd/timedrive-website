import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageHero, SectionHeading } from "@/components/ui";
import { ride } from "@/lib/ride";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ride | E-hailing",
  description:
    "TimeDrive e-hailing: book a taxi from any address to any destination in Lagos and Abuja. Secure in-app payment, trip ratings, instant receipts and Ride & Earn discounts.",
};

export default function RidePage() {
  return (
    <>
      <PageHero eyebrow="E-hailing" title={ride.title} text={ride.intro} />

      {/* Book + photo */}
      <section className="section">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Get a ride" title="Safe, on-time, comfortable and affordable" text="Book your ride with the free TimeDrive app. Have a question? Call or message us on the ride lines below." />

            <div className="mt-8 flex flex-wrap gap-3">
              {ride.playStoreUrl && (
                <a href={ride.playStoreUrl} target="_blank" rel="noopener noreferrer" className="btn-dark">
                  <Icon name="phone2" className="h-4 w-4" /> Get it on Google Play
                </a>
              )}
              {ride.appStoreUrl && (
                <a href={ride.appStoreUrl} target="_blank" rel="noopener noreferrer" className="btn-dark">
                  <Icon name="phone2" className="h-4 w-4" /> Download on the App Store
                </a>
              )}
              <a href={waLink("Hello TimeDrive, I have an enquiry about your ride service.")} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <Icon name="message" className="h-4 w-4" /> Chat with us on WhatsApp
              </a>
            </div>

            <ul className="mt-8 space-y-3">
              {ride.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="inline-flex items-center gap-3 font-medium hover:text-brand">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-brand"><Icon name="phone" className="h-4 w-4" /></span>
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink shadow-card">
            {ride.heroImage ? (
              <Image src={ride.heroImage} alt="TimeDrive taxi" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" priority />
            ) : (
              <div className="grid-bg flex h-full w-full items-center justify-center bg-gradient-to-br from-brand/40 to-ink">
                <Icon name="car" className="h-20 w-20 text-white/70" strokeWidth={1.2} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Why ride with us" title="Everything you need for a better ride" center />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ride.features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-ink/10 bg-paper p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-brand"><Icon name={f.icon} className="h-6 w-6" /></span>
                <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-ink/65">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicles */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Vehicles" title="Choose the ride that suits you" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ride.vehicles.map((v) => (
              <div key={v.name} className="rounded-2xl bg-ink p-7 text-white">
                <Icon name={v.icon} className="h-9 w-9 text-brand" strokeWidth={1.5} />
                <h3 className="mt-5 font-display text-xl font-bold">{v.name}</h3>
                <p className="mt-2 text-white/70">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" title="Four simple steps" center />
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {ride.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-ink/10 bg-paper p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand font-display font-bold text-ink">{i + 1}</span>
                <h3 className="mt-4 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-ink/65">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Cities + drivers */}
      <section className="section">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-ink/10 bg-white p-8 shadow-card">
            <Icon name="pin" className="h-8 w-8 text-brand" />
            <h2 className="mt-4 font-display text-2xl font-bold">Where we operate</h2>
            <p className="mt-3 text-ink/70">
              {ride.cities.join(" and ")}. {ride.citiesNote}
            </p>
            <p className="mt-4 text-sm text-ink/60">Office: {ride.address}</p>
          </div>

          <div className="rounded-2xl bg-brand p-8">
            <Icon name="car" className="h-8 w-8 text-ink" />
            <h2 className="mt-4 font-display text-2xl font-bold text-ink">Drive with TimeDrive</h2>
            <p className="mt-3 text-ink/75">Want to earn as a TimeDrive driver? Send us your details and we'll tell you how to get started.</p>
            <Link href={`/contact?service=${encodeURIComponent(ride.enquiryDriver)}`} className="btn-dark mt-6">
              Become a driver <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}