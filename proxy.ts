import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Domain routing proxy.
 *
 * hkbhotelgroup.com      — standard routing, no rewrites.
 * hkbinvestmentgroup.com — root (/) is transparently rewritten to /investment.
 *                          All other paths pass through unchanged.
 *
 * For every investment-domain request the custom request header
 * `x-domain: investment` is injected so that server components can read the
 * domain at request time without a client-side useEffect.
 *
 * Production hosts are decided only by hostname:
 *   hkbhotelgroup.com / www.hkbhotelgroup.com stay on the hotel site.
 *   hkbinvestmentgroup.com / www.hkbinvestmentgroup.com use the investment site.
 *
 * ?domain=investment and the preview cookie work only on localhost and
 * *.vercel.app. A production hostname ignores both.
 */

function hostnameOf(host: string) {
  return host.split(':')[0].toLowerCase();
}

function isPreviewHost(hostname: string) {
  return (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname.endsWith('.vercel.app')
  );
}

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
  const host = request.headers.get('host') ?? '';
  const hostname = hostnameOf(host);
  const previewHost = isPreviewHost(hostname);
  const domainParam = previewHost ? searchParams.get('domain') : null;
  const secure = request.nextUrl.protocol === 'https:';

  // Hard bail-out for static assets — return an unmodified next() so the
  // filesystem handler receives a clean request with the original headers.
  if (STATIC_EXT.test(pathname)) {
    return NextResponse.next();
  }

  const previewInvestment =
    previewHost &&
    domainParam !== 'hotel' &&
    request.cookies.get(PREVIEW_DOMAIN_COOKIE)?.value === 'investment';

  const isInvestmentDomain =
    hostname === 'hkbinvestmentgroup.com' ||
    hostname === 'www.hkbinvestmentgroup.com' ||
    (previewHost && domainParam === 'investment') ||
    previewInvestment;

  if (!isInvestmentDomain) {
    return previewHost
      ? rememberPreviewDomain(NextResponse.next(), domainParam, secure)
      : NextResponse.next();
  }

  // Attach domain context so server components can read it via headers()
  // without a useEffect — the only supported pattern is forwarding a new
  // Headers instance through the request option.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-domain', 'investment');

  const continueWithDomain = (response: NextResponse) =>
    previewHost ? rememberPreviewDomain(response, domainParam, secure) : response;

  if (pathname === '/') {
    const url = request.nextUrl.clone();
    url.pathname = '/investment';
    return continueWithDomain(
      NextResponse.rewrite(url, {
        request: { headers: requestHeaders },
      }),
    );
  }

  return continueWithDomain(
    NextResponse.next({
      request: { headers: requestHeaders },
    }),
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
