"use client";

import { useState, useMemo } from "react";
import { APIProvider, Map, AdvancedMarker } from "@vis.gl/react-google-maps";
import { portfolioData } from "@/constants/portfolio";
import PortfolioSvgMap from "./PortfolioSvgMap";
import { AssetTip, portfolioPlace } from "./AssetTip";

// ─── Filter config ────────────────────────────────────────────────────────────
const FILTERS = ["ALL", "FULL SERVICE", "SELECT SERVICE", "ECONOMY"] as const;
type Filter = (typeof FILTERS)[number];

const CATEGORY_TO_FILTER: Record<string, Filter> = {
  "Full Service": "FULL SERVICE",
  "Select Service": "SELECT SERVICE",
  Economy: "ECONOMY",
};

// Frame the whole footprint (Nebraska/Kansas → Virginia, down through Miami & the Keys) instead of a fixed
// center/zoom, so Florida is never cut off at any viewport size.
const MAP_BOUNDS = { north: 44.5, south: 24.2, west: -101.5, east: -73.5 };
const MAP_PADDING = { top: 40, bottom: 40, left: 40, right: 240 };

// ─── Fixed portfolio-wide stats ───────────────────────────────────────────────
const TOTAL_STATS = [
  { value: "32", label: "Properties" },
  { value: "12", label: "States" },
  { value: "4,500+", label: "Lifetime Rooms" },
  { value: "50+", label: "Lifetime Properties" },
  { value: "3,500+", label: "Currently Operated Rooms" },
];

// ─── Env vars ────────────────────────────────────────────────────────────────
const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";
const MAP_ID = process.env.NEXT_PUBLIC_MAP_ID ?? "";

// ─── Component ───────────────────────────────────────────────────────────────
function PropertyPin({
  property,
  open,
  onOpen,
  onClose,
}: {
  property: (typeof portfolioData)[number];
  open: boolean;
  onOpen: (id: string, source: "hover" | "tap") => void;
  onClose: (id: string) => void;
}) {
  const place = portfolioPlace(property.address);
  const flipX = property.lng > -80.5;
  const flipY = property.lat > 40.5;
  return (
    <AdvancedMarker
      position={{ lat: property.lat, lng: property.lng }}
      title={property.name}
      zIndex={open ? 20 : 1}
      onMouseEnter={() => onOpen(property.id, "hover")}
      onMouseLeave={() => onClose(property.id)}
      onClick={(event) => {
        const dom = event.domEvent;
        const pointer = dom && "pointerType" in dom ? (dom as PointerEvent).pointerType : "";
        if (pointer === "mouse") return;
        onOpen(property.id, "tap");
      }}
    >
      <div
        className="relative flex items-center justify-center w-8 h-8"
        tabIndex={0}
        role="button"
        aria-label={`${property.name}, ${place}`}
        onFocus={() => onOpen(property.id, "hover")}
        onBlur={() => onClose(property.id)}
      >
        {open && (
          <div
            className={`absolute z-30 w-max max-w-[230px] pointer-events-none ${
              flipY ? "top-7" : "bottom-7"
            } ${flipX ? "right-0" : "left-1/2 -translate-x-1/2"}`}
          >
            <AssetTip name={property.name} place={place} />
          </div>
        )}
        <span
          className="absolute w-4 h-4 rounded-full animate-ping"
          style={{ backgroundColor: "rgba(59,117,242,0.3)" }}
        />
        <span
          className="relative w-2.5 h-2.5 rounded-full shadow-[0_0_8px_rgba(42,98,212,0.7)]"
          style={{ backgroundColor: "#3B75F2" }}
        />
      </div>
    </AdvancedMarker>
  );
}

export default function InteractiveMap() {
  const [activeFilter, setActiveFilter] = useState<Filter>("ALL");
  const [hoverPin, setHoverPin] = useState<string | null>(null);
  const [openPin, setOpenPin] = useState<string | null>(null);

  const shownPin = hoverPin ?? openPin;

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
            {TOTAL_STATS.map((stat) => (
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

      {/* ── Full-width map ───────────────────────────────────────────────── */}
      {!API_KEY || !MAP_ID ? (
        <div className="relative w-full px-2 md:px-6 xl:px-[60px]">
          {/* filters: row above the map on mobile, floating panel on desktop */}
          <div className="flex md:hidden overflow-x-auto gap-2 px-2 pb-4">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => {
                  setActiveFilter(filter);
                  setHoverPin(null);
                  setOpenPin(null);
                }}
                className={`shrink-0 font-sans font-bold text-[10px] uppercase tracking-[0.16em] px-4 py-3 border cursor-pointer ${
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
                  onClick={() => {
                  setActiveFilter(filter);
                  setHoverPin(null);
                  setOpenPin(null);
                }}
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
              defaultBounds={{ ...MAP_BOUNDS, padding: MAP_PADDING }}
              colorScheme="DARK"
              disableDefaultUI
              scrollwheel={false}
              gestureHandling="greedy"
              style={{ width: "100%", height: "100%" }}
            >
              {filtered.map((property) => (
                <PropertyPin
                  key={property.id}
                  property={property}
                  open={shownPin === property.id}
                  onOpen={(id, source) => {
                    if (source === "hover") setHoverPin(id);
                    else setOpenPin((cur) => (cur === id ? null : id));
                  }}
                  onClose={(id) => setHoverPin((cur) => (cur === id ? null : cur))}
                />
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
                    onClick={() => {
                  setActiveFilter(filter);
                  setHoverPin(null);
                  setOpenPin(null);
                }}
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
