import Link from "next/link";

export default function ContactHook() {
  return (
    <section className="hkb-hook-glow relative w-full bg-hkb-bg-elevated px-6 md:px-12 lg:px-12 xl:px-[120px] py-35 text-center overflow-hidden">
      <h2 className="relative font-display font-bold text-[36px] md:text-[48px] leading-[1.2] tracking-[-0.01em] text-hkb-white mb-5">
        Looking to Partner or Sell?
      </h2>
      <p className="relative font-sans font-normal text-[18px] md:text-[20px] text-hkb-text-body mb-12">
        Let&apos;s discuss your next hospitality asset.
      </p>
      <Link
        href="/contact"
        className="relative inline-flex items-center justify-center px-14 py-5 font-sans font-bold text-[12px] uppercase tracking-[0.15em] text-hkb-black bg-silver-gradient no-underline transition-all duration-300 hover:opacity-90"
      >
        Inquire Now
      </Link>
    </section>
  );
}
