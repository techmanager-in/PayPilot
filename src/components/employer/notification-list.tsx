'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Bell, CheckCheck, CheckCircle2, MessageSquare } from 'lucide-react';
import { markNotificationReadAction } from '@/actions/messaging.actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toaster';
import { formatDateTime } from '@/lib/utils/format';
import type { NotificationDTO } from '@/types/domain.types';

export function NotificationList({
  notifications,
}: {
  notifications: NotificationDTO[];
}) {
  const router = useRouter();
  const [busyId, setBusyId] = React.useState<string | null>(null);

  const handleMarkRead = async (id: string) => {
    setBusyId(id);
    const result = await markNotificationReadAction(id);
    setBusyId(null);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    router.refresh();
  };

  if (notifications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 py-14 text-center">
        <Bell className="h-9 w-9 text-slate-300" />
        <p className="mt-2.5 text-sm font-medium text-slate-700">
          No notifications yet
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Post a requirement and we&apos;ll notify you here as soon as
          candidates match.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {notifications.map((item) => {
        const isMatch = item.type === 'match_found';
        const isMsg = item.type === 'message_received';

        return (
          <div
            key={item.id}
            className={`flex flex-wrap items-start justify-between gap-4 rounded-xl border p-4 ${
              item.is_read
                ? 'border-slate-200 bg-white'
                : isMatch
                  ? 'border-emerald-200 bg-emerald-50/60'
                  : 'border-blue-200 bg-blue-50/40'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  isMatch
                    ? 'bg-emerald-100 text-emerald-700'
                    : isMsg
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'bg-blue-100 text-[#1D6CE0]'
                }`}
              >
                {isMatch ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : isMsg ? (
                  <MessageSquare className="h-5 w-5" />
                ) : (
                  <Bell className="h-5 w-5" />
                )}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </p>
                  {!item.is_read && <Badge variant="warning">New</Badge>}
                </div>
                <p className="mt-1 text-sm text-slate-700">{item.body}</p>
                <p className="mt-1 text-xs text-slate-400">
                  {formatDateTime(item.created_at)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {item.link_href && (
                <Link
                  href={item.link_href}
                  className="rounded-lg bg-[#0F2B5B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#173b7a]"
                >
                  Open
                </Link>
              )}
              {!item.is_read && (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={busyId === item.id}
                  onClick={() => handleMarkRead(item.id)}
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  <span>Mark Read</span>
                </Button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
