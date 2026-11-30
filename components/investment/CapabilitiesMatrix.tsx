const CAPABILITIES = [
  {
    title: "Acquisitions &\nUnderwriting",
    eyebrow: "01",
    items: [
      "Value-add hotel & mixed-use acquisitions",
      "Disciplined underwriting with operator insight",
      "Off-market deal sourcing across Southeast US",
      "Full-cycle hold periods from 3 to 10+ years",
    ],
    stat: { value: "50+", label: "Acquisitions Closed" },
  },
  {
    title: "Asset\nManagement",
    eyebrow: "02",
    items: [
      "Active revenue management & yield optimization",
      "Brand compliance across 6+ hotel families",
      "CapEx planning & renovation oversight",
      "Operating expense benchmarking vs. comp set",
    ],
    stat: { value: "3,500+", label: "Rooms Under Management" },
  },
  {
    title: "Capital &\nDebt Markets",
    eyebrow: "03",
    items: [
      "Senior debt, mezzanine, and bridge structuring",
      "LP equity placement with institutional partners",
      "Portfolio-level refinance execution",
      "CMBS, agency, and balance-sheet lending access",
    ],
    stat: { value: "$1B+", label: "Total Transactions & Active Development" },
  },
] as const;

export default function CapabilitiesMatrix() {
  return (
    <section
      className="reveal-on-scroll w-full bg-hkb-black px-6 md:px-12 lg:px-12 xl:px-[120px] py-20 md:py-section-bottom lg:py-30"
      style={{ contain: "layout paint style" }}
    >
      {/* Section header */}
      <div className="mb-14 lg:mb-20">
        <p className="font-sans font-bold text-[11px] text-hkb-silver-light uppercase tracking-[0.25em] mb-4">
          Our Capabilities
        </p>
        <h2 className="font-display font-bold text-[28px] md:text-[38px] lg:text-[48px] leading-[1.15] tracking-[-0.01em] text-hkb-white max-w-150">
          A Full-Spectrum Investment Platform
        </h2>
      </div>

      {/* 3-column matrix — vertical dividers between cols only, no outer borders */}
      <div className="grid grid-cols-1 lg:grid-cols-3">
        {CAPABILITIES.map((cap, i) => (
          <div
            key={cap.eyebrow}
            className={`py-10 lg:py-0 lg:px-12 first:lg:pl-0 last:lg:pr-0 ${
              i !== 0
                ? "lg:border-l border-t lg:border-t-0 border-[#1F2937]"
                : ""
            }`}
          >
            {/* Index */}
            <span
              className="font-display font-bold text-[48px] leading-none block mb-6"
              style={{ color: "rgba(209, 213, 219, 0.12)" }}
              aria-hidden="true"
            >
              {cap.eyebrow}
            </span>

            {/* Title */}
            <h3 className="font-display font-bold italic text-[24px] md:text-[26px] leading-tight text-hkb-white mb-6 whitespace-pre-line">
              {cap.title}
            </h3>

            {/* Fact sheet items — no hover lifts, purely informational */}
            <ul className="flex flex-col gap-3 mb-10 list-none p-0">
              {cap.items.map((item) => (
                <li
                  key={item}
                  className="font-sans font-normal text-[14px] leading-[1.6] text-hkb-text-body flex items-start gap-3"
                >
                  <span
                    className="shrink-0 w-1 h-1 rounded-full bg-blue-accent mt-2.25"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            {/* Stat callout */}
            <div className="pt-8 border-t border-white/8">
              <p className="font-display font-bold text-[32px] text-hkb-silver-light leading-tight mb-1">
                {cap.stat.value}
              </p>
              <p className="font-sans text-[11px] text-hkb-white/40 uppercase tracking-[0.12em]">
                {cap.stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
