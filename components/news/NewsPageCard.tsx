import Link from 'next/link';
import Image from 'next/image';
import type { SanityPost } from '@/lib/sanity.fetch';
import { urlFor } from '@/lib/sanity.image';
import { formatPostDate } from '@/lib/sanity.fetch';

export default function NewsPageCard({ article }: { article: SanityPost }) {
  const imageSrc = article.image
    ? urlFor(article.image).width(800).height(440).url()
    : null;

  return (
    <Link href={`/news/${article.slug}`} className="no-underline">
    <article className="group relative bg-hkb-bg-card flex flex-col overflow-hidden cursor-pointer transition-all duration-[400ms] hover:-translate-y-1">
      {/* Gold bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-hkb-gold origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-x-100 z-[2]"
      />

      {/* Image */}
      <div className="relative h-[220px] overflow-hidden flex-shrink-0 bg-[#111]">
        {imageSrc && (
          <Image
            src={imageSrc}
            alt={article.image?.alt ?? article.title}
            fill
            className="object-cover object-center transition-transform duration-[600ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.04]"
          />
        )}
        {/* Category tag overlay */}
        <span
          className="absolute top-4 left-4 z-[1] font-sans font-bold text-[10px] uppercase tracking-[0.12em] text-hkb-white px-2.5 py-1.5"
          style={{ background: 'rgba(5,5,5,0.65)', backdropFilter: 'blur(6px)' }}
        >
          {article.category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 px-8 py-8">
        {/* Meta line */}
        <p className="font-sans font-normal text-[11px] uppercase tracking-[0.10em] text-hkb-gold mb-3">
          {formatPostDate(article.publishedDate)}
          <span className="mx-2 text-hkb-text-faded">|</span>
          {article.category}
        </p>

        {/* Headline */}
        <h3 className="font-display font-bold italic text-[20px] leading-[1.35] text-hkb-white mb-3 line-clamp-3">
          {article.title}
        </h3>

        {/* Summary */}
        <p className="font-sans font-normal text-[13px] leading-[1.7] text-hkb-text-body line-clamp-3">
          {article.excerpt}
        </p>
      </div>
    </article>
    </Link>
  );
}
