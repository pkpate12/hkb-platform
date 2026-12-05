import BrandLogoTile from '@/components/portfolio/BrandLogoTile';
import { BRAND_CATEGORIES } from '@/constants/properties';
import { isBrandTileConverted, isBrandTileSold, type BrandStatusHotel } from '@/lib/brand-sold';

export default function HospitalityContent({ hotels }: { hotels: readonly BrandStatusHotel[] }) {
  return (
    <div>
      {/* View hotel portfolio link */}
      <div className="mb-10 md:mb-14">
        <a
          href="/portfolio?domain=hotel"
          className="relative z-10 inline-flex items-center gap-2 font-sans font-medium text-[12px] uppercase tracking-[0.15em] text-hkb-white/50 no-underline transition-colors duration-300 hover:text-hkb-white"
        >
          View Full Hotel Portfolio →
        </a>
      </div>

      {BRAND_CATEGORIES.map((cat, catIdx) => (
        <div key={cat.title}>
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 lg:gap-20 items-start">

            {/* Category header */}
            <div className="lg:self-start">
              <h3 className="font-display font-bold italic text-[26px] md:text-[30px] lg:text-[32px] leading-[1.3] text-hkb-white mb-4">
                {cat.title}
              </h3>
              <p className="font-sans font-normal text-[14px] tracking-[0.04em] mb-6" style={{ color: 'rgba(255,255,255,0.35)' }}>
                {cat.count}
              </p>
              <div className="w-12 h-px" style={{ background: 'rgba(255,255,255,0.15)' }} />
            </div>

            {/* Logo grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
              {cat.brands.map((brand) => (
                <BrandLogoTile
                  key={brand.name}
                  name={brand.name}
                  src={brand.src}
                  sold={isBrandTileSold(brand.name, hotels)}
                  converted={isBrandTileConverted(brand.name)}
                  className="group relative aspect-square bg-white transition-[transform,box-shadow] duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.35)]"
                />
              ))}
            </div>

          </div>

          {catIdx < BRAND_CATEGORIES.length - 1 && (
            <div className="w-full h-px bg-hkb-border-divider my-15 md:my-20" />
          )}
        </div>
      ))}
    </div>
  );
}
