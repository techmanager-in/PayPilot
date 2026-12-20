'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, Search } from 'lucide-react';
import { Tilt3DCard } from '@/components/public/motion-primitives';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
  CAREER_INSIGHTS_ARTICLES,
  type CareerInsightArticle,
} from '@/data/people-pilot-content';
import { cn } from '@/lib/utils/cn';

const CATEGORIES = [
  'All',
  'For Employers',
  'For Candidates',
  'Industry Insights',
] as const;

export function InsightsBrowser({
  initialArticleId,
}: {
  initialArticleId?: string;
}) {
  const [category, setCategory] =
    React.useState<(typeof CATEGORIES)[number]>('All');
  const [query, setQuery] = React.useState('');
  const [activeArticle, setActiveArticle] =
    React.useState<CareerInsightArticle | null>(() => {
      if (!initialArticleId) return null;
      return (
        CAREER_INSIGHTS_ARTICLES.find((a) => a.id === initialArticleId) ?? null
      );
    });

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = CAREER_INSIGHTS_ARTICLES.filter((article) => {
    if (category !== 'All' && article.category !== category) return false;
    if (!normalizedQuery) return true;
    return (
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.excerpt.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <div className="space-y-8">
      <search className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Insight categories">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={cn(
                  'rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm',
                  active
                    ? 'bg-[#0A2259] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-[#0A2259]'
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative sm:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
          <Input
            aria-label="Search career insights"
            placeholder="Search insights..."
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </search>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center text-sm text-slate-500">
          No insights match your filter.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <Tilt3DCard
              key={article.id}
              className="flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-blue-50 px-2.5 py-1 font-semibold text-[#0095EB]">
                    {article.category}
                  </span>
                  <span className="text-slate-400">{article.readTime}</span>
                </div>
                <h2 className="mt-4 text-lg font-bold text-[#0A2259]">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0095EB] hover:text-[#0A2259] cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Read Full Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      )}

      <Dialog
        open={activeArticle !== null}
        onClose={() => setActiveArticle(null)}
        title={activeArticle?.title ?? ''}
        description={
          activeArticle
            ? `${activeArticle.category} • ${activeArticle.readTime}`
            : undefined
        }
        className="max-w-2xl"
      >
        {activeArticle && (
          <div className="space-y-4 text-sm leading-relaxed text-slate-700">
            <p>{activeArticle.excerpt}</p>

            <div className="rounded-xl border border-blue-100 bg-blue-50/40 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0A2259]">
                Key Takeaways
              </p>
              <ul className="mt-3 space-y-2.5">
                {activeArticle.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0095EB]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
              <Link
                href={
                  activeArticle.category === 'For Employers'
                    ? '/register?role=employer'
                    : '/register?role=employee'
                }
                className="inline-flex items-center gap-2 rounded-xl bg-[#0A2259] px-4 py-2 text-xs font-semibold text-white hover:bg-[#143782]"
              >
                <span>
                  {activeArticle.category === 'For Employers'
                    ? 'Hire Talent With People Pilot'
                    : 'Submit Your CV'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
