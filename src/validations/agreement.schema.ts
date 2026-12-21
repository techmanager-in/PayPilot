import { z } from 'zod';

export const employmentAgreementSchema = z.object({
  employee_name: z
    .string()
    .trim()
    .min(2, { error: 'Employee full name is required' })
    .max(120),
  father_name: z
    .string()
    .trim()
    .min(2, { error: "Father's / Guardian's name is required" })
    .max(120),
  employee_address: z
    .string()
    .trim()
    .min(5, { error: 'Residential address is required' })
    .max(300),
  signature_place: z
    .string()
    .trim()
    .min(2, { error: 'Place / City is required' })
    .max(100),
  signature_svg: z
    .string()
    .trim()
    .min(20, { error: 'Please draw your e-signature before submitting' })
    .max(250000, { error: 'Signature payload is too large' })
    .refine(
      (svg) => svg.startsWith('<svg') && svg.includes('</svg>'),
      { error: 'Invalid signature data. Please draw your signature again.' }
    ),
  accepted_terms: z.literal(true, {
    error: 'You must accept the Employment Agreement terms to proceed',
  }),
});

export type EmploymentAgreementInput = z.infer<typeof employmentAgreementSchema>;
