import Image from "next/image";

export default function OurStory() {
  return (
    <section className="w-full px-4 md:px-12 lg:px-12 xl:px-[120px] pb-[80px] md:pb-[120px] lg:pb-[160px]">
      {/* Section label */}
      <p className="reveal-in font-sans font-bold text-[14px] text-hkb-gold uppercase tracking-[0.20em] pt-[80px] md:pt-[120px] lg:pt-[160px] pb-0 mb-10 md:mb-14 lg:mb-16 border-t border-hkb-border-divider">
        Our Story
      </p>
      {/* Segment A — Photo left, text right */}
      <div className="reveal-in grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-[72px] items-center mb-[80px] md:mb-[100px] lg:mb-[120px]">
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
            style={{ color: "rgba(197, 160, 89, 0.70)" }}
            aria-hidden="true"
          >
            2016
          </div>
          <h3 className="font-display font-bold text-[28px] md:text-[34px] lg:text-[40px] leading-[1.2] tracking-[-0.01em] text-hkb-white mb-7">
            Built from the Ground Up
          </h3>
          <p className="font-sans font-normal text-[17px] leading-[1.7] text-hkb-text-body max-w-[480px]">
            Established in 2016, HKB Investment Group (HKB) has rapidly evolved
            from its roots in hospitality into a vertically integrated owner,
            developer, and operator of high-performance real estate. While we
            have grown into a diversified $1B+ portfolio spanning the
            residential, commercial, and healthcare sectors, our foundation
            remains anchored in the people-first philosophy of the hospitality
            industry.
          </p>
        </div>
      </div>{" "}
      {/* Corrected: Only one closing div here */}
      {/* Segment B — Centered pull quote */}
      <div className="reveal-in max-w-[800px] mx-auto mb-[80px] md:mb-[100px] lg:mb-[120px] text-center relative">
        <div className="w-12 h-0.5 bg-hkb-gold mx-auto mb-12" />

        <blockquote className="font-display font-normal italic text-[20px] md:text-[22px] lg:text-[24px] leading-[1.6] text-hkb-white mb-6 not-italic">
          <span className="italic">
            &ldquo;Our goal is to transcend short-term market cycles, focusing
            on the creation of lasting value for our partners and the
            communities we serve&rdquo;
          </span>
        </blockquote>
        <p className="font-sans font-normal text-[17px] leading-[1.7] text-hkb-text-body">
          We believe that real estate is a service business. By combining a
          passion for exceptional guest experiences with proven operational
          expertise and a sharp eye for opportunity, we have built an ecosystem
          where people-first values drive performance-first results.
        </p>
      </div>
      {/* Segment C — Text left, photo right */}
      <div className="reveal-in grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-[72px] items-center">
        {/* Text */}
        <div>
          <div
            className="font-display font-bold text-[64px] leading-[1] mb-4"
            style={{ color: "rgba(197, 160, 89, 0.70)" }}
            aria-hidden="true"
          >
            Today
          </div>
          <h3 className="font-display font-bold text-[28px] md:text-[34px] lg:text-[40px] leading-[1.2] tracking-[-0.01em] text-hkb-white mb-7">
            A Home Away from Home
          </h3>
          <p className="font-sans font-normal text-[17px] leading-[1.7] text-hkb-text-body max-w-[480px]">
            Today, HKB manages a national footprint of over 50 properties across
            8 states. Led by President & CEO Hari Bhagat, our team of seasoned
            professionals has collectively acquired and developed the assets
            that make us the diverse platform we are today.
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
      </div>{" "}
      {/* Corrected: Only one closing div here */}
    </section>
  );
}
