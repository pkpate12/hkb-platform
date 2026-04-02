import type { Metadata } from 'next';
import AboutHero from '@/components/about/AboutHero';
import OurStory from '@/components/about/OurStory';
import CharitableSection from '@/components/about/CharitableSection';
import TeamGrid from '@/components/about/TeamGrid';

export const metadata: Metadata = {
  title: 'About Us — HKB Hotel Group',
  description:
    'Learn about HKB Hotel Group — our vision, mission, story, and the team behind the platform.',
};

export default function AboutPage() {
  return (
    <>
      <main className="bg-hkb-black overflow-x-hidden">
        <AboutHero />
        <OurStory />
        <CharitableSection />
        <TeamGrid />
      </main>
    </>
  );
}
