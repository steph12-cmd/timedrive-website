"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "./Icon";
import { SHOW_PLACEHOLDER_TAGS, portfolio, portfolioCategories, type PortfolioItem } from "@/lib/site";

const catIcon: Record<string, string> = {
  Photography: "camera",
  "Video Coverage": "video",
  "Graphic Design": "palette",
  CCTV: "cctv",
  "Networking & Workstations": "network",
};

const catTint: Record<string, string> = {
  Photography: "from-orange-500/40 to-ink",
  "Video Coverage": "from-red-500/40 to-ink",
  "Graphic Design": "from-fuchsia-500/30 to-ink",
  CCTV: "from-emerald-500/30 to-ink",
  "Networking & Workstations": "from-indigo-500/35 to-ink",
};

export function ProjectCard({ item }: { item: PortfolioItem }) {
  const card = (
    <article className="group h-full overflow-hidden rounded-2xl bg-white shadow-card">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        {item.image ? (
          <Image src={item.image} alt={item.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className={`grid-bg flex h-full w-full items-center justify-center bg-gradient-to-br ${catTint[item.category]}`}>
            <Icon name={catIcon[item.category]} className="h-12 w-12 text-white/70" strokeWidth={1.4} />
          </div>
        )}

        <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-medium text-white backdrop-blur">{item.category}</span>

        {/* Cards with a link show a play button and a YouTube label */}
        {item.href && (
          <>
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FF0000] text-white shadow-lg transition group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
              </span>
            </span>
            <span className="absolute bottom-3 right-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">Watch on YouTube</span>
          </>
        )}

        {SHOW_PLACEHOLDER_TAGS && !item.image && !item.href && (
          <span className="absolute bottom-3 right-3 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-white/80">Sample</span>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-display text-base font-semibold leading-snug">{item.title}</h3>
        <p className="mt-1.5 text-sm text-ink/60">{item.description}</p>
      </div>
    </article>
  );

  if (!item.href) return card;

  return (
    <a href={item.href} target="_blank" rel="noopener noreferrer" aria-label={`${item.title} (opens YouTube)`} className="block">
      {card}
    </a>
  );
}

export function PortfolioGrid() {
  const [active, setActive] = useState<string>("All");
  const items = active === "All" ? portfolio : portfolio.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {["All", ...portfolioCategories].map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={active === c}
            onClick={() => setActive(c)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              active === c ? "border-ink bg-ink text-white" : "border-ink/15 bg-white text-ink/70 hover:border-ink/40"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => <ProjectCard key={p.id} item={p} />)}
      </div>
    </div>
  );
}