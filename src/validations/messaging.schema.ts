import { z } from 'zod';

export const sendMessageSchema = z.object({
  recipient_id: z.uuid({ error: 'Select a valid recipient' }),
  subject: z
    .string()
    .trim()
    .min(2, { error: 'Subject must be at least 2 characters' })
    .max(160, { error: 'Subject cannot exceed 160 characters' }),
  body: z
    .string()
    .trim()
    .min(2, { error: 'Message body must be at least 2 characters' })
    .max(3000, { error: 'Message cannot exceed 3000 characters' }),
  requirement_id: z.uuid().optional().or(z.literal('')),
});

export const notifyMatchSchema = z.object({
  requirement_id: z.uuid({ error: 'Invalid requirement ID' }),
  note: z
    .string()
    .trim()
    .max(1000, { error: 'Note cannot exceed 1000 characters' })
    .optional()
    .or(z.literal('')),
});

export type SendMessageInput = z.infer<typeof sendMessageSchema>;
export type NotifyMatchInput = z.infer<typeof notifyMatchSchema>;
