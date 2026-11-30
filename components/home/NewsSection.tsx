import Link from 'next/link';
import NewsCard from '@/components/ui/NewsCard';
import { getNews, formatPostDate } from '@/lib/sanity.fetch';

interface NewsSectionProps {
  page?: 'hotel' | 'investment';
}

export default async function NewsSection({ page }: NewsSectionProps) {
  const posts = await getNews(3, undefined, page);

  return (
    <section
      className="w-full bg-hkb-black px-6 md:px-12 lg:px-12 xl:px-[120px] pt-20 md:pt-section-bottom lg:pt-30 pb-20 lg:pb-section-bottom"
      style={{ contain: 'layout paint style' }}
    >
      {/* Header */}
      <div className="reveal-on-scroll flex justify-between items-center mb-14">
        <h2 className="font-sans font-bold text-[14px] text-hkb-silver-light uppercase tracking-[0.20em]">
          News &amp; Press
        </h2>
        <Link
          href="/news"
          className="group inline-flex items-center gap-2 font-sans font-medium text-[14px] text-hkb-text-muted no-underline tracking-[0.04em] transition-colors duration-300 hover:text-hkb-silver-light"
        >
          View All{' '}
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>

      {/* Cards grid */}
      <div className="hkb-tilt-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {posts.map((post) => (
          <div key={post._id} className="reveal-on-scroll h-full">
            <NewsCard
              category={post.category}
              date={formatPostDate(post.publishedDate)}
              headline={post.title}
              summary={post.excerpt}
              href={post.slug ? `/news/${post.slug}` : '#'}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
