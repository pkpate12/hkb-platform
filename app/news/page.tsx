import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { resolveDomain, BRAND } from '@/lib/domain';
import NewsHero from '@/components/news/NewsHero';
import NewsGrid from '@/components/news/NewsGrid';
import { getFeaturedPost, getNews } from '@/lib/sanity.fetch';

export async function generateMetadata(): Promise<Metadata> {
  const brand = BRAND[await resolveDomain()];
  return {
    title: `News & Press — ${brand}`,
    description: `Tracking the strategic growth and operational milestones of the ${brand} portfolio.`,
  };
}

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ domain?: string }>;
}) {
  const { domain: domainQuery } = await searchParams;
  const headersList = await headers();
  const isInvestmentDomain =
    domainQuery === 'investment' ||
    (domainQuery !== 'hotel' && (
      headersList.get('x-domain') === 'investment' ||
      headersList.get('host') === 'hkbinvestmentgroup.com' ||
      headersList.get('host') === 'www.hkbinvestmentgroup.com'
    ));

  const page = isInvestmentDomain ? 'investment' : 'hotel';
  const featured = await getFeaturedPost(page);
  const posts = await getNews(undefined, featured?._id, page);

  return (
    <>
      <main className="bg-hkb-black">
        {/* Page header */}
        <section className="pt-35 md:pt-row-height lg:pt-55 pb-12 lg:pb-16 text-center px-4 md:px-12 lg:px-12 xl:px-[120px]">
          <p className="font-sans font-bold text-[14px] text-hkb-silver-light uppercase tracking-[0.20em] mb-5">
            News &amp; Press
          </p>
          <h1 className="font-display font-bold italic text-[36px] md:text-[48px] lg:text-[56px] leading-[1.15] tracking-[-0.01em] text-hkb-white mb-5">
            Recent Momentum
          </h1>
          <p className="font-sans font-normal text-[16px] text-hkb-text-body max-w-140 mx-auto">
            Tracking the strategic growth and operational milestones of the HKB portfolio.
          </p>
        </section>

        {featured && <NewsHero post={featured} />}
        <NewsGrid posts={posts} showCapital={isInvestmentDomain} />
      </main>
    </>
  );
}
