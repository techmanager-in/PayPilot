'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Eye, EyeOff, KeyRound } from 'lucide-react';
import { updatePasswordAction } from '@/actions/auth.actions';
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
import { createClient } from '@/lib/supabase/client';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
  const [sessionState, setSessionState] = React.useState<
    'checking' | 'ready' | 'invalid'
  >('checking');
  const [error, setError] = React.useState<string | null>(null);
  const [isPending, startTransition] = React.useTransition();

  React.useEffect(() => {
    let active = true;
    const supabase = createClient();

    const verifyRecoverySession = async () => {
      // Support hash-based recovery tokens as a fallback alongside PKCE ?code=
      const hash = window.location.hash;
      if (hash && hash.includes('access_token=')) {
        const params = new URLSearchParams(hash.slice(1));
        const accessToken = params.get('access_token');
        const refreshToken = params.get('refresh_token');
        if (accessToken && refreshToken) {
          await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });
          window.history.replaceState(null, '', '/reset-password');
        }
      }

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!active) return;
      setSessionState(user ? 'ready' : 'invalid');
    };

    void verifyRecoverySession();

    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    startTransition(async () => {
      const result = await updatePasswordAction({ password, confirmPassword });
      if (!result.success) {
        setError(result.error);
        toast.error(result.error);
        return;
      }

      toast.success('Password updated successfully.');
      router.push(result.data.redirectTo);
      router.refresh();
    });
  };

  if (sessionState === 'checking') {
    return (
      <Card className="mx-auto max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-[#1D6CE0]">
            <KeyRound className="h-6 w-6" aria-hidden="true" />
          </div>
          <CardTitle>Verifying reset link</CardTitle>
          <CardDescription>
            Confirming your password recovery session&hellip;
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (sessionState === 'invalid') {
    return (
      <Card className="mx-auto max-w-md">
        <CardHeader className="text-center">
          <CardTitle>Reset link expired or invalid</CardTitle>
          <CardDescription>
            This password reset link is missing an active recovery session or
            has already been used. Request a new link below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link
            href="/forgot-password"
            className="inline-flex w-full items-center justify-center rounded-lg bg-[#0F2B5B] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#173b7a]"
          >
            Request New Reset Link
          </Link>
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
        <CardTitle>Set a new password</CardTitle>
        <CardDescription>
          Choose a strong password (minimum 8 characters) for your People Pilot
          account.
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
              htmlFor="new_password"
              className="block text-sm font-medium text-slate-700"
            >
              New password
            </label>
            <div className="relative">
              <Input
                id="new_password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                required
                minLength={8}
                placeholder="At least 8 characters"
                className="pr-10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-pressed={showPassword}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded p-1 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="confirm_password"
              className="block text-sm font-medium text-slate-700"
            >
              Confirm new password
            </label>
            <div className="relative">
              <Input
                id="confirm_password"
                name="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                autoComplete="new-password"
                required
                minLength={8}
                placeholder="Re-enter your new password"
                className="pr-10"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-pressed={showConfirmPassword}
                aria-label={
                  showConfirmPassword ? 'Hide password' : 'Show password'
                }
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded p-1 text-slate-400 hover:text-slate-600"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-[#0F2B5B] hover:bg-[#173b7a]"
            isLoading={isPending}
          >
            Update Password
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
