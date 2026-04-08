import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { resolveDomain, BRAND } from '@/lib/domain';
import PortfolioHero from '@/components/portfolio/PortfolioHero';
import BrandGrid from '@/components/portfolio/BrandGrid';
import PropertyGrid from '@/components/portfolio/PropertyGrid';
import HotelGrid from '@/components/portfolio/HotelGrid';
import InteractiveMapClient from '@/components/portfolio/InteractiveMapClient';
import { getHotels } from '@/lib/sanity.fetch';

export async function generateMetadata(): Promise<Metadata> {
  const brand = BRAND[await resolveDomain()];
  return {
    title: `Portfolio — ${brand}`,
    description: `Explore the ${brand} portfolio — curated hospitality, residential, and commercial properties across the United States.`,
  };
}

export default async function PortfolioPage() {
  const headersList = await headers();
  const isInvestmentDomain =
    headersList.get('x-domain') === 'investment' ||
    headersList.get('host') === 'hkbinvestmentgroup.com' ||
    headersList.get('host') === 'www.hkbinvestmentgroup.com';

  const hotels = isInvestmentDomain ? [] : await getHotels();

  return (
    <>
      <main className="bg-hkb-black">
        <PortfolioHero />
        {isInvestmentDomain ? (
          <>
            <BrandGrid />
            <PropertyGrid />
          </>
        ) : (
          <HotelGrid hotels={hotels} />
        )}
        <InteractiveMapClient />
      </main>
    </>
  );
}
