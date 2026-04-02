import Link from 'next/link';
import ScrollReveal from '@/components/effects/ScrollReveal';

export default function ContactHook() {
  return (
    <ScrollReveal>
      <section className="hkb-hook-glow relative w-full bg-hkb-bg-elevated px-[120px] py-[140px] text-center overflow-hidden">
        <h2 className="relative font-display font-bold text-[48px] leading-[1.2] tracking-[-0.01em] text-white mb-5">
          Looking to Partner or Sell?
        </h2>
        <p className="relative font-sans font-normal text-[20px] text-hkb-text-body mb-12">
          Let&apos;s discuss your next hospitality asset.
        </p>
        <Link
          href="/contact"
          className="relative inline-flex items-center justify-center px-14 py-5 font-sans font-semibold text-[16px] tracking-[0.04em] text-black bg-hkb-gold border border-hkb-gold no-underline transition-all duration-[400ms] [transition-timing-function:cubic-bezier(0.25,0.46,0.45,0.94)] hover:bg-hkb-gold-hover hover:border-hkb-gold-hover hover:-translate-y-[3px] hover:shadow-gold-large"
        >
          Inquire Now
        </Link>
      </section>
    </ScrollReveal>
  );
}
