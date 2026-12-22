'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { adminSignInAction } from '@/actions/auth.actions';
import { BrandLogo } from '@/components/ui/brand-logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/toaster';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [isPending, startTransition] = React.useTransition();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    startTransition(async () => {
      const result = await adminSignInAction({ email, password });
      if (!result.success) {
        setError(result.error);
        toast.error(result.error);
        return;
      }

      toast.success('Signed in to People Pilot Admin Console.');
      router.push(result.data.redirectTo);
      router.refresh();
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl md:grid-cols-12">
        <div className="flex flex-col justify-between bg-gradient-to-br from-[#0F2B5B] via-[#0B2249] to-[#081733] p-8 text-white md:col-span-5">
          <div>
            <Link href="/">
              <BrandLogo variant="light" layout="stacked" size="md" />
            </Link>
          </div>

          <div className="my-10">
            <h1 className="text-2xl font-bold tracking-tight">Admin Console</h1>
            <p className="mt-2 text-sm leading-relaxed text-blue-100">
              Manage talent. Filter registered candidates by industry,
              experience, age, and expected salary, and connect matches with
              employers.
            </p>
          </div>

          <p className="text-xs text-blue-200/80">
            Authorized People Pilot Administrators only.
          </p>
        </div>

        <div className="p-8 sm:p-10 md:col-span-7">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-[#0F2B5B]">Admin Login</h2>
            <p className="mt-1 text-sm text-slate-500">Welcome back!</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700"
              >
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="admin_email"
                className="block text-sm font-medium text-slate-700"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input
                  id="admin_email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  spellCheck={false}
                  required
                  placeholder="admin@peoplepilot.com"
                  className="pl-9"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="admin_password"
                  className="block text-sm font-medium text-slate-700"
                >
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-semibold text-[#1D6CE0] hover:text-[#0F2B5B]"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input
                  id="admin_password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  placeholder="••••••••"
                  className="pl-9 pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-pressed={showPassword}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="mt-2 w-full bg-[#0F2B5B] py-2.5 hover:bg-[#173b7a]"
              isLoading={isPending}
            >
              <span>Login</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#0F2B5B]">
              &larr; Back to People Pilot
            </Link>
            <Link
              href="/login"
              className="font-medium text-[#1D6CE0] hover:text-[#0F2B5B]"
            >
              Employee / Employer Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
