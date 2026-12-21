'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, Mail, Search } from 'lucide-react';
import { Tilt3DCard } from '@/components/public/motion-primitives';
import { Button } from '@/components/ui/button';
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
  const [newsletterEmail, setNewsletterEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);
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

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <div className="space-y-10">
      <search className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Insight categories"
        >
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
                    ? 'bg-[#08255A] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-[#08255A]'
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
              className="flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 pb-4">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-blue-50 px-2.5 py-1 font-semibold text-[#0095EB]">
                      {article.category}
                    </span>
                    <span className="text-slate-400">{article.readTime}</span>
                  </div>
                  <h2 className="mt-3 text-lg font-bold text-[#08255A]">
                    {article.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 px-6 py-4">
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0095EB] hover:text-[#08255A] cursor-pointer"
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

      {/* Subscribe Box */}
      <div className="rounded-3xl border border-blue-100 bg-[#F4F8FF] p-8">
        <div className="grid items-center gap-6 md:grid-cols-12">
          <div className="flex items-start gap-4 md:col-span-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#08255A] shadow-2xs ring-1 ring-blue-100">
              <Mail className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-[#08255A]">
                Subscribe to Career &amp; Hiring Insights
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Get the latest optical &amp; recruitment guides directly from
                People Pilot.
              </p>
            </div>
          </div>

          <div className="md:col-span-6">
            {subscribed ? (
              <p className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>
                  Thank you! You&apos;re subscribed for upcoming People Pilot
                  insights.
                </span>
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col gap-2 sm:flex-row"
              >
                <Input
                  type="email"
                  required
                  aria-label="Email address for newsletter"
                  placeholder="Your email address"
                  className="bg-white"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                />
                <Button
                  type="submit"
                  className="shrink-0 bg-[#08255A] hover:bg-[#10347A]"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>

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
              <p className="text-xs font-bold uppercase tracking-wider text-[#08255A]">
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
                className="inline-flex items-center gap-2 rounded-xl bg-[#08255A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#10347A]"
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
