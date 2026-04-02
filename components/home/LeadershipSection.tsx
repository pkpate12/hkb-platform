import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from '@/components/effects/ScrollReveal';

export default function LeadershipSection() {
  return (
    <ScrollReveal>
      <section className="w-full bg-hkb-black grid grid-cols-1 lg:grid-cols-2 min-h-[500px] lg:min-h-[700px]">
        {/* Left: B&W headshot */}
        <div className="leadership-img-col relative overflow-hidden h-[360px] lg:h-auto">
          <Image
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=85"
            alt="CEO portrait — professional headshot"
            fill
            className="object-cover object-top grayscale contrast-[1.1] transition-[filter] duration-[600ms] hover:grayscale-[80%] hover:contrast-[1.05]"
          />
        </div>

        {/* Right: Editorial content */}
        <div className="flex flex-col justify-center px-6 md:px-12 lg:px-20 py-12 lg:py-20 lg:pr-[100px]">
          <p className="font-sans font-bold text-[14px] text-hkb-gold uppercase tracking-[0.20em] mb-12">
            Leadership
          </p>

          {/* Decorative quote mark */}
          <div
            className="font-display text-[80px] leading-[0.5] mb-6"
            style={{ color: 'rgba(197, 160, 89, 0.20)' }}
            aria-hidden="true"
          >
            &ldquo;
          </div>

          <blockquote className="font-display font-normal italic text-[32px] leading-[1.45] tracking-[-0.01em] text-white mb-12 max-w-[520px] not-italic">
            <span className="italic">
              Excellence is not an act, but a habit of operational precision.
            </span>
          </blockquote>

          {/* Gold divider */}
          <div className="w-12 h-[2px] bg-hkb-gold mb-7" />

          <div className="font-sans font-bold text-[18px] text-hkb-gold mb-1">
            Hari Bhagat
          </div>
          <div className="font-sans font-normal text-[15px] text-hkb-text-dim mb-10">
            Founder &amp; CEO
          </div>

          <Link
            href="#"
            className="group inline-flex items-center gap-2.5 font-sans font-semibold text-[14px] text-white no-underline border-b border-white/30 pb-1 transition-all duration-[350ms] hover:text-hkb-gold hover:border-hkb-gold w-fit"
          >
            Meet the Team{' '}
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </section>
    </ScrollReveal>
  );
}
