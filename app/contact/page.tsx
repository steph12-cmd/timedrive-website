import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/ui";
import { ride } from "@/lib/ride";
import { activeSocials, services, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact TimeDrive in Opebi, Ikeja, Lagos for technology solutions, media production or training. Call, WhatsApp, email or send an enquiry.",
};

const cardClass = "flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4";

function IconBox({ name }: { name: string }) {
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-brand">
      <Icon name={name} className="h-5 w-5" />
    </span>
  );
}

export default function ContactPage({ searchParams }: { searchParams: { service?: string } }) {
  const options = [...services.map((s) => s.enquiry), ride.enquiryGeneral, ride.enquiryDriver];
  const defaultInterest = options.find((o) => o === searchParams.service);

  return (
    <>
      <PageHero eyebrow="Contact us" title="Let's talk about your project" text="Send an enquiry, call, or message us on WhatsApp. We'll respond as quickly as we can." />

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-card sm:p-8">
            <h2 className="font-display text-2xl font-bold">Send an enquiry</h2>
            <p className="mb-6 mt-1 text-sm text-ink/60">Fields marked * are required. Add a phone number or email so we can reply.</p>
            <EnquiryForm
              key={defaultInterest || "none"}
              type="contact"
              interestLabel="Service"
              interestOptions={options}
              defaultInterest={defaultInterest}
              messagePlaceholder="Tell us what you need, your timeline and any other details."
            />
          </div>

          <aside className="space-y-3">
            <div className={cardClass}>
              <IconBox name="phone" />
              <div>
                <span className="block text-xs uppercase tracking-wider text-ink/50">Phone</span>
                {site.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="block font-medium hover:text-brand">{p.display}</a>
                ))}
              </div>
            </div>

            <a href={waLink("Hello TimeDrive, I'd like to make an enquiry.")} target="_blank" rel="noopener noreferrer" className={`${cardClass} transition hover:border-brand`}>
              <IconBox name="message" />
              <div>
                <span className="block text-xs uppercase tracking-wider text-ink/50">WhatsApp</span>
                <span className="block font-medium">{site.whatsappDisplay}</span>
              </div>
            </a>

            <div className={cardClass}>
              <IconBox name="mail" />
              <div className="min-w-0">
                <span className="block text-xs uppercase tracking-wider text-ink/50">Email</span>
                {site.emails.map((e) => (
                  <a key={e} href={`mailto:${e}`} className="block break-all font-medium hover:text-brand">{e}</a>
                ))}
              </div>
            </div>

            <div className={cardClass}>
              <IconBox name="pin" />
              <div>
                <span className="block text-xs uppercase tracking-wider text-ink/50">Location</span>
                <span className="block font-medium">{site.address}</span>
              </div>
            </div>

            {activeSocials.length > 0 && (
              <div className="rounded-2xl bg-ink p-6 text-white">
                <h3 className="font-display font-semibold">Follow TimeDrive</h3>
                <div className="mt-4 flex gap-2">
                  {activeSocials.map((s) => (
                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition hover:border-brand hover:text-brand">
                      <Icon name={s.icon} className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}