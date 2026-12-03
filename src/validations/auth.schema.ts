import { z } from 'zod';

export const signInSchema = z.object({
  email: z.email({ error: 'Enter a valid email address' }).trim().toLowerCase(),
  password: z
    .string()
    .min(8, { error: 'Password must be at least 8 characters' }),
});

export const signUpSchema = z
  .object({
    email: z.email({ error: 'Enter a valid email address' }).trim().toLowerCase(),
    password: z
      .string()
      .min(8, { error: 'Password must be at least 8 characters' })
      .max(72, { error: 'Password cannot exceed 72 characters' }),
    role: z.enum(['employee', 'employer'], {
      error: 'Choose either Employee or Employer',
    }),
    full_name: z.string().trim().max(120).optional(),
    company_name: z.string().trim().max(150).optional(),
    contact_name: z.string().trim().max(120).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.role === 'employee' && (!data.full_name || data.full_name.length < 2)) {
      ctx.addIssue({
        code: 'custom',
        path: ['full_name'],
        message: 'Full name is required (at least 2 characters)',
      });
    }
    if (data.role === 'employer') {
      if (!data.company_name || data.company_name.length < 2) {
        ctx.addIssue({
          code: 'custom',
          path: ['company_name'],
          message: 'Company name is required (at least 2 characters)',
        });
      }
      if (!data.contact_name || data.contact_name.length < 2) {
        ctx.addIssue({
          code: 'custom',
          path: ['contact_name'],
          message: 'Contact person name is required (at least 2 characters)',
        });
      }
    }
  });

export type SignInInput = z.infer<typeof signInSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
