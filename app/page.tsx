import HeroSlider from '@/components/home/HeroSlider';
import EcosystemSection from '@/components/home/EcosystemSection';
import PortfolioSection from '@/components/home/PortfolioSection';
import ContactHook from '@/components/effects/ContactHook';

export default function Home() {
  return (
    <main className="min-h-screen bg-hkb-black">
      <HeroSlider />
      <EcosystemSection />
      <PortfolioSection />
      <ContactHook />
    </main>
  );
}
