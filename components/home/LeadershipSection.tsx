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
  quote = "Our vision for HKB is built on the principle that everyone grows together—our business, our people, and our communities. By uniting data-driven investment strategies with a personal commitment to excellence, we are building a diversified legacy that inspires the next generation of innovators and entrepreneurs.",
  attribution = "Hari Bhagat",
  attributionRole = "Founder & CEO",
  ctaLabel = "Meet the Team",
  ctaHref = "/about",
}: Props) {
  return (
    <section className="reveal-on-scroll w-full bg-hkb-black grid grid-cols-1 lg:grid-cols-2">
      {/* Left: B&W headshot */}
      <div className="leadership-img-col flex items-center justify-center bg-hkb-black h-105 lg:h-130 overflow-hidden p-8">
        <div className="relative w-full h-full max-w-112.5 max-h-137.5">
          <Image
            src="/team/Hari-Bhagat-bw.png"
            alt={`${attribution} — leadership portrait`}
            fill
            decoding="async"
            sizes="(max-width: 1024px) 100vw, 450px"
            className="object-contain object-center grayscale contrast-[1.1] transition-[filter] duration-600 hover:grayscale-80 hover:contrast-[1.05]"
          />
        </div>
      </div>

      {/* Right: Editorial content */}
      <div className="flex flex-col justify-center px-6 md:px-12 lg:px-20 py-10 lg:py-14 lg:pr-25">
        <p className="font-sans font-bold text-[14px] text-hkb-silver-light uppercase tracking-[0.20em] mb-6">
          Leadership
        </p>

        {/* Decorative quote mark */}
        <div
          className="font-display text-[80px] leading-[0.5] mb-6"
          style={{ color: "rgba(209, 213, 219, 0.20)" }}
          aria-hidden="true"
        >
          &ldquo;
        </div>

        <blockquote className="font-display font-normal italic text-[28px] md:text-[32px] leading-[1.45] tracking-[-0.01em] text-hkb-white mb-8 max-w-130">
          {quote}
        </blockquote>

        {/* Gold divider */}
        <div className="w-12 h-0.5 bg-blue-accent mb-7" />

        <div className="font-sans font-bold text-[18px] text-hkb-silver-light mb-1">
          {attribution}
        </div>
        <div className="font-sans font-normal text-[15px] text-hkb-text-dim mb-6">
          {attributionRole}
        </div>

        <Link
          href={ctaHref}
          className="group inline-flex items-center gap-2.5 font-sans font-semibold text-[14px] text-hkb-white no-underline border-b border-white/30 pb-1 transition-all duration-350 hover:text-hkb-silver-light hover:border-hkb-silver-dark w-fit"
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
