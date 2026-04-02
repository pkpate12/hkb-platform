'use client';

import { useState, useRef } from 'react';
import ScrollReveal from '@/components/effects/ScrollReveal';
import { MAP_DOTS, MAP_FILTERS, MAP_STATS, type MapCategory, type MapDot } from '@/constants/properties';

interface TooltipState {
  visible: boolean;
  dot: MapDot | null;
  x: number;
  y: number;
}

export default function InteractiveMap() {
  const [activeFilter, setActiveFilter] = useState<MapCategory>('all');
  const [tooltip, setTooltip] = useState<TooltipState>({ visible: false, dot: null, x: 0, y: 0 });
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleDotEnter = (e: React.MouseEvent<HTMLButtonElement>, dot: MapDot) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setTooltip({ visible: true, dot, x, y });
  };

  const handleDotLeave = () => setTooltip({ visible: false, dot: null, x: 0, y: 0 });

  return (
    <ScrollReveal>
      <section className="w-full pt-[80px] md:pt-[120px] lg:pt-[160px] pb-[80px] md:pb-[120px] lg:pb-[160px] border-t border-hkb-border-divider">

        {/* Header — stacks on mobile, side-by-side on desktop */}
        <div className="px-4 md:px-20 lg:px-[120px] mb-10 md:mb-16 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 lg:gap-0">
          <div>
            <p className="font-sans font-bold text-[14px] text-hkb-gold uppercase tracking-[0.20em] mb-4">
              National Presence
            </p>
            <h2 className="font-display font-bold italic text-[26px] md:text-[30px] lg:text-[32px] leading-[1.3] text-white">
              HKB Property Map
            </h2>
          </div>
          <div className="flex gap-8 lg:gap-12">
            {MAP_STATS.map((stat) => (
              <div key={stat.label} className="text-left lg:text-right">
                <p className="font-display font-bold text-[22px] md:text-[28px] text-hkb-gold mb-1">{stat.value}</p>
                <p className="font-sans font-normal text-[12px] text-hkb-text-faded uppercase tracking-[0.06em]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile / tablet filter bar — horizontal, above map */}
        <div className="lg:hidden px-4 md:px-20 mb-6">
          <div className="flex gap-0 overflow-x-auto scrollbar-none border-b border-hkb-border-divider">
            {MAP_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`relative font-sans font-bold text-[11px] uppercase tracking-[0.16em] px-4 py-3.5 min-h-[44px] border-none bg-transparent cursor-pointer transition-colors duration-[350ms] whitespace-nowrap ${
                    isActive ? 'text-white' : 'text-hkb-text-ghost hover:text-white/65'
                  }`}
                >
                  {filter.label}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-hkb-gold origin-left transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Map + Desktop filter layout */}
        <div className="relative flex">
          {/* Map canvas */}
          <div
            ref={canvasRef}
            className="flex-1 relative h-[360px] md:h-[480px] lg:h-[600px] overflow-hidden bg-hkb-black"
          >
            {/* USA SVG */}
            <svg
              viewBox="0 0 960 600"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
              aria-hidden="true"
            >
              {[
                'M160,450 L200,430 L220,460 L180,480 Z',
                'M230,380 L280,370 L290,420 L240,430 Z',
                'M650,340 L720,330 L740,380 L730,420 L670,400 Z',
                'M600,280 L660,270 L680,320 L640,330 Z',
                'M580,240 L640,230 L660,270 L600,280 Z',
                'M560,200 L620,190 L640,230 L580,240 Z',
                'M550,160 L610,150 L620,190 L560,200 Z',
                'M580,120 L630,115 L640,150 L590,155 Z',
                'M600,80 L650,75 L660,110 L610,115 Z',
                'M630,50 L680,45 L690,80 L640,85 Z',
                'M660,30 L720,25 L730,60 L670,65 Z',
                'M400,200 L460,190 L470,230 L410,240 Z',
                'M300,320 L360,310 L370,350 L310,360 Z',
                'M80,120 L140,110 L160,160 L100,170 Z',
                'M80,170 L140,160 L160,220 L100,230 Z',
                'M180,140 L240,130 L260,180 L200,190 Z',
                'M280,120 L340,110 L360,160 L300,170 Z',
                'M350,170 L410,160 L420,200 L360,210 Z',
                'M380,100 L440,90 L450,130 L390,140 Z',
                'M440,70 L500,60 L510,100 L450,110 Z',
                'M500,50 L560,40 L570,80 L510,90 Z',
                'M300,60 L360,50 L370,90 L310,100 Z',
                'M200,60 L260,50 L270,90 L210,100 Z',
                'M100,40 L160,30 L170,70 L110,80 Z',
              ].map((d, i) => (
                <path
                  key={i}
                  d={d}
                  fill="#111418"
                  stroke="#1A1E24"
                  strokeWidth="0.5"
                  className="transition-[fill] duration-300 hover:fill-[#171C22]"
                />
              ))}
            </svg>

            {/* Glow clusters */}
            {[
              { width: 200, height: 200, top: '46.7%', left: '64.6%' },
              { width: 160, height: 160, top: '10%',   left: '62.5%' },
              { width: 140, height: 140, top: '18.3%', left: '6.3%'  },
            ].map((glow, i) => (
              <div
                key={i}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[1]"
                style={{
                  top: glow.top,
                  left: glow.left,
                  width: glow.width,
                  height: glow.height,
                  borderRadius: '50%',
                  background: 'radial-gradient(ellipse, rgba(197,160,89,0.12) 0%, rgba(197,160,89,0.04) 40%, transparent 70%)',
                }}
              />
            ))}

            {/* Property dots */}
            {MAP_DOTS.map((dot) => {
              const isVisible = activeFilter === 'all' || dot.category === activeFilter;
              return (
                <button
                  key={dot.id}
                  aria-label={`${dot.name}, ${dot.location}`}
                  onMouseEnter={(e) => handleDotEnter(e, dot)}
                  onMouseLeave={handleDotLeave}
                  className="absolute z-[3] w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-hkb-gold cursor-pointer border-none p-0 transition-all duration-[350ms] hover:scale-[1.5] hover:bg-hkb-gold-hover"
                  style={{
                    top: `${dot.top}%`,
                    left: `${dot.left}%`,
                    opacity: isVisible ? 1 : 0,
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                >
                  {/* Pulse ring */}
                  <span
                    className="absolute -inset-1 rounded-full pointer-events-none"
                    style={{
                      background: 'rgba(197,160,89,0.25)',
                      animation: isVisible ? 'dotPulse 3s ease-in-out infinite' : 'none',
                    }}
                  />
                </button>
              );
            })}

            {/* Tooltip */}
            {tooltip.visible && tooltip.dot && (
              <div
                className="absolute z-10 bg-hkb-bg-card border border-hkb-gold/30 px-[18px] py-[14px] pointer-events-none min-w-[200px]"
                style={{
                  left: Math.min(tooltip.x + 16, (canvasRef.current?.offsetWidth ?? 960) - 230),
                  top: Math.max(tooltip.y - 80, 8),
                }}
              >
                <p className="font-display font-bold text-[16px] text-white mb-1">
                  {tooltip.dot.name}
                </p>
                <p className="font-sans font-normal text-[12px] text-hkb-text-body uppercase tracking-[0.06em] mb-2">
                  {tooltip.dot.location}
                </p>
                <p className="font-sans font-semibold text-[12px] text-hkb-gold">
                  {tooltip.dot.rooms} Rooms
                </p>
              </div>
            )}
          </div>

          {/* Vertical filter menu — desktop only */}
          <div className="hidden lg:flex w-[200px] flex-col justify-center gap-0 py-10 pr-8">
            {MAP_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`relative font-sans font-bold text-[12px] uppercase tracking-[0.20em] py-4 border-none bg-none text-right whitespace-nowrap transition-colors duration-[350ms] cursor-pointer ${
                    isActive
                      ? 'text-hkb-gold'
                      : 'text-hkb-text-ghost hover:text-white/65'
                  }`}
                >
                  {filter.label}
                  {/* Active indicator bar */}
                  {isActive && (
                    <span className="absolute right-[-16px] top-1/2 -translate-y-1/2 w-[3px] h-5 bg-hkb-gold" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

      </section>
    </ScrollReveal>
  );
}
