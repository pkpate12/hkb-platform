import Link from 'next/link';
import type { NewsArticle, BodyBlock } from '@/constants/news';

function renderBlock(block: BodyBlock, index: number) {
  switch (block.type) {
    case 'lead':
      return (
        <p
          key={index}
          className="article-drop-cap font-sans font-normal text-[18px] md:text-[20px] leading-[1.75] text-hkb-white/85 mb-10"
        >
          {block.text}
        </p>
      );

    case 'p':
      return (
        <p
          key={index}
          className="font-sans font-normal text-[16px] md:text-[17px] leading-[1.85] text-hkb-text-body mb-7"
        >
          {block.text}
        </p>
      );

    case 'h3':
      return (
        <h3
          key={index}
          className="font-display font-bold text-[22px] md:text-[26px] leading-[1.3] tracking-[-0.01em] text-hkb-white mt-12 md:mt-16 mb-6"
        >
          {block.text}
        </h3>
      );

    case 'pullquote':
      return (
        <blockquote
          key={index}
          className="relative my-12 md:my-16 pl-6 md:pl-10 border-l-row border-hkb-silver-dark py-8 md:py-12"
        >
          <p className="font-display font-normal italic text-[22px] md:text-[26px] leading-[1.55] text-hkb-white mb-5">
            {block.text}
          </p>
          <cite className="font-sans font-medium text-[14px] text-hkb-silver-light not-italic">
            {block.attribution}
          </cite>
        </blockquote>
      );
  }
}

export default function ArticleBody({ article }: { article: NewsArticle }) {
  return (
    /*
     * max-w-180 maintains a professional reading measure (~75 chars).
     * px-4 md:px-8 snaps to the global grid at all breakpoints.
     */
    <div className="max-w-180 mx-auto px-4 md:px-8 pt-12 md:pt-16 pb-0">
      {/* Body blocks */}
      <article>{article.body.map((block, i) => renderBlock(block, i))}</article>

      {/* Tags */}
      <div className="flex flex-wrap items-center gap-3 mt-12 md:mt-16 pt-10 border-t border-hkb-border-divider">
        <span className="font-sans font-semibold text-[12px] text-hkb-white/30 uppercase tracking-[0.08em] mr-2">
          Tags
        </span>
        {article.tags.map((tag) => (
          <Link
            key={tag}
            href="/news"
            className="font-sans font-medium text-[12px] text-hkb-white/45 px-4 py-1.5 border border-[rgba(255,255,255,0.10)] no-underline transition-all duration-300 hover:border-[rgba(209,213,219,0.40)] hover:text-hkb-silver-light"
          >
            {tag}
          </Link>
        ))}
      </div>
    </div>
  );
}
