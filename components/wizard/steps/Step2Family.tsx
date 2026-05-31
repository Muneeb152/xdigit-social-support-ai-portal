'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import InputAdornment from '@mui/material/InputAdornment';
import { useTranslation } from 'react-i18next';
import { step2Schema, Step2Values } from '@/lib/validation/step2Schema';
import { useFormContext } from '@/context/FormContext';
import StepNav from '../StepNav';

export default function Step2Family() {
  const { t } = useTranslation();
  const { formData, updateFormData, goToNextStep, goToPrevStep } = useFormContext();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<Step2Values>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      maritalStatus: formData.maritalStatus ?? ('' as Step2Values['maritalStatus']),
      dependents: formData.dependents ?? 0,
      employmentStatus: formData.employmentStatus ?? ('' as Step2Values['employmentStatus']),
      monthlyIncome: formData.monthlyIncome ?? 0,
      housingStatus: formData.housingStatus ?? ('' as Step2Values['housingStatus']),
    },
  });

  function onSubmit(data: Step2Values) {
    updateFormData(data);
    goToNextStep();
  }

  const maritalOptions = [
    { value: 'single', label: t('step2.maritalSingle') },
    { value: 'married', label: t('step2.maritalMarried') },
    { value: 'divorced', label: t('step2.maritalDivorced') },
    { value: 'widowed', label: t('step2.maritalWidowed') },
  ];

  const employmentOptions = [
    { value: 'employed', label: t('step2.empEmployed') },
    { value: 'unemployed', label: t('step2.empUnemployed') },
    { value: 'self-employed', label: t('step2.empSelfEmployed') },
    { value: 'student', label: t('step2.empStudent') },
    { value: 'retired', label: t('step2.empRetired') },
  ];

  const housingOptions = [
    { value: 'owned', label: t('step2.housOwned') },
    { value: 'rented', label: t('step2.housRented') },
    { value: 'family', label: t('step2.housFamily') },
    { value: 'homeless', label: t('step2.housHomeless') },
    { value: 'other', label: t('step2.housOther') },
  ];

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate aria-label={t('steps.step2')}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
        {t('step2.title')}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {t('step2.subtitle')}
      </Typography>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="maritalStatus"
            control={control}
            render={({ field: { value, ...restField } }) => (
              <TextField
                {...restField}
                value={value ?? ''}
                select
                label={t('step2.maritalStatus')}
                fullWidth
                required
                error={!!errors.maritalStatus}
                helperText={errors.maritalStatus ? t(errors.maritalStatus.message as string) : ''}
              >
                {maritalOptions.map((o) => (
                  <MenuItem key={o.value} value={o.value}>
                    {o.label}
                  </MenuItem>
                ))}
              </TextField>
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="dependents"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                value={field.value === 0 ? '' : field.value}
                onChange={(e) => {
                  const raw = e.target.value;
                  field.onChange(raw === '' ? 0 : parseInt(raw, 10));
                }}
                type="number"
                label={t('step2.dependents')}
                fullWidth
                required
                slotProps={{ htmlInput: { min: 0, step: 1 } }}
                error={!!errors.dependents}
                helperText={errors.dependents ? t(errors.dependents.message as string) : ''}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="employmentStatus"
            control={control}
            render={({ field: { value, ...restField } }) => (
              <TextField
                {...restField}
                value={value ?? ''}
                select
                label={t('step2.employmentStatus')}
                fullWidth
                required
                error={!!errors.employmentStatus}
                helperText={
                  errors.employmentStatus ? t(errors.employmentStatus.message as string) : ''
                }
              >
                {employmentOptions.map((o) => (
                  <MenuItem key={o.value} value={o.value}>
                    {o.label}
                  </MenuItem>
                ))}
              </TextField>
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="monthlyIncome"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                value={field.value === 0 ? '' : field.value}
                onChange={(e) => {
                  const raw = e.target.value;
                  field.onChange(raw === '' ? 0 : parseFloat(raw));
                }}
                type="number"
                label={t('step2.monthlyIncome')}
                fullWidth
                required
                slotProps={{
                  htmlInput: { min: 0, step: 1 },
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'inherit' }}>
                          AED
                        </span>
                      </InputAdornment>
                    ),
                  },
                }}
                error={!!errors.monthlyIncome}
                helperText={errors.monthlyIncome ? t(errors.monthlyIncome.message as string) : ''}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Controller
            name="housingStatus"
            control={control}
            render={({ field: { value, ...restField } }) => (
              <TextField
                {...restField}
                value={value ?? ''}
                select
                label={t('step2.housingStatus')}
                fullWidth
                required
                error={!!errors.housingStatus}
                helperText={errors.housingStatus ? t(errors.housingStatus.message as string) : ''}
              >
                {housingOptions.map((o) => (
                  <MenuItem key={o.value} value={o.value}>
                    {o.label}
                  </MenuItem>
                ))}
              </TextField>
            )}
          />
        </Grid>
      </Grid>

      <StepNav onPrev={goToPrevStep} />
    </Box>
  );
}
