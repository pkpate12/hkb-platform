import Image from "next/image";
import Link from "next/link";

export default function InvestmentHero() {
  return (
    <section className="relative w-full h-[90vh] min-h-150 overflow-hidden">
      {/* Background image */}
      <Image
        src="/portfolio/park-central.jpg"
        alt="Park Central — HKB Investment Group"
        fill
        priority
        fetchPriority="high"
        decoding="async"
        sizes="100vw"
        className="object-cover object-center animate-ken-burns"
      />

      {/* Directional scrim — left-to-right for text legibility */}
      <div
        className="absolute inset-0 z-1"
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.10) 100%)",
        }}
      />

      {/* Bottom fade into the stats section below */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 z-[1] pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #050505)",
        }}
      />

      {/* Content column */}
      <div className="relative z-[2] h-full flex items-center px-6 md:px-12 lg:px-12 xl:px-[120px]">
        <div className="max-w-[620px]">
          {/* Gold rule */}
          <div
            className="w-10 h-[2px] bg-hkb-gold mb-8 animate-line-reveal origin-left"
            style={{ animationDelay: "0.6s" }}
          />

          {/* Headline */}
          <h1
            className="font-display font-bold  text-[32px] md:text-[48px] lg:text-[58px] leading-[1.1] tracking-[-0.02em] text-[#F5F5F5] mb-7 animate-fade-up"
            style={{ animationDelay: "0.8s" }}
          >
            A Trusted Leader in Strategic Real Estate Investment.
          </h1>

          {/* Body */}
          <p
            className="font-sans font-normal text-lg leading-relaxed text-[#F5F5F5]/75 mb-10 animate-fade-up"
            style={{ animationDelay: "1.1s" }}
          >
            HKB Investment Group is a vertically integrated owner, developer,
            and operator of high-performance real estate assets. Since 2016, we
            have leveraged our foundation in hospitality to build a diversified
            $1B+ portfolio spanning residential, commercial, and healthcare
            sectors — uniting institutional discipline with an entrepreneurial
            mindset to deliver lasting value.
          </p>

          {/* CTA */}
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 font-sans font-semibold text-[13px] uppercase tracking-[0.14em] bg-hkb-gold text-[#050505] px-8 py-4 no-underline transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(197,160,89,0.4)] animate-fade-up"
            style={{ animationDelay: "1.4s" }}
          >
            Explore Our Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
