import Image from 'next/image';
import Link from 'next/link';
import type { NewsArticle } from '@/constants/news';

export default function ArticleHero({ article }: { article: NewsArticle }) {
  return (
    <section className="relative w-full h-[380px] md:h-[480px] lg:h-[600px] overflow-hidden">
      <Image
        src={article.src}
        alt={article.alt}
        fill
        priority
        className="object-cover object-[center_40%]"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(5,5,5,1) 0%, rgba(5,5,5,0.7) 30%, rgba(5,5,5,0.2) 60%, rgba(5,5,5,0.1) 100%)',
        }}
      />

      {/* Back link — snaps to HKB grid */}
      <Link
        href="/news"
        className="absolute top-[90px] md:top-[110px] lg:top-[110px] left-4 md:left-20 lg:left-[120px] z-10 inline-flex items-center gap-2 font-sans font-medium text-[13px] text-white/50 tracking-[0.04em] no-underline transition-colors duration-300 hover:text-hkb-gold min-h-[44px]"
      >
        ← Back to News &amp; Press
      </Link>

      {/* Category + date — snaps to HKB grid */}
      <div className="absolute bottom-8 md:bottom-12 left-4 md:left-20 lg:left-[120px] z-[2] flex items-center gap-4">
        <span className="font-sans font-bold text-[12px] text-hkb-gold uppercase tracking-[0.10em] px-4 py-1.5 border border-[rgba(197,160,89,0.35)]">
          {article.category}
        </span>
        <span className="text-[rgba(255,255,255,0.15)] text-[12px]">|</span>
        <span className="font-sans font-bold text-[12px] text-hkb-gold uppercase tracking-[0.10em]">
          {article.date}
        </span>
      </div>
    </section>
  );
}
