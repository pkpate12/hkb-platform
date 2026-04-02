"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const PROPERTIES = [
  {
    name: "The Ritz-Carlton Residences",
    location: "Miami Beach, FL",
    rooms: "245",
    year: "2019",
    src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=85",
    alt: "Luxury hotel lobby",
  },
  {
    name: "Oceana Beach Resort & Spa",
    location: "Hilton Head, SC",
    rooms: "380",
    year: "2021",
    src: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1600&q=85",
    alt: "Tropical resort",
  },
  {
    name: "Marriott Grand Ballroom",
    location: "Nashville, TN",
    rooms: "520",
    year: "2018",
    src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1600&q=85",
    alt: "Full service hotel",
  },
  {
    name: "Hyatt Place Downtown",
    location: "Atlanta, GA",
    rooms: "168",
    year: "2022",
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=85",
    alt: "Select service hotel",
  },
];

const TABS = ["Full Service", "Select Service", "Economy/Midscale"];

export default function PortfolioSection() {
  const [active, setActive] = useState(0);
  const [propInfo, setPropInfo] = useState({
    name: PROPERTIES[0].name,
    location: PROPERTIES[0].location,
    rooms: PROPERTIES[0].rooms,
    year: PROPERTIES[0].year,
  });
  const [propVisible, setPropVisible] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const [entered, setEntered] = useState(false);

  // Scroll reveal for content entrance
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const switchTab = (index: number) => {
    if (index === active) return;
    setActive(index);
    setPropVisible(false);
    setTimeout(() => {
      const p = PROPERTIES[index];
      setPropInfo({
        name: p.name,
        location: p.location,
        rooms: p.rooms,
        year: p.year,
      });
      setPropVisible(true);
    }, 400);
  };

  const enterClass = "opacity-0 translate-y-5";
  const activeClass = "animate-fade-up";

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[640px] md:h-[720px] lg:h-[800px] overflow-hidden bg-hkb-black"
    >
      {/* Background slides */}
      <div className="absolute inset-0">
        {PROPERTIES.map((prop, i) => (
          <div
            key={prop.src}
            className="absolute inset-0 transition-opacity duration-1200 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
            style={{ opacity: i === active ? 1 : 0 }}
          >
            <Image
              src={prop.src}
              alt={prop.alt}
              fill
              className="object-cover object-center"
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-[rgba(5,5,5,0.60)] z-[1]" />
          </div>
        ))}
      </div>

      {/* Vignette */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(5,5,5,0.5) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-[3] flex flex-col h-full px-6 md:px-12 lg:px-[120px] py-10 lg:py-[60px]">
        {/* Header */}
        <div
          className={`flex flex-col gap-0 transition-all duration-[800ms] ${entered ? activeClass : enterClass}`}
          style={entered ? { animationDelay: "0.1s" } : undefined}
        >
          <h2 className="font-display font-bold italic text-[32px] leading-[1.3] text-white mb-6">
            Portfolio Highlights
          </h2>
          <div className="w-full h-[1px] bg-hkb-border-light" />
          <nav className="flex gap-0 items-stretch overflow-x-auto scrollbar-none">
            {TABS.map((tab, i) => (
              <button
                key={tab}
                onClick={() => switchTab(i)}
                className={`portfolio-tab font-sans font-bold text-[12px] lg:text-[14px] uppercase tracking-[0.12em] lg:tracking-[0.15em] px-5 lg:px-8 py-4 lg:py-5 min-h-[44px] bg-none border-none cursor-pointer transition-colors duration-[400ms] [transition-timing-function:cubic-bezier(0.25,0.46,0.45,0.94)] whitespace-nowrap ${
                  i === 0 ? "pl-0" : ""
                } ${
                  i === active
                    ? "text-white is-active"
                    : "text-hkb-text-faded hover:text-white/70"
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        {/* Center CTA */}
        <div
          className={`flex-1 flex items-center justify-center transition-all duration-[800ms] ${entered ? activeClass : enterClass}`}
          style={entered ? { animationDelay: "0.3s" } : undefined}
        >
          <Link
            href="/portfolio"
            className="group inline-flex items-center justify-center gap-3 px-11 py-[18px] font-sans font-medium text-[15px] tracking-[0.04em] text-white bg-transparent border border-white no-underline transition-all duration-[400ms] [transition-timing-function:cubic-bezier(0.25,0.46,0.45,0.94)] hover:bg-white/[0.08] hover:-translate-y-0.5 hover:shadow-white-large"
          >
            Learn More{" "}
            <span className="inline-block transition-transform duration-[350ms] group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        {/* Property info */}
        <div
          className={`flex justify-between items-end pt-10 transition-all duration-[800ms] ${entered ? activeClass : enterClass}`}
          style={entered ? { animationDelay: "0.5s" } : undefined}
        >
          <div
            className="transition-all duration-[400ms]"
            style={{
              opacity: propVisible ? 1 : 0,
              transform: propVisible ? "translateY(0)" : "translateY(8px)",
            }}
          >
            <div className="font-display font-bold text-[24px] leading-[1.3] tracking-[-0.01em] text-white">
              {propInfo.name}
            </div>
            <div className="font-sans font-normal text-[14px] text-hkb-text-dim uppercase tracking-[0.06em] mt-1.5">
              {propInfo.location}
            </div>
          </div>
          <div
            className="flex gap-10 items-end transition-all duration-[400ms]"
            style={{ opacity: propVisible ? 1 : 0 }}
          >
            <div className="text-right">
              <div className="font-display font-bold text-[22px] text-hkb-gold">
                {propInfo.rooms}
              </div>
              <div className="font-sans font-normal text-[12px] text-hkb-text-ghost uppercase tracking-[0.06em] mt-1">
                Rooms
              </div>
            </div>
            <div className="text-right">
              <div className="font-display font-bold text-[22px] text-hkb-gold">
                {propInfo.year}
              </div>
              <div className="font-sans font-normal text-[12px] text-hkb-text-ghost uppercase tracking-[0.06em] mt-1">
                Acquired
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
