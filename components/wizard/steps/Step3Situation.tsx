'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { step3Schema, Step3Values } from '@/lib/validation/step3Schema';
import { useFormContext } from '@/context/FormContext';
import AiSuggestButton from '@/components/ui/AiSuggestButton';
import StepNav from '../StepNav';

export default function Step3Situation() {
  const { t } = useTranslation();
  const { formData, updateFormData, goToPrevStep, setIsSubmitted } = useFormContext();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<Step3Values>({
    resolver: zodResolver(step3Schema),
    defaultValues: {
      financialSituation: formData.financialSituation ?? '',
      employmentCircumstances: formData.employmentCircumstances ?? '',
      reasonForApplying: formData.reasonForApplying ?? '',
    },
  });

  const watchedValues = watch();

  async function onSubmit(data: Step3Values) {
    updateFormData(data);
    setSubmitting(true);
    setSubmitError(null);
    try {
      await axios.post('/api/submit', { ...formData, ...data });
      setIsSubmitted(true);
    } catch {
      setSubmitError(t('common.error'));
    } finally {
      setSubmitting(false);
    }
  }

  const fields: Array<{
    name: keyof Step3Values;
    labelKey: string;
    hintKey: string;
  }> = [
    {
      name: 'financialSituation',
      labelKey: 'step3.financialSituation',
      hintKey: 'step3.financialSituationHint',
    },
    {
      name: 'employmentCircumstances',
      labelKey: 'step3.employmentCircumstances',
      hintKey: 'step3.employmentCircumstancesHint',
    },
    {
      name: 'reasonForApplying',
      labelKey: 'step3.reasonForApplying',
      hintKey: 'step3.reasonForApplyingHint',
    },
  ];

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate aria-label={t('steps.step3')}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
        {t('step3.title')}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {t('step3.subtitle')}
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {fields.map(({ name, labelKey, hintKey }) => (
          <Box key={name}>
            <Controller
              name={name}
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={t(labelKey)}
                  placeholder={t(hintKey)}
                  multiline
                  minRows={4}
                  fullWidth
                  required
                  error={!!errors[name]}
                  helperText={
                    errors[name]
                      ? t(errors[name]!.message as string)
                      : `${field.value.length} chars`
                  }
                  slotProps={{ htmlInput: { 'aria-required': true } }}
                  aria-describedby={`${name}-hint`}
                />
              )}
            />
            <Typography
              id={`${name}-hint`}
              variant="caption"
              color="text.secondary"
              sx={{ display: 'block', mb: 0.5 }}
            >
              {t(hintKey)}
            </Typography>
            <AiSuggestButton
              field={name}
              currentValue={watchedValues[name]}
              onAccept={(text) => setValue(name, text, { shouldValidate: true })}
            />
          </Box>
        ))}
      </Box>

      {submitError && (
        <Alert severity="error" sx={{ mt: 3 }} role="alert">
          {submitError}
        </Alert>
      )}

      <StepNav
        onPrev={goToPrevStep}
        isLast
        loading={submitting}
      />
    </Box>
  );
}
