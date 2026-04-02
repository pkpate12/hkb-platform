'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { CAROUSEL_SLIDES } from '@/constants/properties';

const INTERVAL = 6000;

export default function PortfolioHero() {
  const [current, setCurrent] = useState(0);
  const [labelText, setLabelText] = useState<string>(CAROUSEL_SLIDES[0].label);
  const [labelVisible, setLabelVisible] = useState(true);

  const goTo = useCallback(
    (index: number) => {
      const next = (index + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length;
      if (next === current) return;
      setLabelVisible(false);
      setTimeout(() => {
        setCurrent(next);
        setLabelText(CAROUSEL_SLIDES[next].label);
        setLabelVisible(true);
      }, 350);
    },
    [current],
  );

  useEffect(() => {
    const t = setInterval(() => goTo(current + 1), INTERVAL);
    return () => clearInterval(t);
  }, [current, goTo]);

  return (
    <section className="relative w-full h-[560px] md:h-[700px] lg:h-[800px] overflow-hidden bg-hkb-black">
      {/* Slides */}
      {CAROUSEL_SLIDES.map((slide, i) => (
        <div
          key={slide.src}
          className="absolute inset-0 transition-opacity duration-[1200ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
          style={{ opacity: i === current ? 1 : 0 }}
          aria-hidden={i !== current}
        >
          {/*
            Key changes when slide becomes active → React remounts → CSS animation restarts.
          */}
          <div
            key={i === current ? `kb-active-${i}` : `kb-idle-${i}`}
            className={`absolute inset-0 ${i === current ? 'animate-ken-burns' : ''}`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              className="object-cover object-center"
            />
          </div>

          {/* 55% dark overlay */}
          <div className="absolute inset-0 bg-[rgba(5,5,5,0.55)] z-[1]" />
        </div>
      ))}

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[300px] z-[2] pointer-events-none"
        style={{ background: 'linear-gradient(to top, #050505 0%, transparent 100%)' }}
      />

      {/* Center headline */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[4] text-center pointer-events-none w-full px-4 md:px-20 lg:px-[120px]">
        <p className="font-sans font-bold text-[13px] md:text-[14px] text-hkb-gold uppercase tracking-[0.20em] mb-4 md:mb-5">
          Our Portfolio
        </p>
        <h1 className="font-display font-bold italic text-[30px] md:text-[44px] lg:text-[56px] leading-[1.15] tracking-[-0.01em] text-white">
          Curated Properties.
          <br />
          Proven Performance.
        </h1>
      </div>

      {/* Left arrow */}
      <button
        onClick={() => goTo(current - 1)}
        aria-label="Previous slide"
        className="absolute top-1/2 left-3 md:left-10 -translate-y-1/2 z-[5] w-11 h-11 md:w-14 md:h-14 flex items-center justify-center bg-transparent border border-white/20 text-white/60 text-[18px] md:text-[20px] transition-all duration-[350ms] hover:border-white/50 hover:text-white hover:bg-white/5"
      >
        ←
      </button>

      {/* Right arrow */}
      <button
        onClick={() => goTo(current + 1)}
        aria-label="Next slide"
        className="absolute top-1/2 right-3 md:right-10 -translate-y-1/2 z-[5] w-11 h-11 md:w-14 md:h-14 flex items-center justify-center bg-transparent border border-white/20 text-white/60 text-[18px] md:text-[20px] transition-all duration-[350ms] hover:border-white/50 hover:text-white hover:bg-white/5"
      >
        →
      </button>

      {/* Dash indicators — bottom-left, responsive */}
      <div className="absolute bottom-8 md:bottom-12 left-4 md:left-20 lg:left-[120px] z-[5] flex gap-2.5 items-center">
        {CAROUSEL_SLIDES.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => goTo(i)}
            className={`h-[3px] border-none transition-all duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] cursor-pointer ${
              i === current ? 'w-10 bg-white' : 'w-7 bg-white/30 hover:bg-white/55'
            }`}
          />
        ))}
      </div>

      {/* Property label — md+, responsive */}
      <div className="hidden md:block absolute bottom-8 md:bottom-12 right-20 lg:right-[120px] z-[5] text-right">
        <div
          className="font-sans font-medium text-[12px] text-white uppercase tracking-[0.10em] transition-all duration-[400ms]"
          style={{
            opacity: labelVisible ? 1 : 0,
            transform: labelVisible ? 'translateY(0)' : 'translateY(6px)',
          }}
        >
          {labelText}
        </div>
        <div className="w-10 h-px bg-hkb-gold mt-2 ml-auto" />
      </div>
    </section>
  );
}
