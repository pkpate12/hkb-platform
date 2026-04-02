import type { NewsArticle } from '@/constants/news';

export default function ArticleHeader({ article }: { article: NewsArticle }) {
  return (
    <header className="text-center pt-12 md:pt-16 lg:pt-20 max-w-[900px] mx-auto px-4 md:px-8">
      <h1 className="font-display font-bold text-[28px] md:text-[38px] lg:text-[48px] leading-[1.2] tracking-[-0.01em] text-white mb-8">
        {article.headline}
      </h1>

      {/* Gold divider */}
      <div className="w-14 h-[2px] bg-hkb-gold mx-auto mb-10" />

      {/* Byline */}
      <p className="font-sans font-normal text-[14px] text-white/40 tracking-[0.04em] mb-3">
        By{' '}
        <strong className="text-white/65 font-medium">{article.byline}</strong>
        {' · '}
        Published {article.publishedDate}
      </p>

      {/* Reading time */}
      <p className="font-sans font-normal text-[13px] text-white/25">
        {article.readingTime}
      </p>
    </header>
  );
}
