import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

const portals = [
  {
    title: 'Employee Portal',
    subtitle: 'For Professionals & Contractors',
    icon: UserCheck,
    description:
      'Build a verified talent profile with skills, compensation expectations, availability status, and private resume uploads. Review and accept or reject offers in one place.',
    cta: 'Join as Talent',
    href: '/register?role=employee',
    highlights: [
      'Private resume storage via signed URLs',
      'Real-time availability & rate visibility',
      'Direct offer acceptance workflow',
    ],
  },
  {
    title: 'Employer Portal',
    subtitle: 'For Hiring Companies & Teams',
    icon: Building2,
    description:
      'Set up your company profile, search available professionals by skill and experience, send structured hiring offers, and track active engagements from offer to completion.',
    cta: 'Hire Talent',
    href: '/register?role=employer',
    highlights: [
      'GIN-indexed skill & experience filtering',
      'Structured full-time, part-time & contract offers',
      'End-to-end hiring pipeline tracking',
    ],
  },
  {
    title: 'Admin Governance',
    subtitle: 'For Platform Operators',
    icon: ShieldCheck,
    description:
      'Monitor platform-wide KPIs via a single-query RPC, verify talent and companies, enforce account suspensions, and inspect immutable administrative audit logs.',
    cta: 'Sign In as Admin',
    href: '/login',
    highlights: [
      'Database-enforced dual-layer RBAC & RLS',
      'One-click verify & suspend controls',
      'Immutable audit trail for every admin action',
    ],
  },
];

export default function LandingPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">
              Dual-Layer RBAC &amp; PostgreSQL RLS
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              One unified platform for talent, employers, and workforce governance.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              PayPilot connects verified professionals with hiring teams through
              strictly isolated role portals—backed by Supabase PostgreSQL Row
              Level Security, private document storage, and full auditability.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
              >
                Create Account
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50"
              >
                Sign In to Portal
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Three Isolated Portals. One Codebase.
          </h2>
          <p className="mt-2 text-slate-600">
            Every route group, Server Action, and SQL policy enforces strict
            tenant and role boundaries.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {portals.map((portal) => {
            const Icon = portal.icon;
            return (
              <div
                key={portal.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-indigo-600">
                    {portal.subtitle}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-slate-900">
                    {portal.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {portal.description}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {portal.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-slate-100 pt-5">
                  <Link
                    href={portal.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    {portal.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
