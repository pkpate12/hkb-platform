"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const PROPERTIES = [
  {
    name: "Hyatt Place Atlanta/Alpharetta/North Point Mall",
    location: "Alpharetta, GA",
    rooms: "124",
    year: "2021",
    src: "/portfolio/hyatt.webp",
    alt: "Full service hotel",
  },
  {
    name: "Courtyard by Marriott Atlanta Northlake",
    location: "Tucker, GA",
    rooms: "140",
    year: "2019",
    src: "/portfolio/courtyard.jpeg",
    alt: "Luxury hotel lobby",
  },
  {
    name: "Holiday Inn Miami West – Airport Area",
    location: "Miami, FL",
    rooms: "140",
    year: "2018",
    src: "/portfolio/holiday-inn.jpeg",
    alt: "Full service hotel",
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
    <section ref={sectionRef} className="w-full bg-hkb-black">
      {/* Category controls sit in their own band, clear of the photo */}
      <div className="bg-[#0E2745] border-b border-white/10 px-6 md:px-12 lg:px-12 xl:px-[120px] pt-8 md:pt-10 lg:pt-12">
        <div
          className={`flex flex-col gap-0 transition-all duration-800 ${entered ? activeClass : enterClass}`}
          style={entered ? { animationDelay: "0.1s" } : undefined}
        >
          <h2 className="font-display font-bold italic text-[28px] md:text-[32px] leading-[1.3] text-hkb-white mb-4 md:mb-5">
            Portfolio Highlights
          </h2>
          <nav className="flex gap-0 items-stretch overflow-x-auto scrollbar-none -mx-1 px-1">
            {TABS.map((tab, i) => (
              <button
                key={tab}
                onClick={() => switchTab(i)}
                className={`portfolio-tab font-sans font-bold text-[12px] lg:text-[14px] uppercase tracking-[0.12em] lg:tracking-[0.15em] px-4 md:px-6 lg:px-8 py-3.5 lg:py-4 min-h-11 bg-transparent border-none cursor-pointer transition-colors duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] whitespace-nowrap ${
                  i === 0 ? "pl-0" : ""
                } ${
                  i === active
                    ? "text-hkb-white is-active"
                    : "text-hkb-text-faded hover:text-hkb-white/70"
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="relative h-[460px] md:h-[560px] lg:h-[680px] overflow-hidden">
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
              sizes="100vw"
              placeholder="blur"
              blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 810'%3E%3Crect fill='%23050505' width='1440' height='810'/%3E%3C/svg%3E"
              className="object-cover object-center"
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-[rgba(5,5,5,0.60)] z-1" />
          </div>
        ))}
      </div>

      {/* Vignette */}
      <div
        className="absolute inset-0 z-2 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(5,5,5,0.5) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-3 flex flex-col h-full px-6 md:px-12 lg:px-12 xl:px-[120px] py-8 lg:py-12">
        {/* Center CTA */}
        <div
          className={`flex-1 flex items-center justify-center transition-all duration-800 ${entered ? activeClass : enterClass}`}
          style={entered ? { animationDelay: "0.3s" } : undefined}
        >
          <Link
            href="/portfolio"
            className="group inline-flex items-center justify-center gap-3 px-11 py-4.5 font-sans font-medium text-[15px] tracking-[0.04em] text-hkb-white bg-transparent no-underline transition-all duration-300 hover:bg-white/8"
          >
            Learn More{" "}
            <span className="inline-block transition-transform duration-350 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        {/* Property info */}
        <div
          className={`flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-end pt-6 sm:pt-10 transition-all duration-800 ${entered ? activeClass : enterClass}`}
          style={entered ? { animationDelay: "0.5s" } : undefined}
        >
          <div
            className="transition-all duration-400"
            style={{
              opacity: propVisible ? 1 : 0,
              transform: propVisible ? "translateY(0)" : "translateY(8px)",
            }}
          >
            <div className="font-display font-bold text-[24px] leading-[1.3] tracking-[-0.01em] text-hkb-white">
              {propInfo.name}
            </div>
            <div className="font-sans font-normal text-[14px] text-hkb-text-dim uppercase tracking-[0.06em] mt-1.5">
              {propInfo.location}
            </div>
          </div>
          <div
            className="flex gap-10 items-end transition-all duration-400"
            style={{ opacity: propVisible ? 1 : 0 }}
          >
            <div className="text-right">
              <div className="font-display font-bold text-[22px] text-hkb-silver-light">
                {propInfo.rooms}
              </div>
              <div className="font-sans font-normal text-[12px] text-hkb-text-ghost uppercase tracking-[0.06em] mt-1">
                Rooms
              </div>
            </div>
            <div className="text-right">
              <div className="font-display font-bold text-[22px] text-hkb-silver-light">
                {propInfo.year}
              </div>
              <div className="font-sans font-normal text-[12px] text-hkb-text-ghost uppercase tracking-[0.06em] mt-1">
                Acquired
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
