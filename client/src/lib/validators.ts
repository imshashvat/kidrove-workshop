import { z } from 'zod';

export const enquirySchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(60, 'Name is too long')
    .regex(/^[a-zA-Z\s'-]+$/, 'Name can only contain letters, spaces, hyphens, and apostrophes'),
  email: z
    .string()
    .email('Please enter a valid email address')
    .max(100, 'Email is too long'),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number (starting with 6-9)'),
  childAge: z
    .string()
    .optional()
    .refine(
      (val) => !val || (Number(val) >= 5 && Number(val) <= 18),
      'Child age must be between 5 and 18'
    ),
});

export type EnquiryFormData = z.infer<typeof enquirySchema>;
