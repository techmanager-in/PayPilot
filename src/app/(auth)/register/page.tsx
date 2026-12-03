'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Building2, CheckCircle2, UserCheck } from 'lucide-react';
import { signUpAction } from '@/actions/auth.actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/toaster';
import { cn } from '@/lib/utils/cn';
import type { PublicSignupRole } from '@/types/domain.types';

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = React.useState<PublicSignupRole>('employee');

  React.useEffect(() => {
    const paramRole = new URLSearchParams(window.location.search).get('role');
    if (paramRole === 'employer') {
      setRole('employer');
    }
  }, []);
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [fullName, setFullName] = React.useState('');
  const [companyName, setCompanyName] = React.useState('');
  const [contactName, setContactName] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const [verificationSent, setVerificationSent] = React.useState(false);
  const [isPending, startTransition] = React.useTransition();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    startTransition(async () => {
      const result = await signUpAction({
        email,
        password,
        role,
        full_name: role === 'employee' ? fullName : undefined,
        company_name: role === 'employer' ? companyName : undefined,
        contact_name: role === 'employer' ? contactName : undefined,
      });

      if (!result.success) {
        setError(result.error);
        toast.error(result.error);
        return;
      }

      if (result.data.requiresEmailVerification) {
        setVerificationSent(true);
        toast.success('Check your inbox to confirm your email address.');
        return;
      }

      toast.success('Account created! Welcome to PayPilot.');
      router.push(result.data.redirectTo);
      router.refresh();
    });
  };

  if (verificationSent) {
    return (
      <Card>
        <CardHeader>
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <CardTitle className="text-center">Verify your email</CardTitle>
          <CardDescription className="text-center">
            We sent a confirmation link to <strong>{email}</strong>. Click the
            link in your inbox to activate your{' '}
            <span className="capitalize font-medium">{role}</span> account.
          </CardDescription>
        </CardHeader>
        <CardFooter className="justify-center">
          <Link
            href="/login"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Return to Sign In
          </Link>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create your PayPilot account</CardTitle>
        <CardDescription>
          Choose whether you are registering as talent or a hiring company.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
              {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Account role">
            <button
              type="button"
              onClick={() => setRole('employee')}
              className={cn(
                'flex flex-col items-start rounded-xl border p-3.5 text-left transition-all cursor-pointer',
                role === 'employee'
                  ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              )}
            >
              <UserCheck
                className={cn(
                  'h-5 w-5',
                  role === 'employee' ? 'text-indigo-600' : 'text-slate-500'
                )}
              />
              <span className="mt-2 text-sm font-semibold text-slate-900">
                Employee
              </span>
              <span className="text-xs text-slate-500">
                Build profile &amp; receive offers
              </span>
            </button>

            <button
              type="button"
              onClick={() => setRole('employer')}
              className={cn(
                'flex flex-col items-start rounded-xl border p-3.5 text-left transition-all cursor-pointer',
                role === 'employer'
                  ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              )}
            >
              <Building2
                className={cn(
                  'h-5 w-5',
                  role === 'employer' ? 'text-indigo-600' : 'text-slate-500'
                )}
              />
              <span className="mt-2 text-sm font-semibold text-slate-900">
                Employer
              </span>
              <span className="text-xs text-slate-500">
                Search talent &amp; send offers
              </span>
            </button>
          </div>

          {role === 'employee' ? (
            <div className="space-y-1.5">
              <label
                htmlFor="full_name"
                className="block text-sm font-medium text-slate-700"
              >
                Full name
              </label>
              <Input
                id="full_name"
                required
                placeholder="Aarav Sharma"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
          ) : (
            <>
              <div className="space-y-1.5">
                <label
                  htmlFor="company_name"
                  className="block text-sm font-medium text-slate-700"
                >
                  Company name
                </label>
                <Input
                  id="company_name"
                  required
                  placeholder="FinScale Technologies"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="contact_name"
                  className="block text-sm font-medium text-slate-700"
                >
                  Primary contact name
                </label>
                <Input
                  id="contact_name"
                  required
                  placeholder="Priya Nair"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                />
              </div>
            </>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-700"
            >
              Work or personal email
            </label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-slate-700"
            >
              Password
            </label>
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full" isLoading={isPending}>
            Create {role === 'employer' ? 'Employer' : 'Employee'} Account
          </Button>
        </CardContent>
      </form>

      <CardFooter className="justify-center border-t border-slate-100 pt-4 text-sm text-slate-600">
        <span>
          Already registered?{' '}
          <Link
            href="/login"
            className="font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Sign in
          </Link>
        </span>
      </CardFooter>
    </Card>
  );
}
