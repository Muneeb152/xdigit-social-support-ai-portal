'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { PartialFormData } from '@/types/form';
import { saveDraft, loadDraft, clearDraft, saveStep, loadStep } from '@/lib/storage';

interface FormContextValue {
  currentStep: number;
  formData: PartialFormData;
  resetKey: number;
  updateFormData: (data: PartialFormData) => void;
  goToStep: (step: number) => void;
  goToNextStep: () => void;
  goToPrevStep: () => void;
  resetForm: () => void;
  isSubmitted: boolean;
  setIsSubmitted: (val: boolean) => void;
  referenceNumber: string;
}

const FormContext = createContext<FormContextValue | undefined>(undefined);

export const TOTAL_STEPS = 3;

export function FormProvider({ children }: { children: React.ReactNode }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<PartialFormData>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceNumber, setReferenceNumber] = useState('');
  const [hydrated, setHydrated] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const draft = loadDraft();
    const step = loadStep();
    if (draft) setFormData(draft);
    if (step > 0 && step < TOTAL_STEPS) setCurrentStep(step);
    setHydrated(true);
  }, []);

  function updateFormData(data: PartialFormData) {
    setFormData((prev) => {
      const next = { ...prev, ...data };
      saveDraft(next);
      return next;
    });
  }

  function goToStep(step: number) {
    setCurrentStep(step);
    saveStep(step);
  }

  function goToNextStep() {
    goToStep(Math.min(currentStep + 1, TOTAL_STEPS - 1));
  }

  function goToPrevStep() {
    goToStep(Math.max(currentStep - 1, 0));
  }

  function resetForm() {
    clearDraft();
    setFormData({});
    setCurrentStep(0);
    setIsSubmitted(false);
    setReferenceNumber('');
    setResetKey((k) => k + 1);
  }

  function handleSetSubmitted(val: boolean) {
    setIsSubmitted(val);
    if (val) {
      const ref = `SS-${Date.now().toString(36).toUpperCase()}`;
      setReferenceNumber(ref);
    }
  }

  if (!hydrated) return null;

  return (
    <FormContext.Provider
      value={{
        currentStep,
        formData,
        resetKey,
        updateFormData,
        goToStep,
        goToNextStep,
        goToPrevStep,
        resetForm,
        isSubmitted,
        setIsSubmitted: handleSetSubmitted,
        referenceNumber,
      }}
    >
      {children}
    </FormContext.Provider>
  );
}

export function useFormContext(): FormContextValue {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error('useFormContext must be used inside FormProvider');
  return ctx;
}
