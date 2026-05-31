'use client';

import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import { useTranslation } from 'react-i18next';
import { TOTAL_STEPS } from '@/context/FormContext';

interface Props {
  currentStep: number;
}

export default function ProgressBar({ currentStep }: Props) {
  const { t } = useTranslation();

  const stepLabels = [
    t('steps.step1'),
    t('steps.step2'),
    t('steps.step3'),
  ];

  const progress = ((currentStep + 1) / TOTAL_STEPS) * 100;

  return (
    <Box sx={{ mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="body2" color="text.secondary">
          {t('common.step')} {currentStep + 1} {t('common.of')} {TOTAL_STEPS}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {Math.round(progress)}%
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{ height: 8, borderRadius: 4, mb: 3 }}
        aria-label="Application progress"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        role="progressbar"
      />
      <Stepper activeStep={currentStep} alternativeLabel>
        {stepLabels.map((label, index) => (
          <Step key={label} completed={index < currentStep}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
}
