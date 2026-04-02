import ScrollReveal from '@/components/effects/ScrollReveal';
import { BRAND_CATEGORIES } from '@/constants/properties';

export default function BrandGrid() {
  return (
    <ScrollReveal>
      <section className="w-full px-4 md:px-20 lg:px-[120px] py-[80px] md:py-[120px] lg:py-[160px]">
        {BRAND_CATEGORIES.map((cat, catIdx) => (
          <div key={cat.title}>
            {/* Category row — stacks on mobile/tablet, side-by-side on desktop */}
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 lg:gap-20 items-start">
              {/* Header */}
              <div className="lg:sticky lg:top-[120px]">
                <h2 className="font-display font-bold italic text-[26px] md:text-[30px] lg:text-[32px] leading-[1.3] text-white mb-4">
                  {cat.title}
                </h2>
                <p className="font-sans font-normal text-[14px] tracking-[0.04em] mb-6" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  {cat.count}
                </p>
                <div className="w-12 h-px" style={{ background: 'rgba(255,255,255,0.15)' }} />
              </div>

              {/* Logo grid — 2 cols on mobile, 3 on tablet, 4 on desktop */}
              <div
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px"
                style={{ background: 'rgba(255,255,255,0.04)' }}
              >
                {cat.brands.map((brand) => (
                  <div
                    key={brand}
                    className="group flex items-center justify-center h-[80px] md:h-[100px] bg-hkb-black px-4 py-4 cursor-pointer transition-colors duration-[450ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:bg-hkb-bg-hover"
                  >
                    <span className="font-sans font-semibold text-[11px] md:text-[13px] uppercase tracking-[0.10em] text-center transition-colors duration-[400ms] text-hkb-text-faded group-hover:text-white">
                      {brand}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Section divider — not after last item */}
            {catIdx < BRAND_CATEGORIES.length - 1 && (
              <div className="w-full h-px bg-hkb-border-divider my-[60px] md:my-[80px] lg:my-[100px]" />
            )}
          </div>
        ))}
      </section>
    </ScrollReveal>
  );
}
