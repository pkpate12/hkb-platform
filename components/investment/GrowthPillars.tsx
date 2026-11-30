import Link from "next/link";

const PILLARS = [
  {
    index: "01",
    subLabel: "Investment",
    title: "HKB Capital",
    description:
      "The investment and capital strategy arm of the firm, responsible for acquisitions, structured investments, asset-backed lending, and strategic minority stakes. Every deployment of capital is designed to strengthen the core real estate platform through a philosophy of rigorous, risk-adjusted returns.",
    cta: "Learn More",
    href: "/capital",
  },
  {
    index: "02",
    subLabel: "Management",
    title: "HKB Ventures",
    description:
      "A strategic vehicle for selective investments in travel-tech and related sectors that structurally improve the economics of hospitality. By focusing on innovation in distribution and demand generation, HKB Ventures drives sustained value and operational efficiency across the entire HKB ecosystem.",
    cta: "Learn More",
    href: "/ventures",
  },
] as const;

export default function GrowthPillars() {
  return (
    <section
      className="w-full bg-hkb-black px-6 md:px-12 lg:px-12 xl:px-[120px] pb-20 md:pb-30 lg:pb-40"
      style={{ contain: "layout paint style" }}
    >
      {/* Top border + section header */}
      <div className="border-t border-[#1F2937] pt-20 md:pt-30 lg:pt-40">
        <div className="reveal-on-scroll mb-12 lg:mb-16">
          <h2 className="font-display font-bold text-[32px] md:text-[40px] lg:text-[48px] leading-[1.15] tracking-[-0.01em] text-hkb-white">
            Strategic Growth Pillars
          </h2>
        </div>

        {/* Rows */}
        <div>
          {PILLARS.map((pillar, i) => (
            <div key={pillar.index}>
              {/* ── Desktop row (lg+) ──────────────────────────────── */}
              <Link
                href={pillar.href}
                data-tilt="3"
              className={`hkb-tile mb-5 ecosystem-row hidden lg:grid items-center min-h-row-height py-10 px-10 bg-transparent no-underline transition-colors duration-450 border-t border-[#1F2937] hover:bg-[#0A111F] group ${
                  i === PILLARS.length - 1 ? "border-b border-[#1F2937]" : ""
                }`}
                style={{ gridTemplateColumns: "100px 1.3fr 2fr auto" }}
              >
                {/* Col 1: Index + Sub-label */}
                <div className="flex flex-col justify-center self-start pt-1">
                  <span className="font-display font-bold text-[30px] leading-none text-hkb-white/30 transition-colors duration-400 group-hover:text-hkb-silver-dark">
                    {pillar.index}
                  </span>
                  <span className="font-sans font-bold text-[10px] uppercase tracking-[0.14em] text-hkb-white/25 mt-1.5 transition-colors duration-400 group-hover:text-hkb-silver-dark">
                    {pillar.subLabel}
                  </span>
                </div>

                {/* Col 2: Title */}
                <h3 className="font-display font-bold text-[28px] leading-[1.1] tracking-[-0.01em] text-hkb-white pr-8 self-start pt-1">
                  {pillar.title}
                </h3>

                {/* Col 3: Description — longer copy, no height cap needed */}
                <p className="font-sans font-normal text-[15px] leading-[1.75] text-hkb-text-body max-w-120 transition-colors duration-400 group-hover:text-hkb-white/80 pr-8">
                  {pillar.description}
                </p>

                {/* Col 4: CTA */}
                <span className="font-sans font-bold text-[11px] uppercase tracking-[0.12em] text-hkb-white/30 whitespace-nowrap transition-colors duration-400 group-hover:text-hkb-silver-light flex items-center gap-2 self-start pt-1">
                  {pillar.cta}
                  <span className="inline-flex items-center justify-center w-6 h-6 border border-current text-[12px] font-normal shrink-0">
                    +
                  </span>
                </span>
              </Link>

              {/* ── Mobile card ──────────────────────────────────────── */}
              <div
                className={`hkb-tile lg:hidden flex flex-col gap-3 p-6 mb-4 ${
                  i === PILLARS.length - 1 ? "border-b border-[#1F2937]" : ""
                }`}
              >
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="font-display font-bold text-[22px] text-hkb-silver-dark">
                    {pillar.index}
                  </span>
                  <span className="font-sans font-bold text-[10px] uppercase tracking-[0.14em] text-hkb-white/25">
                    {pillar.subLabel}
                  </span>
                </div>
                <h3 className="font-display font-bold text-[26px] md:text-[30px] leading-[1.2] text-hkb-white">
                  {pillar.title}
                </h3>
                <p className="font-sans font-normal text-[14px] leading-[1.75] text-hkb-text-body">
                  {pillar.description}
                </p>
                <Link
                  href={pillar.href}
                  className="inline-flex items-center gap-2 font-sans font-bold text-[11px] uppercase tracking-widest text-hkb-white/40 no-underline mt-2 min-h-11 w-fit hover:text-hkb-silver-light transition-colors duration-300"
                >
                  {pillar.cta}
                  <span className="inline-flex items-center justify-center w-6 h-6 border border-white/25 text-[12px] font-normal">
                    +
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
