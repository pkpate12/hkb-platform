import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Domain routing proxy.
 *
 * hkbhotelgroup.com      — standard routing, no rewrites.
 * hkbinvestmentgroup.com — root (/) is transparently rewritten to /investment.
 *                          All other paths pass through unchanged.
 *
 * For every investment-domain request (host, ?domain=investment, or the
 * preview cookie), the
 * custom request header `x-domain: investment` is injected so that server
 * components (layout.tsx) can read the domain at request time without any
 * client-side useEffect — eliminating hydration flicker for the logo and
 * ecosystem navigation.
 *
 * Localhost testing:
 *   ?domain=investment on any URL simulates hkbinvestmentgroup.com end-to-end:
 *   – proxy rewrites / → /investment and injects x-domain
 *   – layout.tsx reads x-domain and passes domain="investment" down the tree
 *   – Navbar and Footer resolve the correct logo server-side
 *
 * Preview links drop the query string. The first ?domain=investment visit
 * stores an httpOnly cookie so later internal navigations stay on the
 * investment preview. ?domain=hotel clears it.
 */

const PREVIEW_DOMAIN_COOKIE = 'hkb-preview-domain';

/**
 * Static-asset guard.
 *
 * The proxy runs before the filesystem (execution order: proxy → public/).
 * Passing modified request headers to NextResponse.next() on a /public file
 * can cause Next.js to lose the correct Content-Type, resulting in the browser
 * forcing a download instead of displaying the file inline.
 *
 * This regex is the belt-and-suspenders layer — the matcher below already
 * excludes _next/* and common metadata files, but this catches any /public
 * asset (images, fonts, manifests, etc.) that slips through.
 */
const STATIC_EXT =
  /\.(?:png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|eot|css|js|map|json|xml|txt)$/i;

function rememberPreviewDomain(response: NextResponse, domainParam: string | null, secure: boolean) {
  if (domainParam === 'investment') {
    response.cookies.set(PREVIEW_DOMAIN_COOKIE, 'investment', {
      path: '/',
      sameSite: 'lax',
      httpOnly: true,
      secure,
      maxAge: 60 * 60 * 24 * 7,
    });
  } else if (domainParam === 'hotel') {
    response.cookies.set(PREVIEW_DOMAIN_COOKIE, '', {
      path: '/',
      sameSite: 'lax',
      httpOnly: true,
      secure,
      maxAge: 0,
    });
  }
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const domainParam = searchParams.get('domain');
  const secure = request.nextUrl.protocol === 'https:';

  // Hard bail-out for static assets — return an unmodified next() so the
  // filesystem handler receives a clean request with the original headers.
  if (STATIC_EXT.test(pathname)) {
    return NextResponse.next();
  }

  const host = request.headers.get('host') ?? '';
  const previewInvestment =
    domainParam !== 'hotel' &&
    request.cookies.get(PREVIEW_DOMAIN_COOKIE)?.value === 'investment';

  const isInvestmentDomain =
    host === 'hkbinvestmentgroup.com' ||
    host === 'www.hkbinvestmentgroup.com' ||
    domainParam === 'investment' ||
    previewInvestment;

  if (!isInvestmentDomain) {
    return rememberPreviewDomain(NextResponse.next(), domainParam, secure);
  }

  // Attach domain context so server components can read it via headers()
  // without a useEffect — the only supported pattern is forwarding a new
  // Headers instance through the request option.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-domain', 'investment');

  if (pathname === '/') {
    const url = request.nextUrl.clone();
    url.pathname = '/investment';
    return rememberPreviewDomain(
      NextResponse.rewrite(url, {
        request: { headers: requestHeaders },
      }),
      domainParam,
      secure,
    );
  }

  return rememberPreviewDomain(
    NextResponse.next({
      request: { headers: requestHeaders },
    }),
    domainParam,
    secure,
  );
}

export const config = {
  matcher: [
    /*
     * Match all paths except Next.js internals and common metadata files.
     * Do NOT rely on extension-based exclusions here — the STATIC_EXT guard
     * inside the proxy function handles /public assets reliably.
     *
     * Excluded:
     *   _next/static  — compiled JS/CSS bundles
     *   _next/image   — image optimisation endpoint
     *   favicon.ico   — browser auto-requests this
     *   sitemap.xml   — crawler metadata
     *   robots.txt    — crawler metadata
     */
    '/((?!_next/static|_next/image|favicon\\.ico|sitemap\\.xml|robots\\.txt).*)',
  ],
};
