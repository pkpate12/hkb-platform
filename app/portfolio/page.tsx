import type { Metadata } from 'next';
import { headers } from 'next/headers';
import PortfolioHero from '@/components/portfolio/PortfolioHero';
import BrandGrid from '@/components/portfolio/BrandGrid';
import PropertyGrid from '@/components/portfolio/PropertyGrid';
import InteractiveMapClient from '@/components/portfolio/InteractiveMapClient';

export const metadata: Metadata = {
  title: 'Portfolio — HKB Hotel Group',
  description:
    'Explore the HKB Hotel Group portfolio — curated hospitality, residential, and commercial properties across the United States.',
};

export default async function PortfolioPage() {
  const headersList = await headers();
  const isInvestmentDomain =
    headersList.get('x-domain') === 'investment' ||
    headersList.get('host') === 'hkbinvestmentgroup.com' ||
    headersList.get('host') === 'www.hkbinvestmentgroup.com';

  return (
    <>
      <main className="bg-hkb-black">
        <PortfolioHero />
        <BrandGrid />
        {isInvestmentDomain && <PropertyGrid />}
        <InteractiveMapClient />
      </main>
    </>
  );
}
