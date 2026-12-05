import Link from "next/link";

// LOCAL PREVIEW: shared by Hotel home (app/page.tsx) and Investment home (app/investment/page.tsx).
// Hotel keeps its hospitality CTA; Investment gets the principal-capital CTA.
const COPY = {
  hotel: { headline: "Looking to Partner or Sell?", sub: "Let\u2019s discuss your next hospitality asset.", cta: "Inquire Now" },
  investment: { headline: "Our Capital Goes In First.", sub: "Founder-owned, principal-backed, and aligned on every deal we pursue.", cta: "Speak With a Principal" },
} as const;

export default function ContactHook({ variant = "hotel" }: { variant?: keyof typeof COPY }) {
  const copy = COPY[variant];
  return (
    <section className="hkb-hook-glow relative w-full bg-hkb-bg-elevated px-6 md:px-12 lg:px-12 xl:px-[120px] hkb-band text-center overflow-hidden">
      <h2 className="relative font-display font-bold text-[36px] md:text-[48px] leading-[1.2] tracking-[-0.01em] text-hkb-white mb-5">
        {copy.headline}
      </h2>
      <p className="relative font-sans font-normal text-[18px] md:text-[20px] text-hkb-text-body mb-8">
        {copy.sub}
      </p>
      <Link
        href="/contact"
        className="relative inline-flex items-center justify-center px-14 py-5 font-sans font-bold text-[12px] uppercase tracking-[0.15em] text-hkb-black bg-silver-gradient no-underline transition-all duration-300 hover:opacity-90"
      >
        {copy.cta}
      </Link>
    </section>
  );
}
