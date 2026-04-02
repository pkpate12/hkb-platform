import Link from 'next/link';
import NewsCard from '@/components/ui/NewsCard';
import ScrollReveal from '@/components/effects/ScrollReveal';

const NEWS_ITEMS = [
  {
    category: 'Transaction',
    date: 'Feb 2026',
    headline: '$73.5M Refinance for Florida Portfolio',
    summary:
      'HKB secured a $73.5 million refinance across four select-service hotels in the Greater Orlando and Tampa Bay markets, reflecting strong asset performance.',
  },
  {
    category: 'Acquisition',
    date: 'Jan 2026',
    headline: 'New Acquisition: 220-Key Resort in Hilton Head',
    summary:
      'The group expands its resort portfolio with a strategic acquisition on Hilton Head Island, targeting a full repositioning over 18 months.',
  },
  {
    category: 'Recognition',
    date: 'Dec 2025',
    headline: 'HKB Named Top 25 Hotel Management Company',
    summary:
      'Hotel Business Magazine recognized HKB Hotel Group as one of the Top 25 hotel management companies in North America for the third consecutive year.',
  },
];

const CARD_DELAYS = ['0.05s', '0.15s', '0.25s'];

export default function NewsSection() {
  return (
    <section className="w-full bg-hkb-black px-6 md:px-12 lg:px-[120px] pt-[80px] md:pt-[100px] lg:pt-[120px] pb-[80px] lg:pb-[100px]">
      {/* Header */}
      <ScrollReveal>
        <div className="flex justify-between items-center mb-14">
          <h2 className="font-sans font-bold text-[14px] text-hkb-gold uppercase tracking-[0.20em]">
            News &amp; Press
          </h2>
          <Link
            href="#"
            className="group inline-flex items-center gap-2 font-sans font-medium text-[14px] text-hkb-text-muted no-underline tracking-[0.04em] transition-colors duration-300 hover:text-hkb-gold"
          >
            View All{' '}
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </ScrollReveal>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {NEWS_ITEMS.map((item, i) => (
          <ScrollReveal key={item.headline} delay={CARD_DELAYS[i]}>
            <NewsCard
              category={item.category}
              date={item.date}
              headline={item.headline}
              summary={item.summary}
            />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
