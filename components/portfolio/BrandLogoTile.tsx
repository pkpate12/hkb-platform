import Image from "next/image";

interface BrandLogoTileProps {
  name: string;
  src: string;
  sold: boolean;
  className: string;
  tilt?: string;
}

/**
 * White brand-logo tile. The SOLD badge reuses the sold PropertyCard tag:
 * same corner, size, and type.
 */
export default function BrandLogoTile({ name, src, sold, className, tilt }: BrandLogoTileProps) {
  return (
    <div className={className} data-tilt={tilt}>
      <Image
        src={src}
        alt={`${name} logo`}
        fill
        sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 160px"
        className="object-contain p-5 transition-opacity duration-400 group-hover:opacity-80"
      />
      {sold ? (
        <div className="absolute top-4 right-4 z-2 w-15 h-6 flex items-center justify-center bg-[rgba(5,5,5,0.88)]">
          <span className="font-sans font-bold text-[10px] uppercase tracking-[0.12em] text-hkb-white">
            Sold
          </span>
        </div>
      ) : null}
    </div>
  );
}
