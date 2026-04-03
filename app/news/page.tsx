import type { Metadata } from 'next';
import NewsHero from '@/components/news/NewsHero';
import NewsGrid from '@/components/news/NewsGrid';
import { getFeaturedPost, getNews } from '@/lib/sanity.fetch';

export const metadata: Metadata = {
  title: 'News & Press — HKB Hotel Group',
  description:
    'Tracking the strategic growth and operational milestones of the HKB Hotel Group portfolio.',
};

export default async function NewsPage() {
  const featured = await getFeaturedPost();
  const posts = await getNews(undefined, featured?._id);

  return (
    <>
      <main className="bg-hkb-black overflow-x-hidden">
        {/* Page header */}
        <section className="pt-[140px] md:pt-[180px] lg:pt-[220px] pb-12 lg:pb-16 text-center px-4 md:px-12 lg:px-12 xl:px-[120px]">
          <p className="font-sans font-bold text-[14px] text-hkb-gold uppercase tracking-[0.20em] mb-5">
            News &amp; Press
          </p>
          <h1 className="font-display font-bold italic text-[36px] md:text-[48px] lg:text-[56px] leading-[1.15] tracking-[-0.01em] text-hkb-white mb-5">
            Recent Momentum
          </h1>
          <p className="font-sans font-normal text-[16px] text-hkb-text-body max-w-[560px] mx-auto">
            Tracking the strategic growth and operational milestones of the HKB portfolio.
          </p>
        </section>

        {featured && <NewsHero post={featured} />}
        <NewsGrid posts={posts} />
      </main>
    </>
  );
}
