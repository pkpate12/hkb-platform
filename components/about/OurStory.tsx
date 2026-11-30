import Image from "next/image";

export default function OurStory() {
  return (
    <section className="w-full px-4 md:px-12 lg:px-12 xl:px-[120px] pb-20 md:pb-30 lg:pb-40">
      {/* Section label */}
      <p className="reveal-in font-sans font-bold text-[14px] text-hkb-silver-light uppercase tracking-[0.20em] pt-20 md:pt-30 lg:pt-40 pb-0 mb-10 md:mb-14 lg:mb-16 border-t border-hkb-border-divider">
        Our Story
      </p>
      {/* Segment A — Photo left, text right */}
      <div className="reveal-in grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-18 items-center mb-20 md:mb-section-bottom lg:mb-30">
        {/* Image */}
        <div className="hkb-story-image relative aspect-4/3">
          <Image
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=85"
            alt="Hotel construction and development team on site"
            fill
            className="object-cover grayscale contrast-[1.1] transition-[filter,transform] duration-600 hover:grayscale-70 hover:contrast-[1.05] hover:scale-[1.03]"
          />
        </div>

        {/* Text */}
        <div>
          <div
            className="font-display font-bold text-[64px] leading-none mb-4"
            style={{ color: "rgba(209, 213, 219, 0.70)" }}
            aria-hidden="true"
          >
            2016
          </div>
          <h3 className="font-display font-bold text-[28px] md:text-[34px] lg:text-[40px] leading-[1.2] tracking-[-0.01em] text-hkb-white mb-7">
            Built from the Ground Up
          </h3>
          <p className="font-sans font-normal text-[17px] leading-[1.7] text-hkb-text-body max-w-120">
            Established in 2016 in hospitality, HKB built development and
            operations into the same company instead of turning assets over to
            outside managers. Renovation scopes, staffing, and capital plans
            are set by one team and carried through the hold. That work now
            spans $1B+ in total transactions and active development across
            residential, commercial, and healthcare.
          </p>
        </div>
      </div>{" "}
      {/* Corrected: Only one closing div here */}
      {/* Segment B — Centered pull quote */}
      <div className="reveal-in max-w-200 mx-auto mb-20 md:mb-section-bottom lg:mb-30 text-center relative">
        <div className="w-12 h-0.5 bg-blue-accent mx-auto mb-12" />

        <blockquote className="font-display font-normal not-italic text-[20px] md:text-[22px] lg:text-[24px] leading-[1.6] text-hkb-white mb-6">
          <span className="italic">
            &ldquo;We underwrite for a full cycle, not a headline quarter. The
            plan we approve at closing is the plan we are still accountable for
            years later.&rdquo;
          </span>
        </blockquote>
        <p className="font-sans font-normal text-[17px] leading-[1.7] text-hkb-text-body">
          Design, construction, and hotel operations sit under one roof. A
          renovation, a brand change, and the daily running of the property
          stay on the same plan instead of being passed between firms.
        </p>
      </div>
      {/* Segment C — Text left, photo right */}
      <div className="reveal-in grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-18 items-center">
        {/* Text */}
        <div>
          <div
            className="font-display font-bold text-[64px] leading-none mb-4"
            style={{ color: "rgba(209, 213, 219, 0.70)" }}
            aria-hidden="true"
          >
            Today
          </div>
          <h3 className="font-display font-bold text-[28px] md:text-[34px] lg:text-[40px] leading-[1.2] tracking-[-0.01em] text-hkb-white mb-7">
            A Home Away from Home
          </h3>
          <p className="font-sans font-normal text-[17px] leading-[1.7] text-hkb-text-body max-w-120">
            Today, HKB manages more than 50 properties across 10 states.
            President & CEO Hari Bhagat leads a team that still oversees the
            acquisitions and ground-up projects it underwrote, from the first
            pro forma to the general manager on site.
          </p>
        </div>

        {/* Image */}
        <div className="hkb-story-image relative aspect-4/3">
          <Image
            src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=85"
            alt="Luxury hotel lobby with warm lighting and modern design"
            fill
            className="object-cover grayscale contrast-[1.1] transition-[filter,transform] duration-600 hover:grayscale-70 hover:contrast-[1.05] hover:scale-[1.03]"
          />
        </div>
      </div>{" "}
      {/* Corrected: Only one closing div here */}
    </section>
  );
}
