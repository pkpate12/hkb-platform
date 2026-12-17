const STATS = [
  {
    index: "01",
    value: "$1B+",
    label: "Total Transactions & Active Development",
    description:
      "A multi-asset track record of acquisitions, dispositions, and ground-up development built on disciplined underwriting and operational excellence.",
  },
  {
    index: "02",
    value: "50+",
    label: "Total Properties",
    description:
      "Spanning hospitality, multi-family residential, self-storage, and commercial office sectors.",
  },
  {
    index: "03",
    value: "10+",
    label: "States",
    description:
      "Geographic footprint across the United States, led by dominant market share in the Southeast.",
  },
];

export default function InvestmentStats() {
  return (
    <section className="bg-hkb-black pt-8 lg:pt-10 hkb-section-b">
      <div
        className="relative z-3 border-t border-white/8 bg-[rgba(5,5,5,0.92)] animate-fade-up"
        style={{ animationDelay: "0.5s" }}
      >
        <div className="px-6 md:px-12 lg:px-12 xl:px-[120px]">
          <div className="hkb-tilt-grid flex flex-col lg:flex-row gap-5 lg:gap-6 py-8 lg:py-10">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                data-tilt="6"
                className="hkb-tile flex-1 p-7 lg:p-9"
              >
                <div className="font-display font-bold text-[28px] lg:text-[36px] text-hkb-silver-light mb-1 leading-tight">
                  {stat.value}
                </div>
                <div className="font-sans font-bold text-[12px] text-hkb-white uppercase tracking-widest mb-3">
                  {stat.label}
                </div>
                <p className="font-sans font-normal text-[14px] leading-[1.6] text-hkb-white/60 max-w-80">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
