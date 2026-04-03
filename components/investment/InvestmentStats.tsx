const STATS = [
  {
    index: "01",
    value: "$1B+",
    label: "Assets Under Management",
    description:
      "A robust multi-asset portfolio built on a foundation of disciplined acquisition and operational excellence.",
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
    value: "8+",
    label: "States",
    description:
      "Geographic footprint across the United States, led by dominant market share in the Southeast.",
  },
];

export default function InvestmentStats() {
  return (
    <section className="bg-[#050505] py-24">
      <div
        className="relative z-[3] border-t border-white/[0.08] bg-[rgba(5,5,5,0.92)] animate-fade-up"
        style={{ animationDelay: "0.5s" }}
      >
        <div className="px-6 md:px-12 lg:px-12 xl:px-[120px]">
          <div className="flex flex-col lg:flex-row">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`py-8 lg:py-10 flex-1 border-white/[0.08] border-b lg:border-b-0 last:border-b-0 ${
                  i !== STATS.length - 1 ? "lg:border-r" : ""
                } ${i !== 0 ? "lg:pl-12" : ""} lg:pr-12 last:lg:pr-0`}
              >
                <div className="font-display font-bold text-[28px] lg:text-[36px] text-hkb-gold mb-1 leading-tight">
                  {stat.value}
                </div>
                <div className="font-sans font-bold text-[12px] text-hkb-white uppercase tracking-[0.1em] mb-3">
                  {stat.label}
                </div>
                <p className="font-sans font-normal text-[14px] leading-[1.6] text-hkb-white/60 max-w-[320px]">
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
