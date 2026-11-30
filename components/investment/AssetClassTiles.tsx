// LOCAL PREVIEW — 4-tile asset-class breakdown (Investment home). Copy is high-level by design:
// no per-class dollar figures, no unclosed LOI/PSA targets, no entity names.
import Link from "next/link";

// Deep-link targets = PortfolioAccordion section ids on Investment /portfolio (hospitality | residential | commercial).
// Self-storage (400 Carpenter Dr, sold 2026) lives in the Commercial section, so Self-Storage / Land → commercial.
const CLASSES = [
  { index: "01", title: "Hospitality", href: "/portfolio?section=hospitality", body: "Our foundation: branded select-service, full-service, and economy hotels across the Southeast and Midwest, operated in-house by HKB Hotel Group." },
  { index: "02", title: "Multifamily / Adaptive Reuse", href: "/portfolio?section=residential", body: "Ground-up and value-add residential communities, plus the repositioning of underused buildings into modern places to live." },
  { index: "03", title: "Historic & Commercial", href: "/portfolio?section=commercial", body: "Class A office and landmark properties in Atlanta’s core, stewarded for long-term value — including The Castle in Midtown." },
  { index: "04", title: "Self-Storage / Land", href: "/portfolio?section=commercial", body: "Development-ready land and self-storage, pursued with a disciplined build-to-exit approach." },
];

export default function AssetClassTiles() {
  return (
    <section className="bg-hkb-black px-6 md:px-12 xl:px-[120px] pb-20 lg:pb-28">
      <div className="mb-10 lg:mb-14 max-w-180">
        <p className="font-sans font-bold text-[11px] text-hkb-silver-light uppercase tracking-[0.25em] mb-4">Asset Classes</p>
        <h2 className="font-display font-bold text-[30px] md:text-[40px] leading-[1.15] text-hkb-white mb-4">One Platform, Four Disciplines</h2>
        <p className="font-sans text-[16px] leading-[1.7] text-hkb-text-body">
          $1B+ in total transactions and active development and $800M AUM, built across four complementary asset classes.
        </p>
      </div>
      <div className="hkb-tilt-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {CLASSES.map((c) => (
          <Link
            key={c.title}
            href={c.href}
            data-tilt="6"
            aria-label={`${c.title} — view portfolio`}
            className="hkb-tile group p-8 lg:p-9 min-h-[240px] flex flex-col no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B75F2]"
          >
            <span className="font-display font-bold text-[30px] leading-none text-hkb-white/25 mb-6">{c.index}</span>
            <h3 className="font-display font-bold text-[22px] leading-[1.25] text-hkb-white mb-4">{c.title}</h3>
            <p className="font-sans text-[14px] leading-[1.65] text-hkb-white/60 m-0 mb-8">{c.body}</p>
            <span className="mt-auto inline-flex items-center gap-2 font-sans font-bold text-[11px] uppercase tracking-[0.18em] text-hkb-silver-light/70 transition-colors duration-300 group-hover:text-hkb-white">
              View Portfolio
              <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
