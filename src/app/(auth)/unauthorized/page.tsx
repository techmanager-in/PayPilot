import Link from 'next/link';
import { ShieldAlert, Ban } from 'lucide-react';
import { signOutAction } from '@/actions/auth.actions';
import { getCurrentProfile, getDashboardPathForRole } from '@/lib/auth/guards';
import { isSupabaseConfigured } from '@/env';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export const dynamic = 'force-dynamic';

export default async function UnauthorizedPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>;
}) {
  const resolvedParams = await searchParams;
  const isSuspended = resolvedParams.reason === 'suspended';
  const session = isSupabaseConfigured() ? await getCurrentProfile() : null;

  return (
    <Card>
      <CardHeader className="text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600">
          {isSuspended ? (
            <Ban className="h-6 w-6" />
          ) : (
            <ShieldAlert className="h-6 w-6" />
          )}
        </div>
        <CardTitle>
          {isSuspended ? 'Account Suspended' : 'Access Restricted (403)'}
        </CardTitle>
        <CardDescription>
          {isSuspended
            ? 'Your People Pilot account has been suspended by an administrator. Portal actions and profile visibility are disabled.'
            : 'Your account role does not grant access to the requested portal.'}
        </CardDescription>
      </CardHeader>

      <CardContent className="text-center text-sm text-slate-600">
        {session ? (
          <p>
            Signed in as <strong>{session.profile.email}</strong> (role:{' '}
            <span className="font-mono uppercase">{session.profile.role}</span>).
          </p>
        ) : (
          <p>Please sign in with an authorized account.</p>
        )}
      </CardContent>

      <CardFooter className="flex flex-col gap-2.5 sm:flex-row sm:justify-center">
        {session && !isSuspended && (
          <Link
            href={getDashboardPathForRole(session.profile.role)}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Go to My Dashboard
          </Link>
        )}

        {session ? (
          <form action={signOutAction}>
            <Button type="submit" variant="outline">
              Sign Out
            </Button>
          </form>
        ) : (
          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Back to Sign In
          </Link>
        )}
      </CardFooter>
    </Card>
  );
}
