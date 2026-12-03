import { z } from 'zod';

export const availabilityStatusValues = [
  'available',
  'open_to_offers',
  'hired',
  'unavailable',
] as const;

export const employeeProfileSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, { error: 'Full name must be at least 2 characters' })
    .max(120, { error: 'Full name cannot exceed 120 characters' }),
  headline: z
    .string()
    .trim()
    .max(180, { error: 'Headline cannot exceed 180 characters' })
    .optional()
    .or(z.literal('')),
  bio: z
    .string()
    .trim()
    .max(2000, { error: 'Bio cannot exceed 2000 characters' })
    .optional()
    .or(z.literal('')),
  skills: z
    .array(z.string().trim().min(1).max(40))
    .max(25, { error: 'You can add up to 25 skills' }),
  experience_years: z.coerce
    .number({ error: 'Experience years must be a number' })
    .int({ error: 'Experience years must be a whole number' })
    .min(0, { error: 'Experience years cannot be negative' })
    .max(70, { error: 'Experience years cannot exceed 70' }),
  expected_salary: z
    .union([
      z.literal(''),
      z.null(),
      z.coerce
        .number({ error: 'Expected salary must be a valid number' })
        .min(0, { error: 'Expected salary cannot be negative' })
        .max(1000000000, { error: 'Expected salary exceeds supported range' }),
    ])
    .optional(),
  currency: z
    .enum(['INR', 'USD', 'EUR', 'GBP'])
    .default('INR'),
  availability_status: z.enum(availabilityStatusValues),
  location: z
    .string()
    .trim()
    .max(120, { error: 'Location cannot exceed 120 characters' })
    .optional()
    .or(z.literal('')),
});

export const talentFilterSchema = z.object({
  query: z.string().trim().max(100).optional(),
  skill: z.string().trim().max(40).optional(),
  availability: z
    .enum(['all', 'available', 'open_to_offers', 'hired'])
    .default('all'),
  minExperience: z.coerce.number().int().min(0).max(70).default(0),
});

export type EmployeeProfileInput = z.infer<typeof employeeProfileSchema>;
export type TalentFilterInput = z.infer<typeof talentFilterSchema>;
