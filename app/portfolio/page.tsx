import type { Metadata } from "next";
import { headers } from "next/headers";
import { resolveDomain, BRAND } from "@/lib/domain";
import PortfolioHero from "@/components/portfolio/PortfolioHero";
import HotelGrid from "@/components/portfolio/HotelGrid";
import HospitalityContent from "@/components/portfolio/HospitalityContent";
import { ResidentialContent, CommercialContent } from "@/components/portfolio/PropertyGrid";
import PortfolioAccordion from "@/components/portfolio/PortfolioAccordion";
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

  // 1. Fetch the raw data. The investment brand grid reads the same
  //    status field to decide which logo tiles are sold.
  const rawHotels = await getHotels();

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
          <PortfolioAccordion
            sections={[
              {
                id: "hospitality",
                index: "01",
                eyebrow: "Hospitality",
                title: "Hospitality Portfolio",
                subtitle: "A diversified collection of select-service and full-service hotel assets across high-traffic transit and business corridors.",
                children: <HospitalityContent hotels={rawHotels} />,
              },
              {
                id: "residential",
                index: "02",
                eyebrow: "Residential",
                title: "Residential Portfolio",
                subtitle: "Single-family and multi-family residential assets positioned in high-growth suburban and urban markets.",
                children: <ResidentialContent />,
              },
              {
                id: "commercial",
                index: "03",
                eyebrow: "Commercial",
                title: "Commercial Portfolio",
                subtitle: "Retail, mixed-use, and office assets in strategically positioned corridors with long-term growth potential.",
                children: <CommercialContent />,
              },
            ]}
          />
        ) : (
          <PortfolioAccordion
            sections={[
              {
                id: "hotels",
                index: "01",
                eyebrow: "Hotels",
                title: "Hotel Portfolio",
                subtitle: "50+ branded properties across the Southeast United States — full service, upscale, and select service.",
                children: <HotelGrid hotels={hotels} />,
              },
            ]}
          />
        )}
        <InteractiveMapClient />
      </main>
    </>
  );
}
