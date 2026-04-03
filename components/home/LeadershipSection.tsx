import Image from "next/image";
import Link from "next/link";

interface Props {
  quote?: string;
  attribution?: string;
  attributionRole?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function LeadershipSection({
  quote = "Our vision for HKB is built on the principle that everyone grows together—our business, our people, and our communities. By uniting data-driven investment strategies with a personal commitment to excellence, we are building a diversified legacy that inspires the next generation of innovators and entrepreneurs",
  attribution = "Hari Bhagat",
  attributionRole = "Founder & CEO",
  ctaLabel = "Meet the Team",
  ctaHref = "/about",
}: Props) {
  return (
    /*
     * reveal-on-scroll — CSS View Timeline, zero JS hydration cost.
     * Replaces the previous <ScrollReveal> wrapper which spawned an
     * IntersectionObserver on mount and added a client-boundary cost.
     */
    <section className="reveal-on-scroll w-full bg-hkb-black grid grid-cols-1 lg:grid-cols-2 min-h-[500px] lg:min-h-[700px]">
      {/* Left: B&W headshot */}
      <div className="leadership-img-col flex items-center justify-center bg-hkb-black h-[500px] lg:h-auto overflow-hidden p-8">
        <div className="relative w-full h-full max-w-[450px] max-h-[550px]">
          <Image
            src="/team/Hari-Bhagat-bw.png"
            alt={`${attribution} — leadership portrait`}
            fill
            decoding="async"
            className="object-contain object-center grayscale contrast-[1.1] transition-[filter] duration-[600ms] hover:grayscale-[80%] hover:contrast-[1.05]"
          />
        </div>
      </div>

      {/* Right: Editorial content */}
      <div className="flex flex-col justify-center px-6 md:px-12 lg:px-20 py-12 lg:py-20 lg:pr-[100px]">
        <p className="font-sans font-bold text-[14px] text-hkb-gold uppercase tracking-[0.20em] mb-12">
          Leadership
        </p>

        {/* Decorative quote mark */}
        <div
          className="font-display text-[80px] leading-[0.5] mb-6"
          style={{ color: "rgba(197, 160, 89, 0.20)" }}
          aria-hidden="true"
        >
          &ldquo;
        </div>

        <blockquote className="font-display font-normal italic text-[28px] md:text-[32px] leading-[1.45] tracking-[-0.01em] text-hkb-white mb-12 max-w-[520px]">
          {quote}
        </blockquote>

        {/* Gold divider */}
        <div className="w-12 h-[2px] bg-hkb-gold mb-7" />

        <div className="font-sans font-bold text-[18px] text-hkb-gold mb-1">
          {attribution}
        </div>
        <div className="font-sans font-normal text-[15px] text-hkb-text-dim mb-10">
          {attributionRole}
        </div>

        <Link
          href={ctaHref}
          className="group inline-flex items-center gap-2.5 font-sans font-semibold text-[14px] text-hkb-white no-underline border-b border-white/30 pb-1 transition-all duration-[350ms] hover:text-hkb-gold hover:border-hkb-gold w-fit"
        >
          {ctaLabel}{" "}
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </section>
  );
}
