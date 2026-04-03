'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { CAROUSEL_SLIDES } from '@/constants/carousel-slides';

const INTERVAL = 6000;

export default function PortfolioHero() {
  const [current, setCurrent] = useState(0);
  const [labelText, setLabelText] = useState<string>(CAROUSEL_SLIDES[0].label);
  const [labelVisible, setLabelVisible] = useState(true);

  /*
   * Deferred slide rendering.
   * Only slide 0 is in the DOM on initial render. The remaining slides are
   * injected after a 350ms setTimeout, which pushes the re-render past the
   * ~280ms Evaluate Script + hydration window. The previous double-rAF approach
   * fired at ~33ms, competing directly with React's hydration reconciler and
   * causing the "stuck on load" symptom.
   */
  const [deferredReady, setDeferredReady] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setDeferredReady(true), 350);
    return () => clearTimeout(id);
  }, []);

  /*
   * GPU texture flush via render-tree eviction.
   * `prev` tracks the slide that just left the active position. It stays in
   * the render tree long enough for the 1200ms opacity cross-fade to complete,
   * then gets evicted (set to null). All other slides are returned as `null`
   * from the map — they are completely absent from the render tree, freeing
   * both the decoded image bitmap in RAM and any GPU compositor texture that
   * the browser may have allocated for the layer.
   *
   * Without this, all three slides remain in the DOM at opacity:0 indefinitely,
   * holding rasterized GPU textures even though they are invisible. On devices
   * with limited VRAM this stalls the compositor and contributes to frame drops.
   */
  const [prev, setPrev] = useState<number | null>(null);
  const prevTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (prevTimerRef.current !== null) clearTimeout(prevTimerRef.current);
  }, []);

  /*
   * Visibility-aware auto-advance — skip transitions while off-screen to
   * avoid compositing new layers while the user is scrolled elsewhere.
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

  const goTo = useCallback(
    (index: number) => {
      const next = (index + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length;
      if (next === current) return;
      setLabelVisible(false);
      // Hold the outgoing slide in the render tree for the duration of the
      // cross-fade (1200ms) plus the 350ms label-fade head start = 1550ms.
      // A 50ms buffer gives the transition time to fully resolve before eviction.
      setPrev(current);
      if (prevTimerRef.current !== null) clearTimeout(prevTimerRef.current);
      prevTimerRef.current = setTimeout(() => setPrev(null), 1600);
      setTimeout(() => {
        setCurrent(next);
        setLabelText(CAROUSEL_SLIDES[next].label);
        setLabelVisible(true);
      }, 350);
    },
    [current],
  );

  /*
   * Gate auto-advance behind deferredReady so the interval never competes
   * with the initial render / image-decode burst.
   */
  useEffect(() => {
    if (!deferredReady) return;
    const t = setInterval(() => {
      if (isVisibleRef.current) goTo(current + 1);
    }, INTERVAL);
    return () => clearInterval(t);
  }, [current, goTo, deferredReady]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[560px] md:h-[700px] lg:h-[800px] overflow-hidden bg-hkb-black"
      style={{ contain: 'layout paint style' }}
    >
      {/* Slides */}
      {CAROUSEL_SLIDES.map((slide, i) => {
        // Pre-hydration: only slide 0 is in the DOM.
        if (!deferredReady && i !== 0) return null;
        // Post-hydration: only the active slide and the outgoing slide (prev)
        // are rendered. Every other slide is evicted from the render tree,
        // releasing its GPU texture and decoded image bitmap.
        if (deferredReady && i !== current && i !== prev) return null;

        return (
          <div
            key={slide.src}
            className="absolute inset-0 transition-opacity duration-[1200ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
            style={{
              opacity: i === current ? 1 : 0,
              /*
               * Scoped will-change: only the active slide holds a compositor
               * layer. Idle slides release GPU memory between transitions.
               */
              willChange: i === current ? 'opacity' : 'auto',
              /*
               * Inactive slides are visually hidden (opacity 0) but without
               * pointerEvents: 'none' they still intercept scroll/touch events,
               * causing the browser to hit-test through stacked absolute layers
               * on every frame — a known source of scroll jank.
               */
              pointerEvents: i === current ? 'auto' : 'none',
            }}
            aria-hidden={i !== current}
          >
            {/*
             * NO key prop on the ken burns wrapper. The previous code used
             *   key={i === current ? `kb-active-${i}` : `kb-idle-${i}`}
             * which changed on every slide transition, forcing React to
             * unmount + remount the wrapper AND the <Image> inside it on
             * every advance. This triggered a fresh image-decode task on the
             * main thread even when the image was already in cache.
             *
             * CSS natively restarts the kenBurns animation when
             * 'animate-ken-burns' is removed and re-added, so no key is needed.
             */}
            <div
              className={`absolute inset-0${i === current ? ' animate-ken-burns' : ''}`}
              style={{ willChange: i === current ? 'transform' : 'auto' }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={i === 0}
                decoding={i === 0 ? 'sync' : 'async'}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>

            {/* 55% dark overlay */}
            <div className="absolute inset-0 bg-[rgba(5,5,5,0.55)] z-[1]" />
          </div>
        );
      })}

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[300px] z-[2] pointer-events-none"
        style={{ background: 'linear-gradient(to top, #050505 0%, transparent 100%)' }}
      />

      {/* Center headline */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[4] text-center pointer-events-none w-full px-4 md:px-12 lg:px-12 xl:px-[120px]">
        <p
          className="font-sans font-bold text-[13px] md:text-[14px] text-hkb-gold uppercase tracking-[0.20em] mb-4 md:mb-5 animate-fade-up"
          style={{ animationDelay: "0.6s" }}
        >
          Our Portfolio
        </p>
        <h1
          className="font-display font-bold italic text-[30px] md:text-[44px] lg:text-[56px] leading-[1.15] tracking-[-0.01em] text-hkb-white animate-fade-up"
          style={{ animationDelay: "0.8s" }}
        >
          Curated Properties.
          <br />
          Proven Performance.
        </h1>
      </div>

      {/* Left arrow */}
      <button
        onClick={() => goTo(current - 1)}
        aria-label="Previous slide"
        className="absolute top-1/2 left-3 md:left-10 -translate-y-1/2 z-[5] w-11 h-11 md:w-14 md:h-14 flex items-center justify-center bg-transparent border border-white/20 text-hkb-white/60 text-[18px] md:text-[20px] transition-all duration-[350ms] hover:border-white/50 hover:text-hkb-white hover:bg-white/5"
      >
        ←
      </button>

      {/* Right arrow */}
      <button
        onClick={() => goTo(current + 1)}
        aria-label="Next slide"
        className="absolute top-1/2 right-3 md:right-10 -translate-y-1/2 z-[5] w-11 h-11 md:w-14 md:h-14 flex items-center justify-center bg-transparent border border-white/20 text-hkb-white/60 text-[18px] md:text-[20px] transition-all duration-[350ms] hover:border-white/50 hover:text-hkb-white hover:bg-white/5"
      >
        →
      </button>

      {/* Dash indicators */}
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

      {/* Property label */}
      <div className="hidden md:block absolute bottom-8 md:bottom-12 right-12 lg:right-12 xl:right-[120px] z-[5] text-right">
        <div
          className="font-sans font-medium text-[12px] text-hkb-white uppercase tracking-[0.10em] transition-all duration-[400ms]"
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
