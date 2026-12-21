'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Factory,
  Glasses,
  HeartPulse,
  ShoppingBag,
} from 'lucide-react';
import { INDUSTRIES_DATA } from '@/data/people-pilot-content';
import { cn } from '@/lib/utils/cn';

function renderTabIcon(slug: string, active: boolean) {
  const cls = cn('h-5 w-5', active ? 'text-white' : 'text-[#0095EB]');
  switch (slug) {
    case 'optical-eyewear':
      return <Glasses className={cls} aria-hidden="true" />;
    case 'retail-fmcg':
      return <ShoppingBag className={cls} aria-hidden="true" />;
    case 'healthcare':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'manufacturing':
      return <Factory className={cls} aria-hidden="true" />;
    default:
      return <Building2 className={cls} aria-hidden="true" />;
  }
}

export function IndustriesShowcase() {
  const [selectedSlug, setSelectedSlug] = React.useState(
    INDUSTRIES_DATA[0]?.slug ?? 'optical-eyewear'
  );

  const active =
    INDUSTRIES_DATA.find((i) => i.slug === selectedSlug) ?? INDUSTRIES_DATA[0];

  if (!active) return null;

  return (
    <div className="space-y-10">
      {/* 5 Interactive Sector Selector Cards */}
      <div
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        role="tablist"
        aria-label="Industry verticals"
      >
        {INDUSTRIES_DATA.map((ind) => {
          const isActive = ind.slug === active.slug;
          return (
            <button
              key={ind.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedSlug(ind.slug)}
              className={cn(
                'flex flex-col items-center justify-center gap-2.5 rounded-2xl border p-4 text-center transition-all cursor-pointer',
                isActive
                  ? 'border-[#08255A] bg-[#08255A] text-white shadow-md'
                  : 'border-slate-200 bg-white text-[#08255A] hover:border-[#0095EB]/50 hover:bg-blue-50/50'
              )}
            >
              {renderTabIcon(ind.slug, isActive)}
              <span className="text-xs font-bold sm:text-sm">
                {ind.shortTitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Featured Split Detail Card */}
      <div className="grid items-center gap-8 rounded-3xl border border-blue-100 bg-[#F8FBFF] p-6 sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0095EB] shadow-2xs">
            {active.badge}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold text-[#08255A] sm:text-3xl">
            {active.title}
          </h2>
          <p className="mt-1.5 text-sm font-semibold text-[#0095EB]">
            {active.tagline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {active.overview}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/industries/${active.slug}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#08255A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#10347A]"
            >
              <span>Explore Roles &amp; Details</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/register?role=employer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-[#08255A] hover:bg-slate-50"
            >
              <span>Hire {active.shortTitle} Talent</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border-4 border-white shadow-lg">
            <Image
              src={active.image}
              alt={active.title}
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Roles We Specialise In */}
      <div>
        <h3 className="text-xl font-extrabold text-[#08255A]">
          Roles We Specialise In ({active.shortTitle})
        </h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {active.roleCategories.slice(0, 4).map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
            >
              <h4 className="text-sm font-bold text-[#08255A]">
                {group.category}
              </h4>
              <ul className="mt-3 space-y-1.5">
                {group.roles.slice(0, 4).map((role) => (
                  <li
                    key={role}
                    className="flex items-center gap-2 text-xs text-slate-600"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#0095EB]"
                    />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
