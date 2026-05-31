'use client';

import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { useTranslation } from 'react-i18next';
import { step1Schema, Step1Values } from '@/lib/validation/step1Schema';
import { useFormContext } from '@/context/FormContext';
import StepNav from '../StepNav';

export default function Step1Personal() {
  const { t } = useTranslation();
  const { formData, updateFormData, goToNextStep } = useFormContext();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<Step1Values>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      name: formData.name ?? '',
      nationalId: formData.nationalId ?? '',
      dateOfBirth: formData.dateOfBirth ?? '',
      gender: formData.gender ?? ('' as Step1Values['gender']),
      address: formData.address ?? '',
      city: formData.city ?? '',
      state: formData.state ?? '',
      country: formData.country ?? '',
      phone: formData.phone ?? '',
      email: formData.email ?? '',
    },
  });

  function onSubmit(data: Step1Values) {
    updateFormData(data);
    goToNextStep();
  }

  const genders = [
    { value: 'male', label: t('step1.genderMale') },
    { value: 'female', label: t('step1.genderFemale') },
    { value: 'other', label: t('step1.genderOther') },
  ];

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate aria-label={t('steps.step1')}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
        {t('step1.title')}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {t('step1.subtitle')}
      </Typography>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label={t('step1.name')}
                fullWidth
                required
                error={!!errors.name}
                helperText={errors.name ? t(errors.name.message as string) : ''}
                slotProps={{ htmlInput: { 'aria-required': true } }}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="nationalId"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label={t('step1.nationalId')}
                fullWidth
                required
                error={!!errors.nationalId}
                helperText={errors.nationalId ? t(errors.nationalId.message as string) : ''}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="dateOfBirth"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                type="date"
                label={t('step1.dateOfBirth')}
                fullWidth
                required
                slotProps={{ inputLabel: { shrink: true } }}
                error={!!errors.dateOfBirth}
                helperText={errors.dateOfBirth ? t(errors.dateOfBirth.message as string) : ''}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="gender"
            control={control}
            render={({ field: { value, ...restField } }) => (
              <TextField
                {...restField}
                value={value ?? ''}
                select
                label={t('step1.gender')}
                fullWidth
                required
                error={!!errors.gender}
                helperText={errors.gender ? t(errors.gender.message as string) : ''}
              >
                {genders.map((g) => (
                  <MenuItem key={g.value} value={g.value}>
                    {g.label}
                  </MenuItem>
                ))}
              </TextField>
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Controller
            name="address"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label={t('step1.address')}
                fullWidth
                required
                error={!!errors.address}
                helperText={errors.address ? t(errors.address.message as string) : ''}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Controller
            name="city"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label={t('step1.city')}
                fullWidth
                required
                error={!!errors.city}
                helperText={errors.city ? t(errors.city.message as string) : ''}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Controller
            name="state"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label={t('step1.state')}
                fullWidth
                required
                error={!!errors.state}
                helperText={errors.state ? t(errors.state.message as string) : ''}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Controller
            name="country"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label={t('step1.country')}
                fullWidth
                required
                error={!!errors.country}
                helperText={errors.country ? t(errors.country.message as string) : ''}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label={t('step1.phone')}
                fullWidth
                required
                type="tel"
                error={!!errors.phone}
                helperText={errors.phone ? t(errors.phone.message as string) : ''}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label={t('step1.email')}
                fullWidth
                required
                type="email"
                error={!!errors.email}
                helperText={errors.email ? t(errors.email.message as string) : ''}
              />
            )}
          />
        </Grid>
      </Grid>

      <StepNav isFirst />
    </Box>
  );
}
