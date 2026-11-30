import Link from "next/link";

const SECTORS = [
  {
    index: "01",
    title: "Hospitality",
    description:
      "A fully integrated platform for hospitality investment, management, and development — spanning 50+ branded properties across the Southeast United States.",
    cta: "View Hospitality Platform",
    href: "/portfolio",
  },
  {
    index: "02",
    title: "Residential",
    description:
      "Value-add acquisition and professional management of single-family and multi-family residential assets positioned in high-growth suburban and urban markets.",
    cta: "View Residential Assets",
    href: "/portfolio",
  },
  {
    index: "03",
    title: "Commercial",
    description:
      "Value-add investment and management of premium office, healthcare, and self-storage assets in strategically positioned corridors with demonstrable growth potential.",
    cta: "Review Commercial Assets",
    href: "/portfolio",
  },
] as const;

export default function CoreSectors() {
  return (
    <section
      className="w-full bg-hkb-black px-6 md:px-12 lg:px-12 xl:px-[120px] py-20 md:py-30 lg:py-40"
      style={{ contain: "layout paint style" }}
    >
      {/* Section header */}
      <div className="reveal-on-scroll mb-12 lg:mb-16">
        <p className="font-sans font-bold text-[12px] text-hkb-silver-light uppercase tracking-[0.20em] mb-5">
          Our Ecosystem
        </p>
        <h2 className="font-display font-bold text-[32px] md:text-[40px] lg:text-[48px] leading-[1.15] tracking-[-0.01em] text-hkb-white">
          Core Investment Sectors
        </h2>
      </div>

      {/* Rows */}
      <div>
        {SECTORS.map((sector, i) => (
          <div key={sector.index}>
            {/* ── Desktop row (lg+) ──────────────────────────────────── */}
            {/*
             * .ecosystem-row — CSS class from globals.css.
             * Adds the 3px gold left-border that scaleY-reveals on hover
             * via ::before pseudo-element. No JS required.
             */}
            <Link
              href={sector.href}
              data-tilt="3"
              className={`hkb-tile mb-5 ecosystem-row hidden lg:grid items-center h-row-height px-10 bg-transparent no-underline transition-colors duration-450 border-t border-[#1F2937] hover:bg-[#0A111F] group ${
                i === SECTORS.length - 1 ? "border-b border-[#1F2937]" : ""
              }`}
              style={{ gridTemplateColumns: "100px 1.3fr 2fr auto" }}
            >
              {/* Col 1: Index + Sub-label */}
              <div className="flex flex-col justify-center">
                <span className="font-display font-bold text-[30px] leading-none text-hkb-white/60 transition-colors duration-400 group-hover:text-hkb-silver-dark">
                  {sector.index}
                </span>
                
              </div>

              {/* Col 2: Title */}
              <h3 className="font-display font-bold text-[28px] leading-[1.1] tracking-[-0.01em] text-hkb-white pr-8">
                {sector.title}
              </h3>

              {/* Col 3: Description */}
              <p className="font-sans font-normal text-[15px] leading-[1.65] text-hkb-text-body max-w-120 transition-colors duration-400 group-hover:text-hkb-white/80 pr-8">
                {sector.description}
              </p>

              {/* Col 4: CTA */}
              <span className="font-sans font-bold text-[11px] uppercase tracking-[0.12em] text-hkb-white/30 whitespace-nowrap transition-colors duration-400 group-hover:text-hkb-silver-light flex items-center gap-2">
                {sector.cta}
                <span className="inline-flex items-center justify-center w-6 h-6 border border-current text-[12px] font-normal shrink-0">
                  +
                </span>
              </span>
            </Link>

            {/* ── Mobile card ────────────────────────────────────────── */}
            <div
              className={`hkb-tile lg:hidden flex flex-col gap-3 p-6 mb-4 ${
                i === SECTORS.length - 1 ? "border-b border-[#1F2937]" : ""
              }`}
            >
              <div className="flex items-baseline gap-3 mb-1">
                <span className="font-display font-bold text-[22px] text-hkb-silver-dark">
                  {sector.index}
                </span>
                
              </div>
              <h3 className="font-display font-bold text-[26px] md:text-[30px] leading-[1.2] text-hkb-white">
                {sector.title}
              </h3>
              <p className="font-sans font-normal text-[14px] leading-[1.65] text-hkb-text-body">
                {sector.description}
              </p>
              <Link
                href={sector.href}
                className="inline-flex items-center gap-2 font-sans font-bold text-[11px] uppercase tracking-widest text-hkb-white/40 no-underline mt-2 min-h-11 w-fit hover:text-hkb-silver-light transition-colors duration-300"
              >
                {sector.cta}
                <span className="inline-flex items-center justify-center w-6 h-6 border border-white/25 text-[12px] font-normal">
                  +
                </span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
