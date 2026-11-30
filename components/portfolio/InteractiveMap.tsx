"use client";

import { useState, useMemo } from "react";
import { portfolioData } from "@/constants/portfolio";
import { MAP_STATS } from "@/constants/properties";
import PortfolioSvgMap from "./PortfolioSvgMap";
import { portfolioPlace } from "./AssetTip";

// ─── Filter config ────────────────────────────────────────────────────────────
const FILTERS = ["ALL", "FULL SERVICE", "SELECT SERVICE", "ECONOMY"] as const;
type Filter = (typeof FILTERS)[number];

const CATEGORY_TO_FILTER: Record<string, Filter> = {
  "Full Service": "FULL SERVICE",
  "Select Service": "SELECT SERVICE",
  Economy: "ECONOMY",
};

export default function InteractiveMap() {
  const [activeFilter, setActiveFilter] = useState<Filter>("ALL");

  const filtered = useMemo(
    () =>
      activeFilter === "ALL"
        ? portfolioData
        : portfolioData.filter(
            (p) => CATEGORY_TO_FILTER[p.category] === activeFilter,
          ),
    [activeFilter],
  );

  return (
    <section id="hkb-property-map" className="reveal-in w-full scroll-mt-32 border-t border-hkb-border-divider bg-hkb-black">
      {/* ── Header — padded, sits above the full-width map ──────────────── */}
      <div className="px-4 md:px-12 lg:px-12 xl:px-[120px] pt-32 md:pt-36 lg:pt-44 pb-10 md:pb-14">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          {/* Title block */}
          <div>
            <p className="font-sans font-bold text-[14px] text-hkb-silver-light uppercase tracking-[0.20em] mb-4">
              National Presence
            </p>
            <h2 className="font-display font-bold italic text-[26px] md:text-[30px] lg:text-[32px] leading-[1.3] text-[#F5F5F5]">
              HKB Property Map
            </h2>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-x-6 gap-y-6 sm:flex sm:items-end sm:gap-10 lg:gap-14">
            {MAP_STATS.map((stat) => (
              <div key={stat.label} className="text-left sm:text-right">
                <p className="font-display font-bold text-[22px] md:text-[26px] text-hkb-silver-light mb-1">
                  {stat.value}
                </p>
                <p className="font-sans font-normal text-[12px] text-hkb-text-faded uppercase tracking-[0.06em]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Full-width map — in-house SVG. Never the Maps JS API. ───────── */}
      <div className="relative w-full px-2 md:px-6 xl:px-[60px]">
        {/* filters: row above the map on mobile, floating panel on desktop */}
        <div className="flex md:hidden flex-wrap gap-2 px-2 pb-4">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`font-sans font-bold text-[10px] uppercase tracking-[0.16em] px-4 py-3 border cursor-pointer ${
                activeFilter === filter ? "border-[#3B75F2] text-hkb-silver-light bg-[rgba(59,117,242,0.12)]" : "border-white/10 text-[#F5F5F5]/60 bg-transparent"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
        <PortfolioSvgMap
          properties={filtered.map((p) => ({
            id: p.id,
            name: p.name,
            place: portfolioPlace(p.address),
          }))}
        />
        <div
          className="hidden md:flex absolute top-1/2 right-6 xl:right-[120px] -translate-y-1/2 z-10 flex-col"
          style={{ background: "rgba(5, 5, 5, 0.55)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`relative font-sans font-bold text-[11px] uppercase tracking-[0.20em] px-7 py-5 bg-transparent border-none cursor-pointer whitespace-nowrap transition-colors duration-350 text-right ${
                  isActive ? "text-hkb-silver-light" : "text-[#F5F5F5]/70 hover:text-[#F5F5F5]/90"
                }`}
              >
                {filter}
                {isActive && <span className="absolute top-0 right-0 w-0.75 h-full bg-blue-accent" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* bottom breathing room */}
      <div className="h-20 md:h-30 lg:h-40" />
    </section>
  );
}
