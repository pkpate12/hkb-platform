export default function AboutHero() {
  return (
      <section className="reveal-in relative w-full px-4 md:px-12 lg:px-12 xl:px-[120px] hkb-page-top hkb-section-b">
        {/* Vision / Mission grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Vertical divider — desktop only, no collision risk since it's non-flow */}
          <div
            className="hidden lg:block absolute top-[var(--hkb-page-top)] bottom-[var(--hkb-section)] left-1/2 w-px pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, transparent, #1F2937 20%, #1F2937 80%, transparent)",
            }}
            aria-hidden="true"
          />

          {/* Left — Vision */}
          <div className="animate-fade-up" style={{ animationDelay: "0.6s" }}>
            <p className="font-sans font-bold text-[13px] text-hkb-silver-light uppercase tracking-[0.20em] mb-6 md:mb-8">
              Vision
            </p>
            <div className="w-12 h-0.5 bg-blue-accent mb-6 md:mb-8" />
            <h1 className="font-display font-medium text-[20px] md:text-[24px] lg:text-[28px] leading-[1.4] tracking-[-0.01em] text-hkb-white">
              To build a premier real estate investment and operating platform that compounds long-term value through conviction, innovation, and disciplined execution—elevating every guest, partner, and community we serve.
            </h1>
          </div>

          {/* Right — Mission */}
          <div className="animate-fade-up" style={{ animationDelay: "1.0s" }}>
            <p className="font-sans font-bold text-[13px] text-hkb-silver-light uppercase tracking-[0.20em] mb-6 md:mb-8">
              Mission
            </p>
            <div className="w-12 h-0.5 bg-blue-accent mb-6 md:mb-8" />
            <p className="font-sans font-normal text-lg md:text-[1.15rem] leading-relaxed text-white/90 mb-5">
              HKB is an owner-operator built on principal capital, hands-on execution, and long-term conviction. We buy right, reposition with discipline, and manage every property like our own—because it is.
            </p>
            <p className="font-sans font-normal text-lg md:text-[1.15rem] leading-relaxed text-white/90">
              From select-service hotels to adaptive reuse and commercial real estate, we focus on durable cash flow, operational excellence, and assets built to last.
            </p>
          </div>
        </div>
      </section>
  );
}
