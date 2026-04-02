import Link from "next/link";
import ScrollReveal from "@/components/effects/ScrollReveal";

const PILLARS = [
  {
    index: "01",
    title: "Real Estate Investment",
    description:
      "We invest in and manage high-quality hospitality assets, focusing on repositioning underperforming properties to realize their full potential and deliver lasting, long-term growth.",
  },
  {
    index: "02",
    title: "Hospitality Management",
    description:
      "For our hotels, we provide day-to-day operational excellence, revenue strategy, and asset management that outperforms market trends.",
  },
  {
    index: "03",
    title: "Development",
    description:
      "Our integrated construction and remodeling arm drives value through strategic CapEx, property renovations, and comprehensive project management.",
  },
  {
    index: "04",
    title: "Commercial Planning",
    description:
      "Utilizing innovative proprietary intelligence, we deliver enhanced guest experiences and measurable performance lift for HKB-owned assets.",
  },
];

const STAGGER_DELAYS = ["0.05s", "0.12s", "0.19s", "0.26s", "0.33s"];

export default function EcosystemSection() {
  return (
    <section className="w-full bg-hkb-black pt-[80px] md:pt-[100px] lg:pt-[120px] pb-[80px] lg:pb-[100px]">
      {/* Header */}
      <ScrollReveal className="max-w-[1200px] mx-auto mb-12 lg:mb-16 px-6 md:px-12 lg:px-0">
        <h2 className="font-display font-bold text-[32px] md:text-[40px] lg:text-[48px] leading-[1.15] tracking-[-0.01em] text-white">
          Our Ecosystem
        </h2>
      </ScrollReveal>

      {/* Rows */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-0">
        {PILLARS.map((pillar, i) => (
          <ScrollReveal key={pillar.index} delay={STAGGER_DELAYS[i]}>
            {/* Desktop row: Simplified 3-column grid without sublabels */}
            <div
              className={`ecosystem-row hidden lg:grid items-center h-[160px] px-10 bg-transparent cursor-pointer transition-colors duration-[450ms] border-t border-hkb-border-divider hover:bg-hkb-bg-hover group ${
                i === PILLARS.length - 1
                  ? "border-b border-hkb-border-divider"
                  : ""
              }`}
              style={{ gridTemplateColumns: "100px 1.2fr 2.8fr" }}
            >
              {/* Column 1: Index */}
              <span className="font-display font-bold text-[32px] text-hkb-text-faded transition-colors duration-[400ms] group-hover:text-hkb-gold/60">
                {pillar.index}
              </span>

              {/* Column 2: Title - Larger and more prominent without the sublabel overhead */}
              <div className="flex items-center pr-8">
                <h3 className="font-display font-bold text-[36px] leading-[1.1] tracking-[-0.01em] text-white">
                  {pillar.title}
                </h3>
              </div>

              {/* Column 3: Description - Maximized width for better readability */}
              <div className="flex items-center">
                <p className="font-sans font-normal text-[17px] leading-[1.7] text-hkb-text-body transition-colors duration-[400ms] group-hover:text-white/90">
                  {pillar.description}
                </p>
              </div>
            </div>

            {/* Mobile / tablet card */}
            <div
              className={`lg:hidden flex flex-col gap-2 py-8 border-t border-hkb-border-divider ${
                i === PILLARS.length - 1
                  ? "border-b border-hkb-border-divider"
                  : ""
              }`}
            >
              <span className="font-display font-bold text-[22px] text-hkb-gold/40 mb-1">
                {pillar.index}
              </span>
              <h3 className="font-display font-bold text-[26px] md:text-[30px] leading-[1.2] text-white mb-2">
                {pillar.title}
              </h3>
              <p className="font-sans font-normal text-[16px] leading-[1.6] text-hkb-text-body mb-4">
                {pillar.description}
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 font-sans font-bold text-[12px] text-white uppercase tracking-[0.08em] no-underline w-fit min-h-[44px]"
              >
                Learn More{" "}
                <span className="inline-flex items-center justify-center w-6 h-6 border border-white/25 text-[14px] font-normal">
                  +
                </span>
              </Link>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
