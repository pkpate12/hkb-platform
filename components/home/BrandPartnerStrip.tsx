// LOCAL PREVIEW — monochrome brand-partner strip under the Hotel hero.
// Official vector logos (Wikimedia Commons SVGs, tight-cropped) rendered white via a static CSS filter.
// Heights are optically balanced: h = K / sqrt(aspect) so every mark carries the same visual weight.
const BRANDS: { name: string; file: string; aspect: number }[] = [
  { name: "Marriott", file: "marriott", aspect: 3.02 },
  { name: "Hilton", file: "hilton", aspect: 2.61 },
  { name: "Hyatt", file: "hyatt", aspect: 3.89 },
  { name: "IHG Hotels & Resorts", file: "ihg", aspect: 5.6 },
  { name: "Wyndham Hotels & Resorts", file: "wyndham", aspect: 4.21 },
  { name: "Choice Hotels", file: "choice", aspect: 3.74 },
  { name: "Best Western Hotels & Resorts", file: "best-western", aspect: 4.66 },
  { name: "Radisson Hotels", file: "radisson", aspect: 3.9 },
];

export default function BrandPartnerStrip() {
  return (
    <section aria-label="Hotel brand partners" className="w-full bg-hkb-black border-b border-white/8">
      <div className="px-6 md:px-12 xl:px-[120px] py-12 md:py-14">
        <p className="font-sans font-bold text-[11px] uppercase tracking-[0.24em] text-hkb-silver-light/70 text-center mb-8 md:mb-10">
          Proud Franchise Partners
        </p>
        <ul className="list-none m-0 p-0 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-9 md:gap-y-11 items-center max-w-[1000px] mx-auto">
          {BRANDS.map((b) => (
            <li key={b.file} className="flex items-center justify-center h-12 md:h-14">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/brands/partners/${b.file}.svg`}
                alt={b.name}
                loading="lazy"
                decoding="async"
                className="hkb-brand-logo block w-auto max-w-full"
                style={{ ["--logo-h" as string]: `${(78 / Math.sqrt(b.aspect)).toFixed(1)}px` }}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
