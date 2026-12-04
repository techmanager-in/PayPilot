'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { CheckCheck, Mail, Send } from 'lucide-react';
import {
  markMessageReadAction,
  sendMessageAction,
} from '@/actions/messaging.actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/ui/toaster';
import { formatDateTime } from '@/lib/utils/format';
import type { MessageWithProfilesDTO } from '@/types/domain.types';

export interface RecipientOption {
  id: string;
  label: string;
  role: string;
}

export interface MessagesInboxProps {
  currentUserId: string;
  messages: MessageWithProfilesDTO[];
  recipients: RecipientOption[];
  defaultRecipientId?: string;
  defaultSubject?: string;
  composeTitle?: string;
  composeDescription?: string;
}

export function MessagesInbox({
  currentUserId,
  messages,
  recipients,
  defaultRecipientId,
  defaultSubject = '',
  composeTitle = 'Send a Message',
  composeDescription = 'Reach out directly through the People Pilot platform.',
}: MessagesInboxProps) {
  const router = useRouter();
  const [recipientId, setRecipientId] = React.useState(
    defaultRecipientId || recipients[0]?.id || ''
  );
  const [subject, setSubject] = React.useState(defaultSubject);
  const [body, setBody] = React.useState('');
  const [isSending, startSending] = React.useTransition();
  const [markingId, setMarkingId] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (defaultRecipientId) {
      setRecipientId(defaultRecipientId);
    }
  }, [defaultRecipientId]);

  React.useEffect(() => {
    if (defaultSubject) {
      setSubject(defaultSubject);
    }
  }, [defaultSubject]);

  const handleSend = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!recipientId) {
      toast.error('No recipient available to message.');
      return;
    }

    startSending(async () => {
      const result = await sendMessageAction({
        recipient_id: recipientId,
        subject,
        body,
      });

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success('Message sent!');
      setSubject('');
      setBody('');
      router.refresh();
    });
  };

  const handleMarkRead = async (messageId: string) => {
    setMarkingId(messageId);
    const result = await markMessageReadAction(messageId);
    setMarkingId(null);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    router.refresh();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <Card className="h-fit lg:col-span-5">
        <CardHeader>
          <CardTitle>{composeTitle}</CardTitle>
          <CardDescription>{composeDescription}</CardDescription>
        </CardHeader>
        <form onSubmit={handleSend}>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="msg_recipient"
                className="block text-sm font-medium text-slate-700"
              >
                Recipient
              </label>
              {recipients.length === 0 ? (
                <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
                  No active recipients found yet.
                </p>
              ) : (
                <Select
                  id="msg_recipient"
                  name="recipient_id"
                  value={recipientId}
                  onChange={(e) => setRecipientId(e.target.value)}
                  required
                >
                  {recipients.map((rec) => (
                    <option key={rec.id} value={rec.id}>
                      {rec.label} ({rec.role})
                    </option>
                  ))}
                </Select>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="msg_subject"
                className="block text-sm font-medium text-slate-700"
              >
                Subject
              </label>
              <Input
                id="msg_subject"
                name="subject"
                required
                placeholder="Candidate match update / Interview schedule"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="msg_body"
                className="block text-sm font-medium text-slate-700"
              >
                Message
              </label>
              <Textarea
                id="msg_body"
                name="body"
                rows={5}
                required
                placeholder="Write your message here..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-[#0F2B5B] hover:bg-[#173b7a]"
              isLoading={isSending}
              disabled={recipients.length === 0}
            >
              <Send className="h-4 w-4" />
              <span>Send Message</span>
            </Button>
          </CardContent>
        </form>
      </Card>

      <Card className="lg:col-span-7">
        <CardHeader>
          <CardTitle>Message Thread ({messages.length})</CardTitle>
          <CardDescription>
            Platform conversations between People Pilot team, employers, and
            candidates.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 py-14 text-center">
              <Mail className="h-9 w-9 text-slate-300" />
              <p className="mt-2.5 text-sm font-medium text-slate-700">
                No messages yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Messages exchanged on People Pilot will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((msg) => {
                const isSentByMe = msg.sender_id === currentUserId;
                const counterparty = isSentByMe
                  ? msg.recipient_profile
                  : msg.sender_profile;

                return (
                  <div
                    key={msg.id}
                    className={`rounded-xl border p-4 ${
                      !isSentByMe && !msg.is_read
                        ? 'border-blue-200 bg-blue-50/40'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-slate-900">
                            {msg.subject}
                          </span>
                          <Badge
                            variant={isSentByMe ? 'secondary' : 'default'}
                            className="text-[10px] uppercase"
                          >
                            {isSentByMe ? 'Sent' : 'Received'}
                          </Badge>
                          {!isSentByMe && !msg.is_read && (
                            <Badge variant="warning">Unread</Badge>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {isSentByMe ? 'To' : 'From'}:{' '}
                          <span className="font-medium text-slate-700">
                            {counterparty?.email ?? 'User'}
                          </span>{' '}
                          ({counterparty?.role ?? 'member'}) &bull;{' '}
                          {formatDateTime(msg.created_at)}
                        </p>
                      </div>

                      {!isSentByMe && !msg.is_read && (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          disabled={markingId === msg.id}
                          onClick={() => handleMarkRead(msg.id)}
                        >
                          <CheckCheck className="h-3.5 w-3.5" />
                          <span>Mark Read</span>
                        </Button>
                      )}
                    </div>

                    <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                      {msg.body}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
