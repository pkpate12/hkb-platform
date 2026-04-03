import Image from 'next/image';
import Link from 'next/link';
import type { Property } from '@/constants/properties';

interface PropertyCardProps extends Property {
  href?: string;
}

export default function PropertyCard({ name, location, status, src, alt, href = '#' }: PropertyCardProps) {
  const isActive = status === 'Active';

  return (
    <div className="group relative cursor-pointer transition-transform duration-[450ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:-translate-y-1">
      {/* Image */}
      <div className="relative overflow-hidden aspect-video">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 560px"
          className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.05]"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(5,5,5,0.4)] to-transparent pointer-events-none transition-opacity duration-[400ms] group-hover:opacity-60" />

        {/* Status tag */}
        {/*
         * backdrop-blur-[6px] was removed — it forces the browser to
         * rasterize everything behind the element and run a Gaussian blur
         * pass in software. On a grid of cards this is N blur passes per
         * frame. A high-opacity solid bg is visually identical at this size
         * and composites entirely on the GPU.
         */}
        <div
          className={`absolute top-4 right-4 z-[2] w-[60px] h-6 flex items-center justify-center ${
            isActive ? 'bg-[rgba(197,160,89,0.92)]' : 'bg-[rgba(5,5,5,0.88)]'
          }`}
        >
          <span
            className={`font-sans font-bold text-[10px] uppercase tracking-[0.12em] ${
              isActive ? 'text-black' : 'text-hkb-white'
            }`}
          >
            {status}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="pt-6 pb-2 flex justify-between items-end">
        <div>
          <p className="font-display font-bold text-[22px] leading-[1.3] text-hkb-white mb-1.5 transition-colors duration-300 group-hover:text-[#F0F0F0]">
            {name}
          </p>
          <p className="font-sans font-normal text-[12px] text-hkb-text-body uppercase tracking-[0.06em]">
            {location}
          </p>
        </div>
      </div>

      {/* Gold accent line — scaleX reveal on hover */}
      <div className="w-full h-0.5 bg-hkb-gold origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-x-100 mt-4" />
    </div>
  );
}
