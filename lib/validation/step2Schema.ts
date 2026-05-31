import { z } from 'zod';

export const step2Schema = z.object({
  maritalStatus: z.enum(['single', 'married', 'divorced', 'widowed'] as const, {
    message: 'validation.maritalRequired',
  }),
  dependents: z
    .number({ message: 'validation.dependentsInt' })
    .int('validation.dependentsInt')
    .min(0, 'validation.dependentsMin'),
  employmentStatus: z.enum(
    ['employed', 'unemployed', 'self-employed', 'student', 'retired'] as const,
    { message: 'validation.employmentRequired' }
  ),
  monthlyIncome: z
    .number({ message: 'validation.incomeMin' })
    .min(0, 'validation.incomeMin'),
  housingStatus: z.enum(['owned', 'rented', 'family', 'homeless', 'other'] as const, {
    message: 'validation.housingRequired',
  }),
});

export type Step2Values = z.infer<typeof step2Schema>;
