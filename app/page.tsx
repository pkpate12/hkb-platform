import HeroSlider from '@/components/home/HeroSlider';
import EcosystemSection from '@/components/home/EcosystemSection';
import PortfolioSection from '@/components/home/PortfolioSection';
import NewsSection from '@/components/home/NewsSection';
import LeadershipSection from '@/components/home/LeadershipSection';
import ContactHook from '@/components/effects/ContactHook';

export default function Home() {
  return (
    <main className="min-h-screen bg-hkb-black overflow-x-hidden">
      <HeroSlider />
      <EcosystemSection />
      <PortfolioSection />
      <NewsSection />
      <LeadershipSection />
      <ContactHook />
    </main>
  );
}
