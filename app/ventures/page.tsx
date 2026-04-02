import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/effects/ScrollReveal";

const VERTICALS = [
  {
    title: "Operational Innovation",
    body: "Platforms that streamline efficiency and lower structural costs.",
  },
  {
    title: "Distribution & Demand",
    body: "Technologies that redefine how products and services reach the modern consumer.",
  },
  {
    title: "Transformative Tech",
    body: "Scalable solutions in AI, PropTech, and Travel-Tech that offer a competitive edge.",
  },
];

export default function VenturesPage() {
  return (
    <main className="bg-hkb-black min-h-screen">

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="w-full">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-4 md:px-20 lg:px-[120px] pt-[100px] md:pt-[120px] lg:pt-[140px] pb-16 lg:pb-24">

          {/* Left — Text */}
          <div>
            <p
              className="font-sans font-bold text-[12px] text-hkb-gold uppercase tracking-[0.3em] mb-6 animate-fade-up"
              style={{ animationDelay: "0s" }}
            >
              HKB VENTURES
            </p>

            <h1
              className="font-display font-bold text-[32px] md:text-[48px] lg:text-[60px] text-white leading-[1.12] tracking-[-0.02em] mb-0 animate-fade-up"
              style={{ animationDelay: "0.1s" }}
            >
              Investing in
              <br />
              Transformative Innovation
            </h1>

            <div
              className="w-12 h-[2px] bg-hkb-gold my-8 animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            />

            <p
              className="font-sans text-hkb-text-body text-[16px] md:text-[17px] lg:text-[18px] max-w-md leading-[1.75] mb-10 animate-fade-up"
              style={{ animationDelay: "0.3s" }}
            >
              HKB Ventures is the strategic technology investment arm of HKB
              Group. We identify and partner with high-potential platforms
              across hospitality, travel tech, and other sectors that possess
              the power to transform the global marketplace. By combining growth
              capital with a live operational environment, we offer our partners
              a unique platform to test, refine, and scale emerging technologies.
            </p>

            <div
              className="animate-fade-up"
              style={{ animationDelay: "0.4s" }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center min-h-[44px] px-8 py-3 bg-hkb-gold text-black font-sans font-bold text-[12px] uppercase tracking-[0.15em] transition-colors duration-300 hover:bg-hkb-gold-hover"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Right — Image */}
          <div
            className="relative w-full h-[280px] md:h-[440px] lg:h-[600px] overflow-hidden animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            <Image
              src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=85"
              alt="HKB Ventures — architectural render"
              fill
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-y-0 left-0 w-16 bg-linear-to-r from-hkb-black to-transparent pointer-events-none" />
          </div>

        </div>
      </section>

      {/* ── Verticals ─────────────────────────────────────────────────── */}
      <section className="px-4 md:px-20 lg:px-[120px] pb-[80px] md:pb-[120px] lg:pb-[160px]">

        <ScrollReveal className="mb-12 md:mb-16">
          <p className="font-sans font-bold text-[12px] text-hkb-gold uppercase tracking-[0.2em] mb-5">
            Strategic Verticals
          </p>
          <h2 className="font-display font-bold text-[28px] md:text-[36px] lg:text-[40px] text-white mb-6">
            Our Focus
          </h2>
          <div className="w-12 h-[2px] bg-hkb-gold" />
        </ScrollReveal>

        {/* Single col on mobile/tablet, 3-col on lg+ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-white/10">
          {VERTICALS.map((item, i) => (
            <ScrollReveal
              key={item.title}
              delay={`${i * 0.1}s`}
              className={`p-6 lg:p-10 ${i < VERTICALS.length - 1 ? "lg:border-r border-white/10" : ""} border-b lg:border-b-0 border-white/10`}
            >
              <h3 className="font-display font-bold text-[18px] md:text-[20px] text-hkb-gold mb-5">
                {item.title}
              </h3>
              <p className="font-sans text-[15px] leading-[1.8] text-hkb-text-body">
                {item.body}
              </p>
            </ScrollReveal>
          ))}
        </div>

      </section>
    </main>
  );
}
