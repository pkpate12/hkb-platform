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
    return {
      title: BRAND.investment,
      description:
        'HKB Investment Group — Institutional-grade hospitality investment platform focused on value-add acquisitions across the Sun Belt.',
      icons: { icon: '/favicon-investment.ico' },
    };
  }

  return {
    title: BRAND.hotel,
    description:
      'HKB Hotel Group — Defining Excellence in Hospitality Management & Development.',
    icons: { icon: '/favicon.ico' },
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
