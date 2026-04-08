"use client";

import { useState, useMemo } from "react";
import { APIProvider, Map, AdvancedMarker } from "@vis.gl/react-google-maps";
import { portfolioData } from "@/constants/portfolio";

// ─── Filter config ────────────────────────────────────────────────────────────
const FILTERS = ["ALL", "FULL SERVICE", "SELECT SERVICE", "ECONOMY"] as const;
type Filter = (typeof FILTERS)[number];

const CATEGORY_TO_FILTER: Record<string, Filter> = {
  "Full Service": "FULL SERVICE",
  "Select Service": "SELECT SERVICE",
  Economy: "ECONOMY",
};

const MAP_CENTER = { lat: 38.0, lng: -85.0 };
const MAP_ZOOM = 5.2;

// ─── Fixed portfolio-wide stats ───────────────────────────────────────────────
const TOTAL_STATS = [
  { value: "32", label: "Properties" },
  { value: "12", label: "States" },
  { value: "4,500+", label: "Rooms" },
  { value: "50+", label: "Lifetime Properties" },
  { value: "3,500+", label: "Currently Operated Rooms" },
];

// ─── Env vars ────────────────────────────────────────────────────────────────
const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";
const MAP_ID  = process.env.NEXT_PUBLIC_MAP_ID ?? "";

// ─── Component ───────────────────────────────────────────────────────────────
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
    <section className="reveal-in w-full border-t border-hkb-border-divider bg-hkb-black">

      {/* ── Header — padded, sits above the full-width map ──────────────── */}
      <div className="px-4 md:px-12 lg:px-12 xl:px-[120px] pt-20 md:pt-30 lg:pt-40 pb-10 md:pb-14">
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
          <div className="flex items-end gap-10 lg:gap-14">
            {TOTAL_STATS.map((stat) => (
              <div key={stat.label} className="text-right">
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

      {/* ── Full-width map ───────────────────────────────────────────────── */}
      {!API_KEY || !MAP_ID ? (
        <div className="h-50 flex items-center px-4 md:px-12 lg:px-12 xl:px-[120px]">
          <p className="font-sans text-[13px] text-[#F5F5F5]/30 uppercase tracking-widest">
            Map unavailable — set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY and
            NEXT_PUBLIC_MAP_ID in .env.local
          </p>
        </div>
      ) : (
        <APIProvider apiKey={API_KEY}>
          {/*
           * relative: anchor for the floating overlay
           * h-[70vh]: generous height so the map has real scale
           * overflow-hidden: clips the map to this box
           */}
          <div className="relative w-full h-[70vh] min-h-125 overflow-hidden">
            {/* Map — fills the entire container */}
            <Map
              mapId={MAP_ID}
              defaultCenter={MAP_CENTER}
              defaultZoom={MAP_ZOOM}
              colorScheme="DARK"
              disableDefaultUI
              scrollwheel={false}
              gestureHandling="greedy"
              style={{ width: "100%", height: "100%" }}
            >
              {filtered.map((property) => (
                <AdvancedMarker
                  key={property.id}
                  position={{ lat: property.lat, lng: property.lng }}
                  title={property.name}
                >
                  <div className="relative flex items-center justify-center w-4 h-4">
                    <span
                      className="absolute w-full h-full rounded-full animate-ping"
                      style={{ backgroundColor: "rgba(59,117,242,0.3)" }}
                    />
                    <span
                      className="relative w-2.5 h-2.5 rounded-full shadow-[0_0_8px_rgba(42,98,212,0.7)]"
                      style={{ backgroundColor: "#3B75F2" }}
                    />
                  </div>
                </AdvancedMarker>
              ))}
            </Map>

            {/* ── Floating filter overlay — right side ─────────────────── */}
            <div
              className="absolute top-1/2 right-4 md:right-12 xl:right-[120px] -translate-y-1/2 z-10 flex flex-col"
              style={{
                background: "rgba(5, 5, 5, 0.55)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative font-sans font-bold text-[11px] uppercase tracking-[0.20em] px-7 py-5 bg-transparent border-none cursor-pointer whitespace-nowrap transition-colors duration-350 text-right ${
                      isActive
                        ? "text-hkb-silver-light"
                        : "text-[#F5F5F5]/70 hover:text-[#F5F5F5]/70"
                    }`}
                  >
                    {filter}
                    {/* Gold vertical bar — right edge */}
                    {isActive && (
                      <span className="absolute top-0 right-0 w-0.75 h-full bg-blue-accent" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </APIProvider>
      )}

      {/* bottom breathing room */}
      <div className="h-20 md:h-30 lg:h-40" />
    </section>
  );
}
