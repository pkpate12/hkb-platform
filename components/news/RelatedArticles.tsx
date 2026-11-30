import Link from "next/link";
import Image from "next/image";
import { getRelatedPosts, formatPostDate, type SanityPost } from "@/lib/sanity.fetch";
import { urlFor } from "@/lib/sanity.image";
import { resolveDomain } from "@/lib/domain";

export default async function RelatedArticles({
  currentSlug,
}: {
  currentSlug: string;
}) {
  const page = await resolveDomain();
  const related = await getRelatedPosts(currentSlug, page);

  if (related.length === 0) return null;

  return (
    <section className="px-4 md:px-12 lg:px-12 xl:px-[120px] pt-15 md:pt-20 lg:pt-30 pb-20 md:pb-30 lg:pb-40 border-t border-hkb-border-divider mt-16 md:mt-24">
      {/* Header */}
      <div className="flex justify-between items-center mb-10 md:mb-14">
        <p className="font-sans font-bold text-[14px] text-hkb-silver-light uppercase tracking-[0.20em]">
          Related Articles
        </p>
        <Link
          href="/news"
          className="font-sans font-medium text-[14px] text-hkb-white/50 no-underline tracking-[0.04em] transition-colors duration-300 hover:text-hkb-silver-light"
        >
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {related.map((post) => (
          <RelatedCard key={post._id} post={post} />
        ))}
      </div>
    </section>
  );
}

function RelatedCard({ post }: { post: SanityPost }) {
  const imageSrc = post.image
    ? urlFor(post.image).width(600).height(338).url()
    : null;

  return (
    <Link
      href={`/news/${post.slug}`}
      className="group relative block no-underline cursor-pointer transition-transform duration-450 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:-translate-y-1"
    >
      {/* Gold bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-accent origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-x-100 z-2" />

      {/* Image */}
      <div className="relative aspect-video overflow-hidden bg-[#111]">
        {imageSrc && (
          <Image
            src={imageSrc}
            alt={post.image?.alt ?? post.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-600 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.05]"
          />
        )}
        {/* Bottom gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(5,5,5,0.45) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Body */}
      <div className="pt-6 pb-2">
        <p className="font-sans font-bold text-[12px] text-hkb-silver-light uppercase tracking-[0.08em] mb-3">
          {formatPostDate(post.publishedDate)}
          <span className="text-hkb-white/15 mx-2.5 font-normal">|</span>
          {post.category}
        </p>
        <h3 className="font-display font-bold text-[18px] md:text-[20px] leading-[1.35] tracking-[-0.01em] text-hkb-white transition-colors duration-300 group-hover:text-hkb-white/90">
          {post.title}
        </h3>
      </div>
    </Link>
  );
}
