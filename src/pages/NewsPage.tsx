import { useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import type { NewsArticle, NewsCategory, SiteSettings } from '../types';
import { NEWS_CATEGORIES } from '../lib/data';
import { Reveal } from '../components/Reveal';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface NewsPageProps {
  news: NewsArticle[];
  settings: SiteSettings;
}

export function NewsPage({ news, settings }: NewsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('All');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? news
      : news.filter((item) => item.category === selectedCategory);

  return (
    <div className="page-enter">
      <section className="border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-6">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
              Agriculture News &amp; Information
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-neutral-950">
              Official portals, schemes, and verified bulletins.
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              We do not publish fabricated news headlines or invented market rumors. Browse
              verified Government of India agricultural portals and bulletins published directly by
              Bhuputra administrators.
            </p>
          </div>

          <div className="border border-neutral-200 bg-neutral-50 p-4 flex items-start gap-3 text-xs sm:text-sm text-neutral-700">
            <Info className="w-4 h-4 stroke-[1.75] shrink-0 mt-0.5 text-neutral-950" />
            <p>{settings.newsApiNote}</p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2" role="tablist" aria-label="News categories">
            {NEWS_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-neutral-950 text-white border-neutral-950'
                      : 'bg-white text-neutral-700 border-neutral-300 hover:border-neutral-950'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          {filtered.length === 0 ? (
            <div className="bg-white border border-neutral-200 p-10 text-center space-y-2">
              <p className="font-serif text-xl text-neutral-950">
                No entries in &ldquo;{selectedCategory}&rdquo; yet.
              </p>
              <p className="text-sm text-neutral-600">
                Administrators can add verified bulletins for this category inside the Admin Console.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item, idx) => (
                <Reveal key={item.id} delay={((idx % 3) + 1) as 1 | 2 | 3}>
                  <article
                    data-photo-card=""
                    className="group h-full flex flex-col border border-neutral-200 bg-white"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-neutral-100">
                      <ImageWithFallback
                        imageKey={item.imageKey || 'heroSmartAgriculture'}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <p className="text-xs text-neutral-500">
                          {item.category} · {item.date}
                        </p>
                        <h2 className="font-serif text-lg font-medium leading-snug text-neutral-950">
                          {item.title}
                        </h2>
                        <p className="text-sm text-neutral-600 leading-relaxed">{item.summary}</p>
                      </div>
                      <div className="pt-4 border-t border-neutral-100 flex items-center justify-between gap-3">
                        <span className="text-xs font-mono text-neutral-500 truncate">
                          {item.source}
                        </span>
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-neutral-950 hover:text-neutral-600 whitespace-nowrap shrink-0"
                          >
                            <span>Read More</span>
                            <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75]" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setActiveArticle(item)}
                            className="text-xs font-medium text-neutral-950 underline underline-offset-4 hover:text-neutral-600 whitespace-nowrap shrink-0"
                          >
                            Read More
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveArticle(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="modal-enter max-w-2xl w-full bg-white border border-neutral-200 p-6 sm:p-8 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs text-neutral-500">
              {activeArticle.category} · {activeArticle.source} · {activeArticle.date}
            </p>
            <h2 className="font-serif text-2xl font-medium text-neutral-950">
              {activeArticle.title}
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed whitespace-pre-line">
              {activeArticle.summary}
            </p>
            <div className="pt-4 border-t border-neutral-200 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-4 py-2 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
