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

/** First-paint cover. Kept less specific than `.hkb-intro.is-ready …` so the flight can take over. */
const INTRO_COVER_CSS = `
.hkb-intro{position:fixed;inset:0;z-index:200}
.hkb-intro-overlay{position:absolute;inset:0;background:#0E2745}
.hkb-intro-logo{position:fixed;left:50%;top:46%;width:min(72vw,500px);aspect-ratio:900/397;transform:translate(-50%,-50%);z-index:1}
.hkb-intro-face{position:absolute;inset:0}
.hkb-intro-face img{display:block;width:100%;height:100%;object-fit:contain;object-position:left center}
`;

export async function generateMetadata(): Promise<Metadata> {
  const domain = await resolveDomain();

  if (domain === 'investment') {
    const description = 'HKB Investment Group — a founder-owned, principal-backed real estate platform with $1B+ in total transactions and active development.';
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
        {/* Cover the page before the main stylesheet paints. The ready-state
            rules in globals.css are more specific, so they still run the flight. */}
        <style dangerouslySetInnerHTML={{ __html: INTRO_COVER_CSS }} />
        <SiteShell domain={domain}>{children}</SiteShell>
      </body>
    </html>
  );
}
