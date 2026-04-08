import Image from 'next/image';
import { BRAND_CATEGORIES } from '@/constants/properties';

export default function BrandGrid() {
  return (
    <section className="reveal-in w-full px-4 md:px-12 lg:px-12 xl:px-[120px] pt-20 md:pt-30 lg:pt-40 pb-20 md:pb-30 lg:pb-40">

      {/* ── Section label ────────────────────────────────────────────────── */}
      <p className="font-sans font-bold text-[14px] text-hkb-gold uppercase tracking-[0.20em] mb-10 md:mb-14">
        Our Managed Portfolio
      </p>

      {/* ── Hospitality header — mirrors PropertySection style ────────────── */}
      <div className="flex items-start justify-between gap-6 lg:gap-10 mb-10 md:mb-14 pb-8 md:pb-10 border-b border-hkb-white/[0.12]">
        <div className="flex items-start gap-6 lg:gap-10">
          <span
            className="font-display font-bold text-[48px] md:text-[60px] lg:text-[72px] leading-none shrink-0"
            style={{ color: 'rgba(197, 160, 89, 0.70)' }}
            aria-hidden="true"
          >
            01
          </span>
          <div className="pt-3">
            <p className="font-sans font-bold text-[14px] text-hkb-gold uppercase tracking-[0.25em] mb-3">
              Hospitality
            </p>
            <h2 className="font-display font-bold italic text-[32px] leading-[1.3] text-[#F5F5F5]">
              Hospitality Portfolio
            </h2>
            <p className="font-sans font-normal text-[16px] leading-[1.6] text-hkb-text-body mt-3 max-w-125">
              A diversified collection of select-service and full-service hotel assets across high-traffic transit and business corridors.
            </p>
          </div>
        </div>
        <a
          href="https://hkbhotelgroup.com/portfolio"
          className="shrink-0 self-center inline-flex items-center gap-3 px-8 py-3 font-sans font-medium text-[11px] uppercase tracking-[0.15em] border border-white/20 text-hkb-white no-underline transition-all duration-300 hover:border-hkb-gold hover:text-hkb-gold"
        >
          View Hotel Portfolio →
        </a>
      </div>

      {/* ── Brand logo categories ─────────────────────────────────────────── */}
      {BRAND_CATEGORIES.map((cat, catIdx) => (
        <div key={cat.title}>
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 lg:gap-20 items-start">

            {/* Category header */}
            <div className="lg:self-start">
              <h3 className="font-display font-bold italic text-[26px] md:text-[30px] lg:text-[32px] leading-[1.3] text-[#F5F5F5] mb-4">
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
                <div
                  key={brand.name}
                  className="group relative aspect-square bg-white p-5 transition-[transform,box-shadow] duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.35)]"
                >
                  <Image
                    src={brand.src}
                    alt={`${brand.name} logo`}
                    fill
                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 160px"
                    className="object-contain p-5 transition-opacity duration-400 group-hover:opacity-80"
                  />
                </div>
              ))}
            </div>

          </div>

          {catIdx < BRAND_CATEGORIES.length - 1 && (
            <div className="w-full h-px bg-hkb-border-divider my-15 md:my-20 lg:my-section-bottom" />
          )}
        </div>
      ))}

    </section>
  );
}
