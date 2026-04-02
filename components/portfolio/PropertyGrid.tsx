import PropertyCard from '@/components/ui/PropertyCard';
import ScrollReveal from '@/components/effects/ScrollReveal';
import { RESIDENTIAL_PROPERTIES, COMMERCIAL_PROPERTIES } from '@/constants/properties';

interface SectionProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cols: 2 | 3;
  children: React.ReactNode;
}

function PropertySection({ index, eyebrow, title, subtitle, cols, children }: SectionProps) {
  return (
    <ScrollReveal>
      <section className="w-full px-4 md:px-20 lg:px-[120px] pt-[80px] md:pt-[120px] lg:pt-[160px]">
        {/* Header */}
        <div className="flex items-start gap-6 lg:gap-10 mb-10 md:mb-14 pb-8 md:pb-10 border-b border-white/[0.12]">
          <span
            className="font-display font-bold text-[48px] md:text-[60px] lg:text-[72px] leading-[1] flex-shrink-0"
            style={{ color: 'rgba(197, 160, 89, 0.10)' }}
            aria-hidden="true"
          >
            {index}
          </span>
          <div className="pt-3">
            <p className="font-sans font-bold text-[14px] text-hkb-gold uppercase tracking-[0.20em] mb-3">
              {eyebrow}
            </p>
            <h2 className="font-display font-bold italic text-[32px] leading-[1.3] text-white">
              {title}
            </h2>
            <p className="font-sans font-normal text-[16px] leading-[1.6] text-hkb-text-body mt-3 max-w-[500px]">
              {subtitle}
            </p>
          </div>
        </div>

        {/* Grid */}
        <div
          className={`grid gap-8 ${cols === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}`}
        >
          {children}
        </div>
      </section>
    </ScrollReveal>
  );
}

export default function PropertyGrid() {
  return (
    <>
      {/* Residential */}
      <PropertySection
        index="02"
        eyebrow="Residential"
        title="Residential Portfolio"
        subtitle="Single-family and multi-family residential assets positioned in high-growth suburban and urban markets."
        cols={2}
      >
        {RESIDENTIAL_PROPERTIES.map((prop) => (
          <PropertyCard key={prop.name} {...prop} />
        ))}
      </PropertySection>

      {/* Commercial */}
      <PropertySection
        index="03"
        eyebrow="Commercial"
        title="Commercial Portfolio"
        subtitle="Retail, mixed-use, and office assets in strategically positioned corridors with long-term growth potential."
        cols={3}
      >
        {COMMERCIAL_PROPERTIES.map((prop) => (
          <PropertyCard key={prop.name} {...prop} />
        ))}
      </PropertySection>
    </>
  );
}
