import ScrollReveal from '@/components/effects/ScrollReveal';

export default function NewsletterStrip() {
  return (
    <ScrollReveal>
      <div className="px-4 md:px-20 lg:px-[120px] mb-[80px] md:mb-[120px] lg:mb-[160px]">
        <div
          className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-12 px-6 md:px-10 lg:px-20 py-10 lg:py-[72px] border border-[rgba(255,255,255,0.06)]"
          style={{ background: '#0A0B0F' }}
        >
          {/* Text */}
          <div>
            <h3 className="font-display font-bold italic text-[24px] md:text-[28px] text-white mb-2">
              Stay Informed.
            </h3>
            <p className="font-sans font-normal text-[15px] text-hkb-text-body">
              Subscribe to receive HKB&apos;s quarterly investor letter and deal announcements.
            </p>
          </div>

          {/* Form — full width on mobile, fixed width on desktop */}
          <form className="flex w-full lg:w-auto lg:flex-shrink-0" action="#">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 lg:w-[300px] px-5 py-4 font-sans text-[14px] text-white bg-transparent border border-hkb-border-divider border-r-0 outline-none placeholder:text-hkb-text-whisper focus:border-hkb-gold transition-colors duration-[350ms]"
            />
            <button
              type="submit"
              className="px-6 lg:px-8 py-4 font-sans font-bold text-[13px] uppercase tracking-[0.08em] text-black bg-hkb-gold border border-hkb-gold transition-all duration-[350ms] hover:bg-hkb-gold-hover hover:border-hkb-gold-hover cursor-pointer whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </ScrollReveal>
  );
}
