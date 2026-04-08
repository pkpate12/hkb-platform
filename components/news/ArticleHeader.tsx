import type { NewsArticle } from '@/constants/news';

export default function ArticleHeader({ article }: { article: NewsArticle }) {
  return (
    <header className="pt-12 md:pt-16 lg:pt-20 w-full px-4 md:px-8 text-left">
      <h1 className="font-display font-bold text-[28px] md:text-[38px] lg:text-[48px] leading-[1.2] tracking-[-0.01em] text-hkb-white mb-8 w-full">
        {article.headline}
      </h1>

      {/* Gold divider */}
      <div className="w-14 h-0.5 bg-blue-accent mb-10" />

      {/* Byline */}
      <p className="font-sans font-normal text-[14px] text-hkb-white/40 tracking-[0.04em] mb-3 text-left">
        By{' '}
        <strong className="text-hkb-white/65 font-medium">{article.byline}</strong>
        {' · '}
        Published {article.publishedDate}
      </p>

      {/* Reading time */}
      <p className="font-sans font-normal text-[13px] text-hkb-white/25">
        {article.readingTime}
      </p>
    </header>
  );
}
