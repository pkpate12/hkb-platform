import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Domain routing middleware.
 *
 * hkbhotelgroup.com  — standard routing, no rewrites.
 * hkbinvestments.com — root (/) is transparently rewritten to /investment.
 *                      All other paths pass through unchanged.
 *
 * For every investment-domain request (host OR ?domain=investment), the
 * custom request header `x-domain: investment` is injected so that server
 * components (layout.tsx) can read the domain at request time without any
 * client-side useEffect — eliminating hydration flicker for the logo and
 * ecosystem navigation.
 *
 * Localhost testing:
 *   ?domain=investment on any URL simulates hkbinvestments.com end-to-end:
 *   – middleware rewrites / → /investment and injects x-domain
 *   – layout.tsx reads x-domain and passes domain="investment" down the tree
 *   – Navbar and Footer resolve the correct logo server-side
 */
export function middleware(request: NextRequest) {
  const host = request.headers.get('host') ?? '';
  const { pathname, searchParams } = request.nextUrl;

  const isInvestmentDomain =
    host === 'hkbinvestments.com' ||
    host === 'www.hkbinvestments.com' ||
    searchParams.get('domain') === 'investment';

  if (!isInvestmentDomain) {
    return NextResponse.next();
  }

  // Attach domain context to the request headers so server components can
  // read it via headers(). The only supported pattern in Next.js middleware
  // is a new Headers instance forwarded through the request option.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-domain', 'investment');

  if (pathname === '/') {
    const url = request.nextUrl.clone();
    url.pathname = '/investment';
    return NextResponse.rewrite(url, {
      request: { headers: requestHeaders },
    });
  }

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)$).*)',
  ],
};
