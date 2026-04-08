"use client";

import { useState } from "react";
import Image from "next/image";
import { urlFor } from "@/lib/sanity.image";
import type { SanityHotel } from "@/lib/sanity.fetch";

const TABS = [
  { label: "All",            value: "all"            },
  { label: "Full Service",   value: "full-service"   },
  { label: "Upscale",        value: "upscale"        },
  { label: "Upper Midscale", value: "upper-midscale" },
  { label: "Midscale",       value: "midscale"       },
  { label: "Extended Stay",  value: "extended-stay"  },
  { label: "Economy",        value: "economy"        },
  { label: "Independent",    value: "independent"    },
] as const;

type TabValue = (typeof TABS)[number]["value"];

interface HotelCardProps {
  hotel: SanityHotel;
}

function HotelCard({ hotel }: HotelCardProps) {
  const { name, image, url, status, location } = hotel;
  const isActive = status === "active";
  const imageSrc = image?.asset
    ? urlFor(image).width(800).height(540).fit("crop").auto("format").url()
    : null;

  const inner = (
    <div className="group relative cursor-pointer transition-transform duration-450 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:-translate-y-1">
      {/* Image */}
      <div className="relative overflow-hidden aspect-video bg-white/5">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={image?.alt ?? name}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 560px"
            className="object-cover transition-transform duration-600 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.05]"
          />
        ) : (
          <div className="absolute inset-0 bg-white/5" />
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-[rgba(5,5,5,0.4)] to-transparent pointer-events-none transition-opacity duration-400 group-hover:opacity-60" />

        {/* Status tag */}
        <div className="absolute top-4 right-4 z-2 px-3 h-6 flex items-center gap-1.5 justify-center bg-[rgba(5,5,5,0.55)] backdrop-blur-md border border-white/10">
          <span
            className="shrink-0 w-1.5 h-1.5 rounded-full"
            style={isActive
              ? { backgroundColor: "#3B75F2", boxShadow: "0 0 6px rgba(42,98,212,0.9)" }
              : { backgroundColor: "rgba(255,255,255,0.25)" }
            }
          />
          <span
            className={`font-sans font-bold text-[10px] uppercase tracking-[0.12em] ${
              isActive ? "text-hkb-white" : "text-hkb-white/50"
            }`}
          >
            {isActive ? "Active" : "Sold"}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="pt-6 pb-2 flex justify-between items-end">
        <div>
          <p className="font-display font-bold text-[22px] leading-[1.3] text-hkb-white mb-1.5 transition-colors duration-300 group-hover:text-[#F0F0F0]">
            {name}
          </p>
          <p className="font-sans font-normal text-[12px] text-hkb-text-body uppercase tracking-[0.06em]">
            {[location?.city, location?.state].filter(Boolean).join(", ")}
          </p>
        </div>
      </div>

      {/* Gold accent line */}
      <div className="w-full h-0.5 bg-blue-accent origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-x-100 mt-4" />
    </div>
  );

  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className="no-underline block">
        {inner}
      </a>
    );
  }

  return <div>{inner}</div>;
}

interface HotelGridProps {
  hotels: SanityHotel[];
}

export default function HotelGrid({ hotels }: HotelGridProps) {
  const [activeTab, setActiveTab] = useState<TabValue>("all");

  const filtered =
    activeTab === "all"
      ? hotels
      : hotels.filter((h) => h.filter === activeTab);

  return (
    <section className="w-full px-4 md:px-12 lg:px-12 xl:px-[120px] pt-20 md:pt-30 lg:pt-40 pb-20 md:pb-30 lg:pb-40">

      {/* Section header */}
      <div className="flex items-start gap-6 lg:gap-10 mb-10 md:mb-14 pb-8 md:pb-10 border-b border-white/12">
        <span
          className="font-display font-bold text-[48px] md:text-[60px] lg:text-[72px] leading-none shrink-0"
          style={{ color: "rgba(209, 213, 219, 0.70)" }}
          aria-hidden="true"
        >
          01
        </span>
        <div className="pt-3">
          <p className="font-sans font-bold text-[14px] text-hkb-silver-light uppercase tracking-[0.20em] mb-3">
            Hospitality
          </p>
          <h2 className="font-display font-bold italic text-[32px] leading-[1.3] text-hkb-white">
            Hotel Portfolio
          </h2>
          <p className="font-sans font-normal text-[16px] leading-[1.6] text-hkb-text-body mt-3 max-w-125">
            A diversified collection of select-service and full-service hotel assets across high-traffic transit and business corridors.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-10 md:mb-14">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.value;
          return (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`font-sans font-bold text-[11px] uppercase tracking-[0.15em] px-5 py-2.5 border transition-all duration-300 cursor-pointer bg-transparent ${
                isActive
                  ? "border-hkb-silver-dark text-hkb-silver-light"
                  : "border-white/20 text-hkb-white/60 hover:border-white/40 hover:text-hkb-white/80"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((hotel) => (
            <HotelCard key={hotel._id} hotel={hotel} />
          ))}
        </div>
      ) : (
        <p className="font-sans text-[14px] text-hkb-text-body">
          No hotels in this category yet.
        </p>
      )}
    </section>
  );
}
