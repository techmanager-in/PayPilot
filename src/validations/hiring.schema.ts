import { z } from 'zod';

export const createHiringRequestSchema = z.object({
  employee_id: z.uuid({ error: 'Valid employee identifier is required' }),
  job_title: z
    .string()
    .trim()
    .min(2, { error: 'Job title must be at least 2 characters' })
    .max(140, { error: 'Job title cannot exceed 140 characters' }),
  contract_type: z.enum(['full_time', 'part_time', 'contract'], {
    error: 'Select a valid contract type',
  }),
  offered_compensation: z.coerce
    .number({ error: 'Offered compensation must be a valid number' })
    .positive({ error: 'Offered compensation must be greater than zero' })
    .max(1000000000, { error: 'Offered compensation exceeds limit' }),
  currency: z.enum(['INR', 'USD', 'EUR', 'GBP']).default('INR'),
  message: z
    .string()
    .trim()
    .max(2000, { error: 'Offer message cannot exceed 2000 characters' })
    .optional()
    .or(z.literal('')),
});

export const respondToOfferSchema = z.object({
  request_id: z.uuid({ error: 'Valid hiring request ID is required' }),
  decision: z.enum(['accepted', 'rejected'], {
    error: 'Decision must be accepted or rejected',
  }),
});

export const employerManageRequestSchema = z.object({
  request_id: z.uuid({ error: 'Valid hiring request ID is required' }),
  status: z.enum(['withdrawn', 'completed'], {
    error: 'Status must be withdrawn or completed',
  }),
});

export type CreateHiringRequestInput = z.infer<typeof createHiringRequestSchema>;
export type RespondToOfferInput = z.infer<typeof respondToOfferSchema>;
export type EmployerManageRequestInput = z.infer<
  typeof employerManageRequestSchema
>;
