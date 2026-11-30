import Link from 'next/link';

interface NewsCardProps {
  category: string;
  date: string;
  headline: string;
  summary: string;
  href?: string;
}

export default function NewsCard({ category, date, headline, summary, href = '#' }: NewsCardProps) {
  return (
    <Link href={href} className="group block h-full no-underline">
      <article data-tilt="6" className="hkb-tile h-full bg-hkb-bg-card p-[40px_36px] border border-transparent transition-all duration-450 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] cursor-pointer group-hover:border-[#3B75F2] group-hover:shadow-[0_0_20px_rgba(42,98,212,0.15)]">
        <div className="font-sans font-bold text-[11px] text-hkb-text-whisper uppercase tracking-[0.12em] mb-4">
          {category}
        </div>
        <div className="font-sans font-bold text-[13px] text-hkb-silver-light uppercase tracking-[0.08em] mb-5">
          {date}
        </div>
        <h3 className="font-display font-bold text-[24px] leading-[1.3] tracking-[-0.01em] text-hkb-white mb-4 transition-colors duration-300 group-hover:text-hkb-silver-light">
          {headline}
        </h3>
        <p className="font-sans font-normal text-[15px] leading-[1.6] text-hkb-text-body mb-7 line-clamp-2">
          {summary}
        </p>
        <span className="inline-flex items-center gap-1.5 font-sans font-semibold text-[12px] text-hkb-text-faded uppercase tracking-[0.08em] transition-colors duration-300 group-hover:text-hkb-silver-light">
          Read More <span>→</span>
        </span>
      </article>
    </Link>
  );
}
