import Image from 'next/image';
import ScrollReveal from '@/components/effects/ScrollReveal';

export default function OurStory() {
  return (
    <section className="w-full px-4 md:px-20 lg:px-[120px] pb-[80px] md:pb-[120px] lg:pb-[160px]">
      {/* Section label */}
      <ScrollReveal>
        <p className="font-sans font-bold text-[14px] text-hkb-gold uppercase tracking-[0.20em] pt-[80px] md:pt-[120px] lg:pt-[160px] pb-0 mb-10 md:mb-14 lg:mb-16 border-t border-hkb-border-divider">
          Our Story
        </p>
      </ScrollReveal>

      {/* Segment A — Photo left, text right */}
      <ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-[72px] items-center mb-[80px] md:mb-[100px] lg:mb-[120px]">
          {/* Image */}
          <div className="hkb-story-image relative aspect-[4/3]">
            <Image
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=85"
              alt="Hotel construction and development team on site"
              fill
              className="object-cover grayscale contrast-[1.1] transition-[filter,transform] duration-[600ms] hover:grayscale-[70%] hover:contrast-[1.05] hover:scale-[1.03]"
            />
          </div>

          {/* Text */}
          <div>
            <div
              className="font-display font-bold text-[64px] leading-[1] mb-4"
              style={{ color: 'rgba(197, 160, 89, 0.12)' }}
              aria-hidden="true"
            >
              2012
            </div>
            <h3 className="font-display font-bold text-[28px] md:text-[34px] lg:text-[40px] leading-[1.2] tracking-[-0.01em] text-white mb-7">
              Built from the Ground Up
            </h3>
            <p className="font-sans font-normal text-[17px] leading-[1.7] text-hkb-text-body max-w-[480px]">
              HKB Hotel Group was founded with a single conviction: that the hospitality industry
              needed an operator who thought like an owner. Starting with a single select-service
              property in the Southeast, our founder Hari Bhagat built the company on a foundation
              of hands-on management, transparent investor relations, and an obsessive focus on
              operational metrics.
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Segment B — Centered pull quote */}
      <ScrollReveal>
        <div className="max-w-[800px] mx-auto mb-[80px] md:mb-[100px] lg:mb-[120px] text-center relative">
          {/* Gold line above quote */}
          <div className="w-12 h-0.5 bg-hkb-gold mx-auto mb-12" />

          <blockquote className="font-display font-normal italic text-[20px] md:text-[22px] lg:text-[24px] leading-[1.6] text-white mb-6 not-italic">
            <span className="italic">
              &ldquo;Our growth in the hospitality sector has never been about expansion for its own
              sake — it has always been about building a platform where every asset performs at its
              highest potential.&rdquo;
            </span>
          </blockquote>
          <p className="font-sans font-normal text-[17px] leading-[1.7] text-hkb-text-body">
            Over the following decade, HKB evolved from a regional operator into a nationally
            recognized platform managing over 4,500 rooms across 12 states. Our proprietary
            technology stack, in-house revenue management team, and vertically integrated capital
            arm allow us to underwrite, acquire, reposition, and manage properties with a speed
            and precision that few competitors can match.
          </p>
        </div>
      </ScrollReveal>

      {/* Segment C — Text left, photo right */}
      <ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-[72px] items-center">
          {/* Text */}
          <div>
            <div
              className="font-display font-bold text-[64px] leading-[1] mb-4"
              style={{ color: 'rgba(197, 160, 89, 0.12)' }}
              aria-hidden="true"
            >
              Today
            </div>
            <h3 className="font-display font-bold text-[28px] md:text-[34px] lg:text-[40px] leading-[1.2] tracking-[-0.01em] text-white mb-7">
              A Home Away from Home
            </h3>
            <p className="font-sans font-normal text-[17px] leading-[1.7] text-hkb-text-body max-w-[480px]">
              Today, HKB Hotel Group is more than a management company — we are stewards of the
              guest experience. Every property in our portfolio reflects our belief that a great
              hotel should feel like a home away from home, whether it&apos;s a business traveler
              checking in for one night or a family arriving for a week-long vacation. Our people,
              our systems, and our capital all work in concert toward that singular goal.
            </p>
          </div>

          {/* Image */}
          <div className="hkb-story-image relative aspect-[4/3]">
            <Image
              src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=85"
              alt="Luxury hotel lobby with warm lighting and modern design"
              fill
              className="object-cover grayscale contrast-[1.1] transition-[filter,transform] duration-[600ms] hover:grayscale-[70%] hover:contrast-[1.05] hover:scale-[1.03]"
            />
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
