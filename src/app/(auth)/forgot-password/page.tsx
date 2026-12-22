'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowLeft, MailCheck } from 'lucide-react';
import { requestPasswordResetAction } from '@/actions/auth.actions';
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

export default function ForgotPasswordPage() {
  const [email, setEmail] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const [sent, setSent] = React.useState(false);
  const [isPending, startTransition] = React.useTransition();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    startTransition(async () => {
      const result = await requestPasswordResetAction({ email });
      if (!result.success) {
        setError(result.error);
        toast.error(result.error);
        return;
      }

      setSent(true);
      toast.success('Password reset instructions sent if the email exists.');
    });
  };

  if (sent) {
    return (
      <Card className="mx-auto max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <MailCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <CardTitle>Check your inbox</CardTitle>
          <CardDescription>
            If an account exists for <strong>{email}</strong>, we&apos;ve sent a
            password reset link. Open the email and click the link to set a new
            password.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-center text-xs text-slate-500">
          <p>Didn&apos;t receive the email? Check your spam folder or try again.</p>
          <Button
            type="button"
            variant="secondary"
            className="w-full"
            onClick={() => setSent(false)}
          >
            Try another email address
          </Button>
        </CardContent>
        <CardFooter className="justify-center border-t border-slate-100 pt-4 text-sm text-slate-600">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 font-semibold text-[#1D6CE0] hover:text-[#0F2B5B]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Sign In</span>
          </Link>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle>Reset your password</CardTitle>
        <CardDescription>
          Enter the email address linked to your People Pilot account and
          we&apos;ll send you a reset link.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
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
              htmlFor="reset_email"
              className="block text-sm font-medium text-slate-700"
            >
              Email address
            </label>
            <Input
              id="reset_email"
              name="email"
              type="email"
              autoComplete="email"
              spellCheck={false}
              required
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-[#0F2B5B] hover:bg-[#173b7a]"
            isLoading={isPending}
          >
            Send Reset Link
          </Button>
        </CardContent>
      </form>
      <CardFooter className="justify-center border-t border-slate-100 pt-4 text-sm text-slate-600">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 font-semibold text-[#1D6CE0] hover:text-[#0F2B5B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Sign In</span>
        </Link>
      </CardFooter>
    </Card>
  );
}
