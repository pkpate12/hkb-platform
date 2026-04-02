import ScrollReveal from '@/components/effects/ScrollReveal';

export default function AboutHero() {
  return (
    <ScrollReveal>
      <section className="relative w-full px-4 md:px-20 lg:px-[120px] pt-[140px] md:pt-[180px] lg:pt-[200px] pb-[80px] md:pb-[120px] lg:pb-[160px]">

        {/* Vision / Mission grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Vertical divider — desktop only, no collision risk since it's non-flow */}
          <div
            className="hidden lg:block absolute top-[220px] bottom-[160px] left-1/2 w-px pointer-events-none"
            style={{
              background: 'linear-gradient(to bottom, transparent, #1F2937 20%, #1F2937 80%, transparent)',
            }}
            aria-hidden="true"
          />

          {/* Left — Vision */}
          <div>
            <p className="font-sans font-bold text-[13px] text-hkb-gold uppercase tracking-[0.20em] mb-6 md:mb-8">
              Vision
            </p>
            <div className="w-12 h-0.5 bg-hkb-gold mb-6 md:mb-8" />
            <h1 className="font-display font-bold text-[26px] md:text-[34px] lg:text-[42px] leading-[1.25] tracking-[-0.01em] text-white">
              To be the most trusted institutional-grade hospitality platform in the United States.
            </h1>
          </div>

          {/* Right — Mission */}
          <div>
            <p className="font-sans font-bold text-[13px] text-hkb-gold uppercase tracking-[0.20em] mb-6 md:mb-8">
              Mission
            </p>
            <div className="w-12 h-0.5 bg-hkb-gold mb-6 md:mb-8" />
            <p className="font-sans font-normal text-[16px] md:text-[17px] lg:text-[18px] leading-[1.75] text-hkb-text-body mb-5">
              We acquire, develop, and manage hospitality assets with operational precision and a
              long-term value creation mindset. Our vertically integrated platform aligns the
              interests of investors, operators, and communities — delivering institutional-quality
              results across every asset class we touch.
            </p>
            <p className="font-sans font-normal text-[16px] md:text-[17px] lg:text-[18px] leading-[1.75] text-hkb-text-body">
              From select-service to luxury resorts, we bring the same rigor to a 120-key Hyatt
              Place as we do to a 400-room beachfront property. Discipline, transparency, and
              performance are not aspirations — they are standards.
            </p>
          </div>

        </div>
      </section>
    </ScrollReveal>
  );
}
