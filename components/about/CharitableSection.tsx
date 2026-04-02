import ScrollReveal from '@/components/effects/ScrollReveal';

const CHARITIES = [
  'American Red Cross',
  'Habitat for Humanity',
  'United Way',
  'AHLA Foundation',
  "St. Jude Children's",
];

export default function CharitableSection() {
  return (
    <ScrollReveal>
      <section className="w-full px-4 md:px-20 lg:px-[120px] py-[80px] md:py-[120px] lg:py-[160px] border-t border-hkb-border-divider">
        <h2 className="font-display font-bold italic text-[32px] leading-[1.4] text-white text-center max-w-[680px] mx-auto mb-[72px]">
          <span className="italic">
            Providing Charitable Support to the Following Organizations
          </span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10 items-center justify-items-center">
          {CHARITIES.map((name) => (
            <div
              key={name}
              className="group w-full h-[100px] opacity-40 grayscale transition-all duration-[450ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] cursor-pointer hover:opacity-100 hover:grayscale-0"
            >
              <div className="w-full h-full flex items-center justify-center p-5 border border-white/[0.08] font-sans font-bold text-[13px] text-hkb-text-muted uppercase tracking-[0.08em] text-center transition-all duration-[450ms] group-hover:border-hkb-gold/30 group-hover:text-white">
                {name}
              </div>
            </div>
          ))}
        </div>
      </section>
    </ScrollReveal>
  );
}
