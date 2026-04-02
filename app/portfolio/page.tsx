import type { Metadata } from 'next';
import PortfolioHero from '@/components/portfolio/PortfolioHero';
import BrandGrid from '@/components/portfolio/BrandGrid';
import PropertyGrid from '@/components/portfolio/PropertyGrid';
import InteractiveMap from '@/components/portfolio/InteractiveMap';

export const metadata: Metadata = {
  title: 'Portfolio — HKB Hotel Group',
  description:
    'Explore the HKB Hotel Group portfolio — curated hospitality, residential, and commercial properties across the United States.',
};

export default function PortfolioPage() {
  return (
    <>
      <main className="bg-hkb-black overflow-x-hidden">
        <PortfolioHero />
        <BrandGrid />
        <PropertyGrid />
        <InteractiveMap />
      </main>
    </>
  );
}
