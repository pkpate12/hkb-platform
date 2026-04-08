import type { Metadata } from 'next';
import { headers } from 'next/headers';
import AboutHero from '@/components/about/AboutHero';
import OurStory from '@/components/about/OurStory';
import CharitableSection from '@/components/about/CharitableSection';
import TeamGrid from '@/components/about/TeamGrid';
import { getPeople } from '@/lib/sanity.fetch';

export const metadata: Metadata = {
  title: 'About Us — HKB Hotel Group',
  description:
    'Learn about HKB Hotel Group — our vision, mission, story, and the team behind the platform.',
};

export default async function AboutPage() {
  const headersList = await headers();
  const isInvestmentDomain =
    headersList.get('x-domain') === 'investment' ||
    headersList.get('host') === 'hkbinvestmentgroup.com' ||
    headersList.get('host') === 'www.hkbinvestmentgroup.com';

  const members = await getPeople(isInvestmentDomain ? 'investment' : 'hotel');

  return (
    <>
      <main className="bg-hkb-black">
        <AboutHero />
        <OurStory />
        <CharitableSection />
        <TeamGrid members={members} />
      </main>
    </>
  );
}
