import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getPost, formatPostDate } from '@/lib/sanity.fetch';
import { urlFor } from '@/lib/sanity.image';
import PortableTextBody from '@/components/news/PortableTextBody';
import ArticleHero from '@/components/news/ArticleHero';
import ArticleHeader from '@/components/news/ArticleHeader';
import ArticleBody from '@/components/news/ArticleBody';
import RelatedArticles from '@/components/news/RelatedArticles';
import { ALL_ARTICLES } from '@/constants/news';
import { resolveDomain, BRAND } from '@/lib/domain';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = BRAND[await resolveDomain()];
  const post = await getPost(slug);
  if (post) {
    return {
      title: `${post.title} — ${brand}`,
      description: post.excerpt,
    };
  }
  const article = ALL_ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: `${article.headline} — ${brand}`,
    description: article.summary,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;

  // ── Sanity post ───────────────────────────────────────────────────────────
  const post = await getPost(slug);

  if (post) {
    const imageSrc = post.previewImageSrc
      ? post.previewImageSrc
      : post.image
        ? urlFor(post.image).width(1440).height(810).url()
        : null;

    return (
      <main className="bg-hkb-black pb-24">

        {/* ── Back button ──────────────────────────────────────────────── */}
        <div className="pt-40 md:pt-44 px-4 md:px-12 lg:px-12 xl:px-[120px] mb-10">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 font-sans text-[13px] text-zinc-400 no-underline transition-colors duration-200 hover:text-hkb-white"
          >
            ← Back to News
          </Link>
        </div>

        {/* ── Header ───────────────────────────────────────────────────── */}
        <header className="px-4 md:px-12 lg:px-12 xl:px-[120px] mb-8">
          {/* Category + date */}
          <div className="flex items-center gap-3 mb-6">
            <span className="font-sans font-bold text-[11px] uppercase tracking-[0.16em] text-hkb-silver-light">
              {post.category}
            </span>
            <span className="text-hkb-white/20 text-[11px]">·</span>
            <span className="font-sans text-[12px] text-zinc-500 uppercase tracking-[0.08em]">
              {formatPostDate(post.publishedDate)}
            </span>
            {post.readTime && (
              <>
                <span className="text-hkb-white/20 text-[11px]">·</span>
                <span className="font-sans text-[12px] text-zinc-500 uppercase tracking-[0.08em]">
                  {post.readTime} min read
                </span>
              </>
            )}
          </div>

          {/* Title */}
          <h1 className="font-display font-bold italic text-[36px] md:text-[52px] lg:text-[64px] leading-[1.1] tracking-[-0.02em] text-hkb-white w-full">
            {post.title}
          </h1>
        </header>

        {/* ── Full-width image ─────────────────────────────────────────── */}
        {imageSrc && (
          <div className="px-4 md:px-12 lg:px-12 xl:px-[120px] mb-14">
            <div className="w-full aspect-video relative overflow-hidden">
              <Image
                src={imageSrc}
                alt={post.image?.alt ?? post.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) calc(100vw - 160px), 1200px"
                className="object-cover"
              />
            </div>
          </div>
        )}

        {/* ── Body ─────────────────────────────────────────────────────── */}
        {post.body && post.body.length > 0 ? (
          <PortableTextBody value={post.body} />
        ) : (
          <div className="max-w-3xl mx-auto px-4 md:px-8">
            <p className="font-sans text-[17px] leading-[1.9] text-zinc-300">
              {post.excerpt}
            </p>
          </div>
        )}

        <div className="mt-20">
          <RelatedArticles currentSlug={slug} />
        </div>
      </main>
    );
  }

  // ── Static fallback ───────────────────────────────────────────────────────
  const article = ALL_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <main className="bg-hkb-black">
      <ArticleHero article={article} />
      <ArticleHeader article={article} />
      <ArticleBody article={article} />
      <RelatedArticles currentSlug={slug} />
    </main>
  );
}
