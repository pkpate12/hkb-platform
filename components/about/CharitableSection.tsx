import Image from 'next/image';

const CHARITIES = [
  { name: 'Feeding America', src: '/charity/feeding-america.png', href: 'https://www.feedingamerica.org/' },
  { name: 'Jagadguru Kripalu Parishat', src: '/charity/charity.png', href: 'https://www.jkp.org.in/' },
  { name: 'Yugal Kunj', src: '/charity/yugal-kunj.png', href: 'https://yugalkunj.org/' },
];

export default function CharitableSection() {
  return (
    <section className="reveal-in w-full px-4 md:px-12 lg:px-12 xl:px-[120px] py-20 md:py-30 lg:py-40 border-t border-hkb-border-divider">
      <h2 className="font-display font-bold italic text-[32px] leading-[1.4] text-[#F5F5F5] text-center max-w-170 mx-auto mb-18">
        Providing Charitable Support to the Following Organizations
      </h2>

      <div className="hkb-tilt-grid grid grid-cols-1 md:grid-cols-3 gap-10 items-center justify-items-center max-w-200 mx-auto">
        {CHARITIES.map((charity) => (
          <a
            key={charity.name}
            href={charity.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${charity.name} — official website (opens in a new tab)`}
            title={`${charity.name} — opens in a new tab`}
            data-tilt="8"
            className="hkb-tile hkb-tile--light group relative flex flex-col w-full h-[184px] cursor-pointer no-underline"
          >
            <div className="w-full flex-1 min-h-0 flex items-center justify-center px-6 pt-5 pb-2 grayscale-[60%] transition-all duration-500 group-hover:grayscale-0">
              <div className="hkb-z2 relative w-full h-full">
                <Image
                  src={charity.src}
                  alt={charity.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 260px"
                  className="object-contain"
                />
              </div>
            </div>
            <span className="hkb-z1 block pb-3 text-center font-sans font-bold text-[10px] uppercase tracking-[0.14em] text-[#0E2745]/70 transition-colors duration-300 group-hover:text-[#CD181F]">
              {new URL(charity.href).hostname.replace(/^www\./, '')} ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
