export interface Step1Data {
  name: string;
  nationalId: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  email: string;
}

export interface Step2Data {
  maritalStatus: 'single' | 'married' | 'divorced' | 'widowed';
  dependents: number;
  employmentStatus: 'employed' | 'unemployed' | 'self-employed' | 'student' | 'retired';
  monthlyIncome: number;
  housingStatus: 'owned' | 'rented' | 'family' | 'homeless' | 'other';
}

export interface Step3Data {
  financialSituation: string;
  employmentCircumstances: string;
  reasonForApplying: string;
}

export type FormData = Step1Data & Step2Data & Step3Data;

export type PartialFormData = Partial<FormData>;

export type AiField = 'financialSituation' | 'employmentCircumstances' | 'reasonForApplying';
