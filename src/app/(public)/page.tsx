import Link from 'next/link';
import {
  ArrowRight,
  BellRing,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  FileUp,
  MessageSquare,
  Sparkles,
  UserCheck,
} from 'lucide-react';

const portals = [
  {
    title: 'For Employees',
    subtitle: 'Find the right job',
    icon: UserCheck,
    description:
      'Create your candidate profile in minutes with your experience, phone number, past work history, expected salary, and CV upload.',
    cta: 'Employee Registration',
    href: '/register?role=employee',
    highlights: [
      'Guided signup with CV upload & past experience',
      'Personal dashboard with profile & activity status',
      'Direct messages & job match updates from our team',
    ],
  },
  {
    title: 'For Employers',
    subtitle: 'Hire the best talent',
    icon: Building2,
    description:
      'Business owners sign up with email and password, post detailed hiring requirements, and get notified as soon as matches are ready.',
    cta: 'Employer Sign Up',
    href: '/register?role=employer',
    highlights: [
      'Post requirements with skills, experience & budget',
      'Instant match notifications & "we will connect soon" alerts',
      'Direct messaging channel with the People Pilot team',
    ],
  },
];

export default function LandingPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-white via-sky-50/40 to-blue-50/70">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-[#1D6CE0]">
                People Pilot Recruitment Agency
              </span>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#0F2B5B] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
                Find Your Next Opportunity with{' '}
                <span className="text-[#1D6CE0]">People Pilot</span>
              </h1>
              <p className="mt-4 text-xl font-semibold text-slate-800">
                Connect. Hire. Grow.
              </p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                A dedicated recruitment platform bringing talented job seekers
                and hiring business owners together—from CV registration to
                verified candidate matches.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/register?role=employee"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F2B5B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#173b7a]"
                >
                  <span>Join as Employee</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/register?role=employer"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#0F2B5B] shadow-xs transition-colors hover:bg-blue-50/60"
                >
                  <span>Hire Talent (Employer)</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-xl shadow-blue-900/5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1D6CE0]">
                  How People Pilot Works
                </p>
                <div className="mt-4 space-y-4">
                  <div className="flex items-start gap-3.5 rounded-xl bg-slate-50 p-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-[#1D6CE0]">
                      <FileUp className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        1. Candidates Register &amp; Upload CV
                      </p>
                      <p className="text-xs text-slate-600">
                        Enter experience, phone, age, industry, expected salary,
                        and CV in one onboarding form.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-xl bg-slate-50 p-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                      <BriefcaseBusiness className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        2. Employers Post Requirements
                      </p>
                      <p className="text-xs text-slate-600">
                        Owners sign up and specify role, industry, skills, and
                        salary budget.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-xl bg-slate-50 p-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        3. Tailored Matching &amp; Fast Connections
                      </p>
                      <p className="text-xs text-slate-600">
                        People Pilot matches your requirements with qualified
                        candidates and notifies you as soon as you can connect.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs font-medium text-emerald-900">
                    <span className="inline-flex items-center gap-2">
                      <BellRing className="h-4 w-4 text-emerald-600" />
                      Match Found! We will connect you soon.
                    </span>
                    <MessageSquare className="h-4 w-4 text-emerald-600" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-[#0F2B5B] sm:text-3xl">
            Built for Job Seekers &amp; Employers
          </h2>
          <p className="mt-2 text-slate-600">
            Dedicated portals for candidates looking for their next role and
            employers hiring vetted talent.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {portals.map((portal) => {
            const Icon = portal.icon;
            return (
              <div
                key={portal.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1D6CE0]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#1D6CE0]">
                    {portal.subtitle}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-[#0F2B5B]">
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
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D6CE0] hover:text-[#0F2B5B]"
                  >
                    <span>{portal.cta}</span>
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
