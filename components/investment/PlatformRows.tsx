import Link from "next/link";

/*
 * Static constant — Server Component data, zero client-side hydration cost.
 * All 5 rows are known at build time.
 */
const PLATFORMS = [
  {
    index: "01",
    title: "HKB Capital",
    description:
      "A direct lending and private equity platform deploying senior debt, mezzanine, and LP equity across select-service and full-service hospitality assets.",
    href: "/capital",
  },
  {
    index: "02",
    title: "HKB Ventures",
    description:
      "An early-stage investment arm focused on PropTech, Travel-Tech, and operational-efficiency platforms that create structural competitive advantages.",
    href: "/ventures",
  },
  {
    index: "03",
    title: "HKB Hotels",
    description:
      "The operational core — managing 4,500+ guest rooms across Choice, Wyndham, Hyatt, IHG, and Best Western families with a focus on NOI maximization.",
    href: "/portfolio",
  },
  {
    index: "04",
    title: "HKB Development",
    description:
      "A ground-up construction and renovation arm executing strategic CapEx programs, PIPs, and new-build projects across the Southeast United States.",
    href: "#",
  },
  {
    index: "05",
    title: "HKB Commercial",
    description:
      "Retail, mixed-use, and office assets positioned in high-growth corridors — managed with the same institutional rigor applied to the hospitality portfolio.",
    href: "/portfolio",
  },
] as const;

export default function PlatformRows() {
  return (
    <section
      className="w-full bg-hkb-black px-6 md:px-12 lg:px-12 xl:px-[120px] pt-0 pb-[80px] lg:pb-[120px]"
      style={{ contain: "layout paint style" }}
    >
      {/* Section header */}
      <div className="reveal-on-scroll mb-12 lg:mb-16">
        <p className="font-sans font-bold text-[11px] text-hkb-gold uppercase tracking-[0.25em] mb-4">
          The Ecosystem
        </p>
        <h2 className="font-display font-bold text-[28px] md:text-[38px] lg:text-[48px] leading-[1.15] tracking-[-0.01em] text-hkb-white">
          Five Integrated Platforms
        </h2>
      </div>

      {/* Rows */}
      <div>
        {PLATFORMS.map((platform, i) => (
          <div key={platform.index}>
            {/* ── Desktop row (lg+) ──────────────────────────────── */}
            <div
              className={`ecosystem-row hidden lg:grid items-center h-[180px] px-10 bg-transparent transition-colors duration-[450ms] border-t border-[#1F2937] group cursor-pointer hover:bg-[#0A111F] ${
                i === PLATFORMS.length - 1 ? "border-b border-[#1F2937]" : ""
              }`}
              style={{ gridTemplateColumns: "80px 1fr 2fr auto" }}
            >
              {/* Index */}
              <span className="font-display font-bold text-[28px] text-hkb-white/20 transition-colors duration-[400ms] group-hover:text-hkb-gold/50">
                {platform.index}
              </span>

              {/* Title */}
              <h3 className="font-display font-bold text-[28px] leading-[1.1] tracking-[-0.01em] text-hkb-white pr-8">
                {platform.title}
              </h3>

              {/* Description */}
              <p className="font-sans font-normal text-[15px] leading-[1.65] text-hkb-text-body max-w-[480px] transition-colors duration-[400ms] group-hover:text-hkb-white/80 pr-8">
                {platform.description}
              </p>

              {/* CTA */}
              <Link
                href={platform.href}
                className="font-sans font-bold text-[11px] uppercase tracking-[0.12em] text-hkb-white/30 no-underline whitespace-nowrap transition-colors duration-[400ms] group-hover:text-hkb-gold flex items-center gap-2 min-h-[44px]"
              >
                View Platform
                <span className="inline-flex items-center justify-center w-6 h-6 border border-current text-[12px] font-normal">
                  +
                </span>
              </Link>
            </div>

            {/* ── Mobile / tablet card ────────────────────────────── */}
            <div
              className={`lg:hidden flex flex-col gap-3 py-8 border-t border-[#1F2937] ${
                i === PLATFORMS.length - 1 ? "border-b border-[#1F2937]" : ""
              }`}
            >
              <span className="font-display font-bold text-[20px] text-hkb-gold/30">
                {platform.index}
              </span>
              <h3 className="font-display font-bold text-[26px] md:text-[30px] leading-[1.2] text-hkb-white">
                {platform.title}
              </h3>
              <p className="font-sans font-normal text-[15px] leading-[1.65] text-hkb-text-body">
                {platform.description}
              </p>
              <Link
                href={platform.href}
                className="inline-flex items-center gap-2 font-sans font-bold text-[11px] uppercase tracking-[0.10em] text-hkb-white no-underline mt-2 min-h-[44px] w-fit hover:text-hkb-gold transition-colors duration-300"
              >
                View Platform
                <span className="inline-flex items-center justify-center w-6 h-6 border border-white/25 text-[14px] font-normal">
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
