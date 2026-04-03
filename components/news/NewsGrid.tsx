'use client';

import { useState } from 'react';
import NewsPageCard from '@/components/news/NewsPageCard';
import { NEWS_FILTERS, type NewsCategory } from '@/constants/news';
import type { SanityPost } from '@/lib/sanity.fetch';

export default function NewsGrid({ posts }: { posts: SanityPost[] }) {
  const [activeFilter, setActiveFilter] = useState<NewsCategory>('All');

  const filtered =
    activeFilter === 'All'
      ? posts
      : posts.filter((p) => p.category === activeFilter);

  return (
    <section className="px-4 md:px-12 lg:px-12 xl:px-[120px] pb-[80px] md:pb-[120px] lg:pb-[160px]">
      {/* Filter bar */}
      <div className="flex items-center justify-between border-b border-hkb-border-divider mb-14">
        <div className="flex gap-0 overflow-x-auto scrollbar-none">
          {NEWS_FILTERS.map((f) => {
            const isActive = activeFilter === f.value;
            return (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`relative font-sans font-bold text-[12px] uppercase tracking-[0.16em] px-5 lg:px-6 py-4 min-h-[44px] border-none bg-transparent cursor-pointer transition-colors duration-[350ms] whitespace-nowrap ${
                  isActive ? 'text-hkb-white' : 'text-hkb-text-ghost hover:text-hkb-white/65'
                }`}
              >
                {f.label}
                {/* Gold underline indicator */}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[2px] bg-hkb-gold origin-left transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
        <span className="font-sans font-normal text-[12px] text-hkb-text-faded uppercase tracking-[0.06em] shrink-0 pl-4">
          {filtered.length} Article{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div
        key={activeFilter}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 animate-fade-up"
      >
        {filtered.map((post) => (
          <div key={post._id}>
            <NewsPageCard article={post} />
          </div>
        ))}
      </div>
    </section>
  );
}
