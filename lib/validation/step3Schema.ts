import { z } from 'zod';

export const step3Schema = z.object({
  financialSituation: z
    .string()
    .min(1, 'validation.textRequired')
    .min(20, 'validation.minChars'),
  employmentCircumstances: z
    .string()
    .min(1, 'validation.textRequired')
    .min(20, 'validation.minChars'),
  reasonForApplying: z
    .string()
    .min(1, 'validation.textRequired')
    .min(20, 'validation.minChars'),
});

export type Step3Values = z.infer<typeof step3Schema>;
