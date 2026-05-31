'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SendIcon from '@mui/icons-material/Send';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@mui/material/styles';

interface Props {
  isFirst?: boolean;
  isLast?: boolean;
  onPrev?: () => void;
  loading?: boolean;
}

export default function StepNav({ isFirst = false, isLast = false, onPrev, loading = false }: Props) {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const isRtl = theme.direction === 'rtl';

  const BackIcon = isRtl ? ArrowForwardIcon : ArrowBackIcon;
  const NextIcon = isRtl ? ArrowBackIcon : ArrowForwardIcon;

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        mt: 4,
        pt: 3,
        borderTop: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Button
        type="button"
        variant="outlined"
        color="inherit"
        onClick={onPrev}
        disabled={isFirst}
        startIcon={<BackIcon />}
        aria-label={t('common.previous')}
      >
        {t('common.previous')}
      </Button>

      <Button
        type="submit"
        variant="contained"
        disabled={loading}
        endIcon={
          loading ? (
            <CircularProgress size={16} color="inherit" />
          ) : isLast ? (
            <SendIcon />
          ) : (
            <NextIcon />
          )
        }
        aria-label={isLast ? t('common.submit') : t('common.next')}
        aria-busy={loading}
      >
        {isLast ? t('common.submit') : t('common.next')}
      </Button>
    </Box>
  );
}
