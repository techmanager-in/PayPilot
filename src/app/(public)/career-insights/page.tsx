import type { Metadata } from 'next';
import Image from 'next/image';
import { InsightsBrowser } from '@/components/public/insights-browser';

export const metadata: Metadata = {
  title: 'Career Insights & Resources | People Pilot',
  description:
    'Industry trends, hiring tips, and career advice from the People Pilot team.',
};

export default async function CareerInsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ article?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="bg-white">
      {/* Split Light Hero */}
      <section className="bg-gradient-to-br from-[#F4F8FF] via-white to-[#EAF2FF] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0095EB]">
                Career Insights
              </span>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#08255A] sm:text-5xl">
                Stay Informed.{' '}
                <span className="text-[#0095EB]">Stay Ahead.</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Industry trends, hiring tips, and career advice from the People
                Pilot team.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto aspect-[16/10] max-w-xl overflow-hidden rounded-3xl border-4 border-white shadow-xl">
                <Image
                  src="/images/insights-desk.png"
                  alt="Career insights workspace and industry guides"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50/70 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InsightsBrowser initialArticleId={params.article} />
        </div>
      </section>
    </div>
  );
}
