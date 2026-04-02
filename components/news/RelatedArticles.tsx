import Link from 'next/link';
import Image from 'next/image';
import ScrollReveal from '@/components/effects/ScrollReveal';
import { NEWS_ARTICLES, type NewsArticle } from '@/constants/news';

export default function RelatedArticles({ currentSlug }: { currentSlug: string }) {
  const related = NEWS_ARTICLES.filter((a) => a.slug !== currentSlug).slice(0, 3);

  return (
    <ScrollReveal>
      <section className="px-4 md:px-20 lg:px-[120px] pt-[60px] md:pt-[80px] lg:pt-[120px] pb-[80px] md:pb-[120px] lg:pb-[160px] border-t border-hkb-border-divider mt-16 md:mt-24">
        {/* Header */}
        <div className="flex justify-between items-center mb-10 md:mb-14">
          <p className="font-sans font-bold text-[14px] text-hkb-gold uppercase tracking-[0.20em]">
            Related Articles
          </p>
          <Link
            href="/news"
            className="font-sans font-medium text-[14px] text-white/50 no-underline tracking-[0.04em] transition-colors duration-300 hover:text-hkb-gold"
          >
            View All →
          </Link>
        </div>

        {/* 1-col on mobile, 2-col on tablet, 3-col on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {related.map((article) => (
            <RelatedCard key={article.id} article={article} />
          ))}
        </div>
      </section>
    </ScrollReveal>
  );
}

function RelatedCard({ article }: { article: NewsArticle }) {
  return (
    <Link href={`/news/${article.slug}`} className="group relative block no-underline cursor-pointer transition-transform duration-[450ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:-translate-y-1">
      {/* Gold bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-hkb-gold origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-x-100 z-[2]" />

      {/* Image */}
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={article.src}
          alt={article.alt}
          fill
          className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.05]"
        />
        {/* Bottom gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(5,5,5,0.45) 0%, transparent 60%)' }}
        />
      </div>

      {/* Body */}
      <div className="pt-6 pb-2">
        <p className="font-sans font-bold text-[12px] text-hkb-gold uppercase tracking-[0.08em] mb-3">
          {article.date}
          <span className="text-white/15 mx-2.5 font-normal">|</span>
          {article.category}
        </p>
        <h3 className="font-display font-bold text-[18px] md:text-[20px] leading-[1.35] tracking-[-0.01em] text-white transition-colors duration-300 group-hover:text-white/90">
          {article.headline}
        </h3>
      </div>
    </Link>
  );
}
