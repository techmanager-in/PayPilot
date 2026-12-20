import type { Metadata } from 'next';
import { InsightsBrowser } from '@/components/public/insights-browser';

export const metadata: Metadata = {
  title: 'Career Insights & Resources | People Pilot',
  description:
    'Hiring guides for optical and retail employers, interview preparation tips for candidates, and optical industry insights.',
};

export default async function CareerInsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ article?: string }>;
}) {
  const params = await searchParams;

  return (
    <div>
      <section className="border-b border-slate-200 bg-gradient-to-br from-[#0A2259] via-[#0F2F73] to-[#0B2866] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
            Career Insights &amp; Resources
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            Knowledge That Moves Careers Forward.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
            A dedicated resource hub for employers building specialist teams
            and professionals advancing their careers.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InsightsBrowser initialArticleId={params.article} />
        </div>
      </section>
    </div>
  );
}
