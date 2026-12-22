import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/ui";
import { services, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact TimeDrive for media production, media training or technology installation. Call, WhatsApp, email or send an enquiry.",
};

export default function ContactPage({ searchParams }: { searchParams: { service?: string } }) {
  const options = services.map((s) => s.enquiry);
  const defaultInterest = options.find((o) => o === searchParams.service);

  const details = [
    { icon: "phone", label: "Phone", value: site.phoneDisplay, href: `tel:${site.phone}` },
    { icon: "message", label: "WhatsApp", value: "Chat with us", href: waLink("Hello TimeDrive, I'd like to make an enquiry."), external: true },
    { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: "pin", label: "Location", value: site.address },
    { icon: "clock", label: "Hours", value: site.hours },
  ];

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

          <aside className="space-y-4">
            <ul className="space-y-3">
              {details.map((d) => {
                const body = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-brand"><Icon name={d.icon} className="h-5 w-5" /></span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-wider text-ink/50">{d.label}</span>
                      <span className="block break-words font-medium">{d.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={d.label}>
                    {d.href ? (
                      <a href={d.href} {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4 transition hover:border-brand">{body}</a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="rounded-2xl bg-ink p-6 text-white">
              <h3 className="font-display font-semibold">Follow TimeDrive</h3>
              <div className="mt-4 flex gap-2">
                {site.socials.map((s) => (
                  <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition hover:border-brand hover:text-brand">
                    <Icon name={s.icon} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
