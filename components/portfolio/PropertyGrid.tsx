import PropertyCard from "@/components/ui/PropertyCard";
import {
  RESIDENTIAL_PROPERTIES,
  COMMERCIAL_PROPERTIES,
} from "@/constants/properties";

interface SectionProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cols: 2 | 3;
  children: React.ReactNode;
}

function PropertySection({
  index,
  eyebrow,
  title,
  subtitle,
  cols,
  children,
}: SectionProps) {
  return (
    <section
      className="reveal-on-scroll w-full px-4 md:px-12 lg:px-12 xl:px-[120px] pt-20 md:pt-30 lg:pt-40"
      style={{ contain: "paint" }}
    >
      {/* Header */}
      <div className="flex items-start gap-6 lg:gap-10 mb-10 md:mb-14 pb-8 md:pb-10 border-b border-white/12">
        <span
          className="font-display font-bold text-[48px] md:text-[60px] lg:text-[72px] leading-none shrink-0"
          style={{ color: "rgba(209, 213, 219, 0.70)" }}
          aria-hidden="true"
        >
          {index}
        </span>
        <div className="pt-3">
          <p className="font-sans font-bold text-[14px] text-hkb-silver-light uppercase tracking-[0.20em] mb-3">
            {eyebrow}
          </p>
          <h2 className="font-display font-bold italic text-[32px] leading-[1.3] text-hkb-white">
            {title}
          </h2>
          <p className="font-sans font-normal text-[16px] leading-[1.6] text-hkb-text-body mt-3 max-w-125">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Grid */}
      <div
        className={`hkb-tilt-grid grid gap-8 ${cols === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"}`}
      >
        {children}
      </div>
    </section>
  );
}

export function ResidentialContent() {
  return (
    <div className="hkb-tilt-grid grid grid-cols-1 md:grid-cols-2 gap-8">
      {RESIDENTIAL_PROPERTIES.map((prop) => (
        <PropertyCard key={prop.name} {...prop} />
      ))}
    </div>
  );
}

export function CommercialContent() {
  return (
    <div className="hkb-tilt-grid grid grid-cols-1 md:grid-cols-2 gap-8">
      {COMMERCIAL_PROPERTIES.map((prop) => (
        <PropertyCard key={prop.name} {...prop} />
      ))}
    </div>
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
        cols={2}
      >
        {COMMERCIAL_PROPERTIES.map((prop) => (
          <PropertyCard key={prop.name} {...prop} />
        ))}
      </PropertySection>
    </>
  );
}
