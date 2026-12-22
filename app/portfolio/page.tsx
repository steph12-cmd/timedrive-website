import type { Metadata } from "next";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Browse TimeDrive's work: photography, videography, graphic design, media coverage, CCTV installations, and networking and workstation setups.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Our work"
        text="A selection of photography, video, design, event coverage and technology installations."
      />
      <section className="section">
        <div className="container-x">
          <PortfolioGrid />
        </div>
      </section>
      <CtaBand title="Want results like these?" text="Tell us about your project and we'll put together a plan and quote." />
    </>
  );
}
