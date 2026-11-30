import Image from 'next/image';
import Link from 'next/link';
import type { SanityPost } from '@/lib/sanity.fetch';
import { urlFor } from '@/lib/sanity.image';
import { formatPostDate } from '@/lib/sanity.fetch';

export default function NewsHero({ post }: { post: SanityPost }) {
  const imageSrc = post.previewImageSrc
    ? post.previewImageSrc
    : post.image
      ? urlFor(post.image).width(1600).height(900).url()
      : null;

  return (
    <article
      className="reveal-on-scroll px-4 md:px-12 lg:px-12 xl:px-[120px] mb-12 md:mb-20"
      style={{ contain: 'layout paint style' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] lg:min-h-120">
        {/* Image panel */}
        <div className="relative overflow-hidden h-65 md:h-90 lg:h-full bg-[#111]">
          {imageSrc && (
            <Image
              src={imageSrc}
              alt={post.image?.alt ?? post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-center"
            />
          )}
          {/* Right-edge gradient fade — desktop only */}
          <div
            className="hidden lg:block absolute inset-y-0 right-0 w-25 pointer-events-none z-1"
            style={{ background: 'linear-gradient(to left, #050505, transparent)' }}
          />
        </div>

        {/* Content panel */}
        <div className="bg-[#0A0B0F] border border-[rgba(255,255,255,0.06)] lg:border-l-0 px-6 py-8 md:px-8 md:py-10 lg:px-14 lg:py-14 flex flex-col justify-center">
          {/* Badge */}
          <div className="mb-6">
            <span className="font-sans font-bold text-[11px] uppercase tracking-[0.16em] text-hkb-silver-light border border-hkb-silver-dark px-3 py-1.5">
              Featured
            </span>
          </div>

          {/* Date */}
          <p className="font-sans font-normal text-[12px] text-hkb-text-faded uppercase tracking-widest mb-4">
            {formatPostDate(post.publishedDate)}
          </p>

          {/* Headline */}
          <h2 className="font-display font-bold italic text-[22px] md:text-[24px] lg:text-[26px] leading-[1.3] text-hkb-white mb-5">
            {post.title}
          </h2>

          {/* Summary */}
          <p className="font-sans font-normal text-[14px] leading-[1.7] text-hkb-text-body mb-8">
            {post.excerpt}
          </p>

          {/* Read link */}
          <Link href={`/news/${post.slug}`} className="no-underline">
            <div className="flex items-center gap-3">
              <span className="font-sans font-semibold text-[13px] uppercase tracking-widest text-hkb-white transition-colors duration-300 hover:text-hkb-silver-light cursor-pointer">
                Read Article
              </span>
              <span className="w-8 h-8 flex items-center justify-center border border-[rgba(255,255,255,0.20)] text-hkb-white/60 text-[14px] transition-all duration-300 hover:border-hkb-silver-dark hover:text-hkb-silver-light">
                +
              </span>
            </div>
          </Link>
        </div>
      </div>
    </article>
  );
}
