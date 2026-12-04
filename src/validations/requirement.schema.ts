import { z } from 'zod';

export const createRequirementSchema = z.object({
  job_title: z
    .string()
    .trim()
    .min(2, { error: 'Job title must be at least 2 characters' })
    .max(140, { error: 'Job title cannot exceed 140 characters' }),
  industry: z
    .string()
    .trim()
    .max(100, { error: 'Industry cannot exceed 100 characters' })
    .optional()
    .or(z.literal('')),
  experience_min: z.coerce
    .number({ error: 'Minimum experience must be a number' })
    .int()
    .min(0)
    .max(70)
    .default(0),
  experience_max: z
    .union([
      z.literal(''),
      z.null(),
      z.coerce.number().int().min(0).max(70),
    ])
    .optional(),
  age_min: z
    .union([
      z.literal(''),
      z.null(),
      z.coerce.number().int().min(16).max(100),
    ])
    .optional(),
  age_max: z
    .union([
      z.literal(''),
      z.null(),
      z.coerce.number().int().min(16).max(100),
    ])
    .optional(),
  salary_min: z
    .union([
      z.literal(''),
      z.null(),
      z.coerce.number().min(0).max(1000000000),
    ])
    .optional(),
  salary_max: z
    .union([
      z.literal(''),
      z.null(),
      z.coerce.number().min(0).max(1000000000),
    ])
    .optional(),
  currency: z.enum(['INR', 'USD', 'EUR', 'GBP']).default('INR'),
  contract_type: z
    .enum(['full_time', 'part_time', 'contract'])
    .default('full_time'),
  skills_required: z
    .array(z.string().trim().min(1).max(40))
    .max(25)
    .default([]),
  location: z
    .string()
    .trim()
    .max(120, { error: 'Location cannot exceed 120 characters' })
    .optional()
    .or(z.literal('')),
  description: z
    .string()
    .trim()
    .max(3000, { error: 'Details cannot exceed 3000 characters' })
    .optional()
    .or(z.literal('')),
});

export const updateRequirementStatusSchema = z.object({
  requirement_id: z.uuid({ error: 'Invalid requirement ID' }),
  status: z.enum(['open', 'matched', 'closed']),
});

export type CreateRequirementInput = z.infer<typeof createRequirementSchema>;
export type UpdateRequirementStatusInput = z.infer<
  typeof updateRequirementStatusSchema
>;
