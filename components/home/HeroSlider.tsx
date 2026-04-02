"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const SLIDES = [
  {
    property: "HYATT PLACE | ATLANTA, GA",
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=85",
    alt: "Hyatt Place — Atlanta, GA",
  },
  {
    property: "MARRIOTT COURTYARD | NASHVILLE, TN",
    src: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=85",
    alt: "Marriott Courtyard — Nashville, TN",
  },
  {
    property: "HILTON GARDEN INN | AUSTIN, TX",
    src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1600&q=85",
    alt: "Hilton Garden Inn — Austin, TX",
  },
  {
    property: "HAMPTON INN | CHARLOTTE, NC",
    src: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1600&q=85",
    alt: "Hampton Inn — Charlotte, NC",
  },
];

const STATS = [
  {
    number: "$1B",
    label: "ASSETS UNDER MANAGEMENT",
    description:
      "A disciplined investment track record built on over a decade of institutional expertise and growth.",
  },
  {
    number: "50+",
    label: "HOSPITALITY PROPERTIES",
    description:
      "A robust portfolio with a primary focus on high-growth markets across the Southeast United States.",
  },
  {
    number: "4500+",
    label: "GUEST ROOMS",
    description:
      "Expertly managed across the Choice, Wyndham, Hyatt, IHG, Best Western, and Radisson families.",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [labelText, setLabelText] = useState(SLIDES[0].property);
  const [labelVisible, setLabelVisible] = useState(true);

  /*
   * OPTIMIZATION 1 — Deferred slide rendering.
   * Only slide 0 is in the DOM on initial mount. Slides 1-3 are injected after
   * two rAF frames, which guarantees the first paint has already committed.
   * This eliminates the burst of image-decode work that blocks the main thread
   * for ~2 seconds after mount.
   */
  const [deferredReady, setDeferredReady] = useState(false);
  useEffect(() => {
    let raf: number;
    raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => setDeferredReady(true));
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  /*
   * OPTIMIZATION 2 — Visibility-aware auto-advance.
   * The setInterval fires unconditionally, but state transitions (and the
   * resulting React re-render + CSS transition) are skipped when the hero is
   * scrolled out of view. This prevents the slider from compositing new layers
   * while the user is reading lower sections, eliminating the jank-on-scroll-up
   * caused by a transition that just started below the fold.
   */
  const sectionRef = useRef<HTMLElement>(null);
  const isVisibleRef = useRef(true);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { isVisibleRef.current = entry.isIntersecting; },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      if (index === current) return;
      setLabelVisible(false);
      setTimeout(() => {
        setCurrent(index);
        setLabelText(SLIDES[index].property);
        setLabelVisible(true);
      }, 350);
    },
    [current],
  );

  useEffect(() => {
    const timer = setInterval(() => {
      if (isVisibleRef.current) {
        goToSlide((current + 1) % SLIDES.length);
      }
    }, 5000);
    return () => clearInterval(timer);
  }, [current, goToSlide]);

  return (
    /*
     * OPTIMIZATION 3 — CSS paint containment.
     * contain: layout paint style isolates this section as a self-contained
     * paint/layout context. Slide transitions no longer trigger layout
     * recalculations or paint invalidations for the rest of the document.
     */
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex flex-col bg-hkb-black overflow-hidden"
      style={{ contain: "layout paint style" }}
    >
      {/* ── Background slides ─────────────────────────────────────────── */}
      <div className="absolute inset-0">
        {SLIDES.map((slide, i) => {
          // Gate non-first slides behind deferred flag
          if (i !== 0 && !deferredReady) return null;

          return (
            <div
              key={slide.src}
              className="absolute inset-0 transition-opacity duration-[1400ms] [transition-timing-function:cubic-bezier(0.25,0.46,0.45,0.94)]"
              style={{
                opacity: i === current ? 1 : 0,
                /*
                 * OPTIMIZATION 4 — Pre-promote slide layers to the GPU.
                 * will-change: opacity tells the compositor to promote this
                 * element to its own layer before the first transition fires.
                 * Without this, the browser lazily promotes on first transition,
                 * causing a one-frame stutter ("layer promotion jank").
                 */
                willChange: "opacity",
              }}
            >
              {/*
               * OPTIMIZATION 5 — Stable <Image> nodes across transitions.
               *
               * BEFORE: both the Ken Burns wrapper div AND the <Image> had
               * unstable key props (key changes on every slide change). This
               * forced React to unmount + remount the <Image> element on
               * every transition, which triggers a new image-decode task on
               * the main thread even when served from cache.
               *
               * FIX: no key prop on either element. CSS natively restarts
               * the kenBurns animation when 'animate-ken-burns' is removed
               * (slide goes inactive) and re-added (slide becomes active again).
               * The <Image> node is preserved for the lifetime of the component.
               */}
              <div
                className={`absolute inset-0${i === current ? " animate-ken-burns" : ""}`}
                style={{
                  /*
                   * OPTIMIZATION 6 — Targeted will-change: transform.
                   * Only the active slide's Ken Burns wrapper is hinted as
                   * transform-animated. Idle slides use 'auto' so the browser
                   * can reclaim GPU memory for those layers between transitions.
                   */
                  willChange: i === current ? "transform" : "auto",
                }}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>

              {/*
               * OPTIMIZATION 7 — Remove mix-blend-mode: multiply.
               * The previous overlay used bg-hkb-black + opacity-45 +
               * mix-blend-multiply. blend-mode forces a software compositing
               * pass on every frame — the GPU cannot handle the blend
               * independently and must read back the underlying pixels.
               * A direct rgba background achieves the same visual result
               * and is composited entirely on the GPU.
               */}
              <div className="absolute inset-0 bg-[rgba(5,5,5,0.45)] z-[1]" />
            </div>
          );
        })}
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-[2] hkb-hero-gradient pointer-events-none" />

      {/* ── Hero content ──────────────────────────────────────────────── */}
      <div className="relative z-[3] flex-1 min-h-[440px] flex flex-col justify-center px-6 md:px-12 lg:px-[120px] pt-[90px] md:pt-[110px] lg:pt-[120px] pb-14 lg:pb-16">

        <div
          className="w-12 h-[2px] bg-hkb-gold mb-6 lg:mb-8 animate-line-reveal origin-left"
          style={{ animationDelay: "0.6s" }}
        />
        <h1
          className="font-display font-bold text-[36px] md:text-[52px] lg:text-[64px] leading-[1.12] tracking-[-0.02em] text-white max-w-[720px] mb-5 lg:mb-7 animate-fade-up"
          style={{ animationDelay: "0.8s" }}
        >
          A Fully Integrated Hospitality Investment &amp; Management Company
        </h1>
        <p
          className="font-sans font-normal text-[16px] md:text-[18px] lg:text-[20px] leading-[1.65] text-hkb-text-body max-w-[600px] mb-8 lg:mb-12 animate-fade-up"
          style={{ animationDelay: "1.1s" }}
        >
          HKB is dedicated to growing property value through the art of
          hospitality. With a diverse portfolio of over 4,500 rooms across the
          United States, we unite high industry standards with proven technology,
          strategic investments and a personal touch to create exceptional
          experiences for our guests and durable returns for our stakeholders.
        </p>
        <div
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center animate-fade-up"
          style={{ animationDelay: "1.4s" }}
        >
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center min-h-[44px] px-7 lg:px-9 py-3 lg:py-4 font-sans font-medium text-[14px] lg:text-[15px] tracking-[0.02em] text-black bg-hkb-gold border border-hkb-gold transition-all duration-[350ms] hover:bg-hkb-gold-hover hover:border-hkb-gold-hover hover:-translate-y-0.5 hover:shadow-gold-hover"
          >
            Explore Our Portfolio
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center min-h-[44px] px-7 lg:px-9 py-3 lg:py-4 font-sans font-medium text-[14px] lg:text-[15px] tracking-[0.02em] text-white bg-transparent border border-white transition-all duration-[350ms] hover:bg-white/[0.08] hover:-translate-y-0.5 hover:shadow-white-hover"
          >
            Partner With Us
          </Link>
        </div>

        {/* Slider indicators */}
        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5 items-center animate-fade-up"
          style={{ animationDelay: "2s" }}
        >
          {SLIDES.map((_, i) => (
            <button
              key={i}
              aria-label={`Slide ${i + 1}`}
              onClick={() => goToSlide(i)}
              className={`h-[3px] border-none cursor-pointer transition-all duration-[400ms] [transition-timing-function:cubic-bezier(0.25,0.46,0.45,0.94)] ${
                i === current
                  ? "w-10 bg-white"
                  : "w-7 bg-white/30 hover:bg-white/55"
              }`}
            />
          ))}
        </div>

        {/* Property label */}
        <div
          className="hidden lg:block absolute right-0 bottom-6 text-right transition-all duration-[400ms]"
          style={{
            opacity: labelVisible ? 1 : 0,
            transform: labelVisible ? "translateY(0)" : "translateY(6px)",
          }}
        >
          <div className="font-sans font-medium text-[14px] text-white uppercase tracking-[0.10em] whitespace-nowrap">
            {labelText}
          </div>
          <div className="w-10 h-[1px] bg-hkb-gold mt-2 ml-auto" />
        </div>

      </div>

      {/* ── Stats bar ─────────────────────────────────────────────────── */}
      {/*
       * OPTIMIZATION 8 — Remove backdrop-blur.
       * backdrop-blur requires the browser to rasterize everything behind
       * the element, apply a Gaussian blur, then composite the result.
       * On a full-width bar sitting over 4 animated slides, this means
       * a full-viewport software render pass on every frame.
       * The bar already sits inside the hero section (dark background),
       * so a high-opacity solid bg is visually indistinguishable at this
       * contrast level while being entirely GPU-composited.
       */}
      <div
        className="relative z-[3] border-t border-white/[0.08] bg-[rgba(5,5,5,0.92)] animate-fade-up"
        style={{ animationDelay: "1.9s" }}
      >
        <div className="px-6 md:px-12 lg:px-[120px]">
          <div className="flex flex-col lg:flex-row">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`py-8 lg:py-10 flex-1 border-white/[0.08] border-b lg:border-b-0 last:border-b-0 ${
                  i !== STATS.length - 1 ? "lg:border-r" : ""
                } ${i !== 0 ? "lg:pl-12" : ""} lg:pr-12 last:lg:pr-0`}
              >
                <div className="font-display font-bold text-[28px] lg:text-[36px] text-hkb-gold mb-1 leading-tight">
                  {stat.number}
                </div>
                <div className="font-sans font-bold text-[12px] text-white uppercase tracking-[0.1em] mb-3">
                  {stat.label}
                </div>
                <p className="font-sans font-normal text-[14px] leading-[1.6] text-white/60 max-w-[320px]">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
