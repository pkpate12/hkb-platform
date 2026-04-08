import Image from 'next/image';

const CHARITIES = [
  { name: 'Feeding America', src: '/charity/feeding-america.png' },
  { name: "Charity", src: '/charity/charity.png' },
  { name: 'Yugal Kunj', src: '/charity/yugal-kunj.png' },
];

export default function CharitableSection() {
  return (
    <section className="reveal-in w-full px-4 md:px-12 lg:px-12 xl:px-[120px] py-20 md:py-30 lg:py-40 border-t border-hkb-border-divider">
      <h2 className="font-display font-bold italic text-[32px] leading-[1.4] text-[#F5F5F5] text-center max-w-170 mx-auto mb-18">
        Providing Charitable Support to the Following Organizations
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center justify-items-center max-w-200 mx-auto">
        {CHARITIES.map((charity) => (
          <div
            key={charity.name}
            className="group relative w-full h-section-bottom opacity-80 grayscale transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] cursor-pointer hover:opacity-100 hover:grayscale-0 hover:scale-[1.05]"
          >
            <div className="w-full h-full flex items-center justify-center p-5 border border-hkb-white/8 transition-colors duration-500 group-hover:border-hkb-silver-dark/50">
              <div className="relative w-full h-full">
                <Image
                  src={charity.src}
                  alt={charity.name}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
