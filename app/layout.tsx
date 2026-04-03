import type { Metadata } from "next";
import { headers } from "next/headers";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import SiteShell from "@/components/layout/SiteShell";
import type { Domain } from "@/lib/logo";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

/**
 * Resolves the active domain from request headers.
 *
 * The middleware injects `x-domain: investment` on every request that
 * originates from hkbinvestmentgroup.com or carries ?domain=investment (for
 * localhost testing). Reading from the header here — rather than window.location
 * in a useEffect — means the domain is known before the first render, which
 * prevents hydration flicker in the Navbar and Footer logos.
 *
 * The host header acts as a secondary guard for environments where the
 * middleware does not run (e.g. direct server-side renders in certain CI setups).
 */
async function resolveDomain(): Promise<Domain> {
  const headersList = await headers();
  const xDomain = headersList.get('x-domain');
  if (xDomain === 'investment') return 'investment';

  const host = headersList.get('host') ?? '';
  if (host === 'hkbinvestmentgroup.com' || host === 'www.hkbinvestmentgroup.com') {
    return 'investment';
  }
  return 'hotel';
}

export async function generateMetadata(): Promise<Metadata> {
  const domain = await resolveDomain();

  if (domain === 'investment') {
    return {
      title: 'HKB Investments',
      description:
        'HKB Investments — Institutional-grade hospitality investment platform focused on value-add acquisitions across the Sun Belt.',
      icons: { icon: '/favicon-investment.ico' },
    };
  }

  return {
    title: 'HKB Hotel Group',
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
