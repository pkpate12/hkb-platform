import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { resolveDomain, BRAND } from '@/lib/domain';
import AboutHero from '@/components/about/AboutHero';
import OurStory from '@/components/about/OurStory';
import CharitableSection from '@/components/about/CharitableSection';
import TeamGrid from '@/components/about/TeamGrid';
import { getPeople, getAttorneys } from '@/lib/sanity.fetch';

export async function generateMetadata(): Promise<Metadata> {
  const brand = BRAND[await resolveDomain()];
  return {
    title: `About Us — ${brand}`,
    description: `Learn about ${brand} — our vision, mission, story, and the team behind the platform.`,
  };
}

export default async function AboutPage() {
  const headersList = await headers();
  const isInvestmentDomain =
    headersList.get('x-domain') === 'investment' ||
    headersList.get('host') === 'hkbinvestmentgroup.com' ||
    headersList.get('host') === 'www.hkbinvestmentgroup.com';

  const category = isInvestmentDomain ? 'investment' : 'hotel';
  const [members, attorneys] = await Promise.all([
    getPeople(category),
    getAttorneys(category),
  ]);

  return (
    <>
      <main className="bg-hkb-black">
        <AboutHero />
        <OurStory />
        <CharitableSection />
        <TeamGrid members={members} attorneys={attorneys} />
      </main>
    </>
  );
}
