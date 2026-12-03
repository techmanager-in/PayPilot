import { z } from 'zod';

export const companySizes = [
  '1-10',
  '11-50',
  '51-200',
  '201-500',
  '500+',
] as const;

export const employerProfileSchema = z.object({
  company_name: z
    .string()
    .trim()
    .min(2, { error: 'Company name must be at least 2 characters' })
    .max(150, { error: 'Company name cannot exceed 150 characters' }),
  contact_name: z
    .string()
    .trim()
    .min(2, { error: 'Contact name must be at least 2 characters' })
    .max(120, { error: 'Contact name cannot exceed 120 characters' }),
  website_url: z
    .union([
      z.literal(''),
      z.null(),
      z.url({ error: 'Enter a valid website URL (including https://)' }),
    ])
    .optional(),
  industry: z
    .string()
    .trim()
    .max(100, { error: 'Industry cannot exceed 100 characters' })
    .optional()
    .or(z.literal('')),
  company_size: z
    .string()
    .trim()
    .max(40)
    .optional()
    .or(z.literal('')),
  location: z
    .string()
    .trim()
    .max(120, { error: 'Location cannot exceed 120 characters' })
    .optional()
    .or(z.literal('')),
});

export type EmployerProfileInput = z.infer<typeof employerProfileSchema>;
