import Link from "next/link";
import { activeSocials, nav, services, site, waLink } from "@/lib/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-white/75">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div>
          {/* White card so the blue part of the logo stays visible on the dark footer */}
          <span className="inline-block rounded-xl bg-white px-3 py-2">
            <Logo className="h-9" />
          </span>
          <p className="mt-4 text-sm leading-relaxed">{site.tagline}</p>
          {activeSocials.length > 0 && (
            <div className="mt-5 flex gap-2">
              {activeSocials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-brand hover:text-brand"
                >
                  <Icon name={s.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-brand">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Services</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/services#${s.id}`} className="hover:text-brand">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2">
              <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span className="flex flex-col">
                {site.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-brand">{p.display}</a>
                ))}
              </span>
            </li>
            <li className="flex gap-2">
              <Icon name="message" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:text-brand">WhatsApp us</a>
            </li>
            <li className="flex gap-2">
              <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span className="flex flex-col">
                {site.emails.map((e) => (
                  <a key={e} href={`mailto:${e}`} className="break-all hover:text-brand">{e}</a>
                ))}
              </span>
            </li>
            <li className="flex gap-2">
              <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{site.address}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-white/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Core technology · Media production · Training</p>
        </div>
      </div>
    </footer>
  );
}