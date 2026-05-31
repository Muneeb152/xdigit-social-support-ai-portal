'use client';

import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import TranslateIcon from '@mui/icons-material/Translate';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import { useTranslation } from 'react-i18next';
import { useFormContext } from '@/context/FormContext';
import { useDirection } from '@/context/DirectionContext';
import ProgressBar from './ProgressBar';
import Step1Personal from './steps/Step1Personal';
import Step2Family from './steps/Step2Family';
import Step3Situation from './steps/Step3Situation';

const STEPS = [Step1Personal, Step2Family, Step3Situation];

export default function FormWizard() {
  const { t, i18n } = useTranslation();
  const { currentStep, isSubmitted, resetForm, referenceNumber, resetKey } = useFormContext();
  const { setDirection } = useDirection();
  const [snackOpen, setSnackOpen] = useState(false);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);

  const StepComponent = STEPS[currentStep];

  function toggleLanguage() {
    const next = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(next);
    setDirection(next === 'ar' ? 'rtl' : 'ltr');
  }

  function handleResetConfirm() {
    setResetDialogOpen(false);
    resetForm();
  }

  useEffect(() => {
    if (currentStep > 0) setSnackOpen(true);
  }, [currentStep]);

  if (isSubmitted) {
    return (
      <Container maxWidth="sm" sx={{ py: { xs: 4, md: 8 } }}>
        <Paper elevation={3} sx={{ p: { xs: 3, md: 5 }, textAlign: 'center', borderRadius: 3 }}>
          <CheckCircleOutlineIcon sx={{ fontSize: 72, color: 'success.main', mb: 2 }} />
          <Typography variant="h5" sx={{ fontWeight: 700 }} gutterBottom>
            {t('success.title')}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            {t('success.message')}
          </Typography>
          <Box
            sx={{
              bgcolor: 'grey.100',
              border: '1px solid',
              borderColor: 'grey.300',
              borderRadius: 2,
              px: 3,
              py: 2,
              mb: 4,
              display: 'inline-block',
            }}
          >
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
              {t('success.referenceNumber')}
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700 }} color="primary.main">
              {referenceNumber}
            </Typography>
          </Box>
          <Box>
            <Button variant="outlined" onClick={resetForm}>
              {t('success.newApplication')}
            </Button>
          </Box>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: { xs: 2, md: 6 } }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }} color="primary.main">
            Social Support Application
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Government Financial Assistance Portal
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Tooltip title={t('common.resetForm')}>
            <IconButton
              onClick={() => setResetDialogOpen(true)}
              aria-label={t('common.resetForm')}
              size="small"
              sx={{
                color: 'text.secondary',
                '&:hover': { color: 'error.main', bgcolor: 'error.50' },
              }}
            >
              <RestartAltIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title={t('common.langToggle')}>
            <IconButton
              onClick={toggleLanguage}
              aria-label={`Switch to ${t('common.langToggle')}`}
              color="primary"
              size="small"
            >
              <TranslateIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* Form card */}
      <Paper elevation={2} sx={{ p: { xs: 2, sm: 4 }, borderRadius: 3 }}>
        <ProgressBar currentStep={currentStep} />
        <Box key={resetKey} sx={{ mt: 3 }}>
          {StepComponent && <StepComponent />}
        </Box>
      </Paper>

      {/* Reset confirmation dialog */}
      <Dialog
        open={resetDialogOpen}
        onClose={() => setResetDialogOpen(false)}
        maxWidth="xs"
        fullWidth
        aria-labelledby="reset-dialog-title"
      >
        <DialogTitle
          id="reset-dialog-title"
          sx={{ display: 'flex', alignItems: 'center', gap: 1, pb: 1 }}
        >
          <WarningAmberIcon sx={{ color: 'warning.main' }} />
          {t('common.resetConfirmTitle')}
        </DialogTitle>

        <Divider />

        <DialogContent sx={{ pt: 2.5 }}>
          <Typography variant="body2" color="text.secondary">
            {t('common.resetConfirmMessage')}
          </Typography>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button
            onClick={() => setResetDialogOpen(false)}
            variant="outlined"
            color="inherit"
            fullWidth
          >
            {t('common.resetCancel')}
          </Button>
          <Button
            onClick={handleResetConfirm}
            variant="contained"
            color="error"
            fullWidth
            startIcon={<RestartAltIcon />}
          >
            {t('common.resetConfirm')}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Save snackbar */}
      <Snackbar
        open={snackOpen}
        autoHideDuration={2500}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setSnackOpen(false)} variant="filled">
          {t('common.saveProgress')}
        </Alert>
      </Snackbar>
    </Container>
  );
}
