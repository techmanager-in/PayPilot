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
    phone: z.string().trim().max(30).optional(),
    age: z
      .union([
        z.literal(''),
        z.null(),
        z.coerce
          .number({ error: 'Age must be a valid number' })
          .int({ error: 'Age must be a whole number' })
          .min(16, { error: 'Minimum age is 16' })
          .max(100, { error: 'Maximum age is 100' }),
      ])
      .optional(),
    industry: z.string().trim().max(100).optional(),
    experience_years: z
      .union([
        z.literal(''),
        z.null(),
        z.coerce
          .number({ error: 'Experience years must be a number' })
          .int({ error: 'Experience years must be a whole number' })
          .min(0)
          .max(70),
      ])
      .optional(),
    expected_salary: z
      .union([
        z.literal(''),
        z.null(),
        z.coerce
          .number({ error: 'Expected salary must be a valid number' })
          .min(0)
          .max(1000000000),
      ])
      .optional(),
    past_experience: z.string().trim().max(3000).optional(),
    location: z.string().trim().max(120).optional(),
    skills: z.array(z.string().trim().min(1).max(40)).max(25).optional(),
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

export const forgotPasswordSchema = z.object({
  email: z.email({ error: 'Enter a valid email address' }).trim().toLowerCase(),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, { error: 'Password must be at least 8 characters' })
      .max(72, { error: 'Password cannot exceed 72 characters' }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  });

export type SignInInput = z.infer<typeof signInSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
