import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ArticleHero from '@/components/news/ArticleHero';
import ArticleHeader from '@/components/news/ArticleHeader';
import ArticleBody from '@/components/news/ArticleBody';
import RelatedArticles from '@/components/news/RelatedArticles';
import { ALL_ARTICLES } from '@/constants/news';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = ALL_ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: `${article.headline} — HKB Hotel Group`,
    description: article.summary,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = ALL_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <main className="bg-hkb-black overflow-x-hidden">
      <ArticleHero article={article} />
      <ArticleHeader article={article} />
      <ArticleBody article={article} />
      <RelatedArticles currentSlug={slug} />
    </main>
  );
}
