import HeroSlider from '@/components/home/HeroSlider';
import EcosystemSection from '@/components/home/EcosystemSection';
import PortfolioSection from '@/components/home/PortfolioSection';
import NewsSection from '@/components/home/NewsSection';
import ContactHook from '@/components/effects/ContactHook';
import BrandPartnerStrip from '@/components/home/BrandPartnerStrip';

export default function Home() {
  return (
    <main className="min-h-screen bg-hkb-black">
      <HeroSlider />
      <BrandPartnerStrip />
      <EcosystemSection />
      <PortfolioSection />
      <NewsSection page="hotel" />
      <ContactHook />
    </main>
  );
}
