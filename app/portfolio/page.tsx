import type { Metadata } from "next";
import { headers } from "next/headers";
import { resolveDomain, BRAND } from "@/lib/domain";
import PortfolioHero from "@/components/portfolio/PortfolioHero";
import BrandGrid from "@/components/portfolio/BrandGrid";
import PropertyGrid from "@/components/portfolio/PropertyGrid";
import HotelGrid from "@/components/portfolio/HotelGrid";
import InteractiveMapClient from "@/components/portfolio/InteractiveMapClient";
import { getHotels } from "@/lib/sanity.fetch";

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
    headersList.get("x-domain") === "investment" ||
    headersList.get("host") === "hkbinvestmentgroup.com" ||
    headersList.get("host") === "www.hkbinvestmentgroup.com";

  // 1. Fetch the raw data
  const rawHotels = isInvestmentDomain ? [] : await getHotels();

  // 2. Sort the data: "Active" first, "Sold" second, everything else (like "Pipeline") at the bottom
  const hotels = rawHotels.sort((a, b) => {
    // Note: Change 'status' if your Sanity field is named something else (e.g., 'propertyStatus')
    const statusA = a.status?.toLowerCase() || "";
    const statusB = b.status?.toLowerCase() || "";

    // Assign priority weights
    const getWeight = (status: string) => {
      if (status === "active") return 1;
      if (status === "sold") return 2;
      return 3; // Pushes any other statuses to the bottom
    };

    return getWeight(statusA) - getWeight(statusB);
  });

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
