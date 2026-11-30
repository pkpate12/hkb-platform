import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import SiteShell from "@/components/layout/SiteShell";
import { resolveDomain, BRAND } from "@/lib/domain";
import type { Domain } from "@/lib/logo";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const domain = await resolveDomain();

  if (domain === 'investment') {
    const description = 'HKB Investment Group — a founder-owned, principal-backed real estate platform with $1B+ in total transactions & active development and $800M AUM.';
    return {
      metadataBase: new URL('https://hkbinvestmentgroup.com'),
      title: BRAND.investment,
      description,
      icons: { icon: '/favicon.ico' },
      openGraph: { type: 'website', url: '/', siteName: BRAND.investment, title: BRAND.investment, description, images: [{ url: '/og/og-investment.jpg', width: 1200, height: 630, alt: BRAND.investment }] },
      twitter: { card: 'summary_large_image', title: BRAND.investment, description, images: ['/og/og-investment.jpg'] },
    };
  }

  const description = 'HKB Hotel Group — Defining Excellence in Hospitality Management & Development.';
  return {
    metadataBase: new URL('https://hkbhotelgroup.com'),
    title: BRAND.hotel,
    description,
    icons: { icon: '/favicon.ico' },
    openGraph: { type: 'website', url: '/', siteName: BRAND.hotel, title: BRAND.hotel, description, images: [{ url: '/og/og-hotel.jpg', width: 1200, height: 630, alt: BRAND.hotel }] },
    twitter: { card: 'summary_large_image', title: BRAND.hotel, description, images: ['/og/og-hotel.jpg'] },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const domain = await resolveDomain();

  return (
    <html lang="en" className={`${playfairDisplay.variable} ${inter.variable}`}>
      <body>
        <SiteShell domain={domain}>{children}</SiteShell>
      </body>
    </html>
  );
}
