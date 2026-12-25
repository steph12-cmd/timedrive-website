import type { Metadata, Viewport } from "next";
import { Sora, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { activeSocials, services, site } from "@/lib/site";

const display = Sora({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Technology Solutions, Media Production & Training in Lagos`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "technology solutions Lagos", "CCTV installation", "networking", "wifi setup", "IT support",
    "videography", "photography", "event coverage", "LED screen hire", "live streaming",
    "ICT training", "TimeDrive", "Ikeja", "Opebi",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | Technology, Media & Training`,
    description: site.description,
    url: site.url,
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0A0F1E" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.phones[0].tel,
  email: site.emails[0],
  address: { "@type": "PostalAddress", streetAddress: "Opebi", addressLocality: "Ikeja", addressRegion: "Lagos", addressCountry: "NG" },
  sameAs: activeSocials.map((s) => s.href),
  makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-brand focus:px-4 focus:py-2">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}