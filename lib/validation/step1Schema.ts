import { z } from 'zod';

const today = () => new Date();
const minBirthDate = () => {
  const d = today();
  d.setFullYear(d.getFullYear() - 18);
  return d;
};

export const step1Schema = z.object({
  name: z.string().min(1, 'validation.nameRequired').max(100),
  nationalId: z
    .string()
    .min(9, 'validation.nationalIdFormat')
    .max(18, 'validation.nationalIdFormat')
    .regex(/^[a-zA-Z0-9]+$/, 'validation.nationalIdFormat'),
  dateOfBirth: z
    .string()
    .min(1, 'validation.dobRequired')
    .refine((val) => {
      const d = new Date(val);
      return !isNaN(d.getTime()) && d < today();
    }, 'validation.dobFuture')
    .refine((val) => {
      const d = new Date(val);
      return d <= minBirthDate();
    }, 'validation.dobMinAge'),
  gender: z.enum(['male', 'female', 'other'] as const, {
    message: 'validation.genderRequired',
  }),
  address: z.string().min(1, 'validation.addressRequired').max(200),
  city: z.string().min(1, 'validation.cityRequired').max(100),
  state: z.string().min(1, 'validation.stateRequired').max(100),
  country: z.string().min(1, 'validation.countryRequired').max(100),
  phone: z
    .string()
    .transform((v) => v.replace(/[\s\-().+]/g, ''))
    .refine((v) => /^\d{7,15}$/.test(v), 'validation.phoneFormat'),
  email: z.string().email('validation.emailFormat'),
});

export type Step1Values = z.infer<typeof step1Schema>;
