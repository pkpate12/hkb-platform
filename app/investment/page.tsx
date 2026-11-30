import type { Metadata } from "next";
import InvestmentHero from "@/components/investment/InvestmentHero";
import InvestmentStats from "@/components/investment/InvestmentStats";
import CoreSectors from "@/components/investment/CoreSectors";
import GrowthPillars from "@/components/investment/GrowthPillars";
import CapabilitiesMatrix from "@/components/investment/CapabilitiesMatrix";
import NewsSection from "@/components/home/NewsSection";
import LeadershipSection from "@/components/home/LeadershipSection";
import ContactHook from "@/components/effects/ContactHook";
import AssetClassTiles from "@/components/investment/AssetClassTiles";
import { resolveDomain, BRAND } from "@/lib/domain";

export async function generateMetadata(): Promise<Metadata> {
  const brand = BRAND[await resolveDomain()];
  return {
    title: `Investment Management — ${brand}`,
    description:
      "HKB Investment Group is a vertically integrated owner, developer, and operator of high-performance real estate assets. Since 2016, we have leveraged our foundation in hospitality to grow to $800M AUM and $1B+ in total transactions and active development across residential, commercial, and healthcare sectors. We unite institutional discipline with an entrepreneurial mindset to deliver lasting value for our partners and meaningful impact in the communities we serve.",
  };
}

export default function InvestmentPage() {
  return (
    <main className="bg-hkb-black min-h-screen">
      {/* 01 — Hero */}
      <InvestmentHero />

      {/* 02 — Stats */}
      <InvestmentStats />

      {/* 02b — Asset-class breakdown (LOCAL PREVIEW) */}
      <AssetClassTiles />

      {/* 03 — Core Investment Sectors (160px vertical padding built-in) */}
      <CoreSectors />

      {/* 03 — Strategic Growth Pillars (160px vertical padding built-in) */}
      <GrowthPillars />

      {/* 04 — Capabilities (120px built-in; pt adds to ~160px gap from GrowthPillars) */}
      {/* <CapabilitiesMatrix /> */}

      {/* 05 — News & Press (120px built-in) */}
      <NewsSection />

      <div className="pt-10 lg:pt-20">
        <LeadershipSection
          quote="Our vision for HKB is built on the principle that everyone grows together — our business, our people, and our communities. We don't just invest in real estate; we invest in the futures of those we serve."
          attribution="Hari Bhagat"
          attributionRole="Founder, Chairman & CEO"
          ctaLabel="Meet the Team"
          ctaHref="/about"
        />
      </div>

      {/* 07 — Speak With a Principal (140px built-in) */}
      <ContactHook variant="investment" />
    </main>
  );
}
