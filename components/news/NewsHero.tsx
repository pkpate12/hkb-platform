import Image from 'next/image';
import ScrollReveal from '@/components/effects/ScrollReveal';
import { FEATURED_ARTICLE } from '@/constants/news';

export default function NewsHero() {
  return (
    <ScrollReveal>
      <article className="px-4 md:px-20 lg:px-[120px] mb-12 md:mb-20">
        {/* Stacks on mobile/tablet, side-by-side on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] lg:min-h-[480px]">
          {/* Image panel */}
          <div className="relative overflow-hidden h-[260px] md:h-[360px] lg:h-full">
            <Image
              src={FEATURED_ARTICLE.src}
              alt={FEATURED_ARTICLE.alt}
              fill
              priority
              className="object-cover object-center"
            />
            {/* Right-edge gradient fade — desktop only */}
            <div
              className="hidden lg:block absolute inset-y-0 right-0 w-[100px] pointer-events-none z-[1]"
              style={{ background: 'linear-gradient(to left, #050505, transparent)' }}
            />
          </div>

          {/* Content panel */}
          <div className="bg-[#0A0B0F] border border-[rgba(255,255,255,0.06)] lg:border-l-0 px-6 py-8 md:px-8 md:py-10 lg:px-14 lg:py-14 flex flex-col justify-center">
            {/* Badge */}
            <div className="mb-6">
              <span className="font-sans font-bold text-[11px] uppercase tracking-[0.16em] text-hkb-gold border border-hkb-gold px-3 py-1.5">
                Featured
              </span>
            </div>

            {/* Date */}
            <p className="font-sans font-normal text-[12px] text-hkb-text-faded uppercase tracking-[0.10em] mb-4">
              {FEATURED_ARTICLE.date}
            </p>

            {/* Headline */}
            <h2 className="font-display font-bold italic text-[22px] md:text-[24px] lg:text-[26px] leading-[1.3] text-white mb-5">
              {FEATURED_ARTICLE.headline}
            </h2>

            {/* Summary */}
            <p className="font-sans font-normal text-[14px] leading-[1.7] text-hkb-text-body mb-8">
              {FEATURED_ARTICLE.summary}
            </p>

            {/* Read link */}
            <div className="flex items-center gap-3">
              <span className="font-sans font-semibold text-[13px] uppercase tracking-[0.10em] text-white transition-colors duration-300 hover:text-hkb-gold cursor-pointer">
                Read Article
              </span>
              <span className="w-8 h-8 flex items-center justify-center border border-[rgba(255,255,255,0.20)] text-white/60 text-[14px] transition-all duration-300 hover:border-hkb-gold hover:text-hkb-gold">
                +
              </span>
            </div>
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}
