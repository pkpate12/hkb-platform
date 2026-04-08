import { headers } from 'next/headers';

export type Domain = 'hotel' | 'investment';

export const BRAND = {
  hotel:      'HKB Hotel Group',
  investment: 'HKB Investment Group',
} as const;

/**
 * Resolves the active domain from request headers.
 * Safe to call from any async Server Component or generateMetadata function.
 */
export async function resolveDomain(): Promise<Domain> {
  const headersList = await headers();
  if (headersList.get('x-domain') === 'investment') return 'investment';
  const host = headersList.get('host') ?? '';
  if (host === 'hkbinvestmentgroup.com' || host === 'www.hkbinvestmentgroup.com') {
    return 'investment';
  }
  return 'hotel';
}

/** Returns the brand name for the current domain. */
export async function getBrand(): Promise<string> {
  const domain = await resolveDomain();
  return BRAND[domain];
}
