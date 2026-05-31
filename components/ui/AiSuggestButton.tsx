'use client';

import { useState } from 'react';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import Box from '@mui/material/Box';
import { useTranslation } from 'react-i18next';
import { getAiSuggestion } from '@/lib/openai';
import SuggestionPopup from './SuggestionPopup';

interface Props {
  field: string;
  currentValue: string;
  onAccept: (text: string) => void;
}

export default function AiSuggestButton({ field, currentValue, onAccept }: Props) {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestion, setSuggestion] = useState('');
  const [popupOpen, setPopupOpen] = useState(false);

  async function handleClick() {
    setLoading(true);
    setError(null);
    try {
      const res = await getAiSuggestion(field, currentValue);
      setSuggestion(res.suggestion);
      setPopupOpen(true);
    } catch (err: unknown) {
      const isAxiosErr = err && typeof err === 'object' && 'response' in err;
      if (isAxiosErr) {
        const axiosErr = err as { response?: { data?: { error?: string } }; code?: string };
        if (axiosErr.code === 'ECONNABORTED' || axiosErr.response?.data?.error === 'timeout') {
          setError(t('ai.timeout'));
        } else {
          setError(t('ai.error'));
        }
      } else {
        setError(t('ai.error'));
      }
    } finally {
      setLoading(false);
    }
  }

  function handleAccept(text: string) {
    onAccept(text);
    setPopupOpen(false);
    setSuggestion('');
  }

  function handleDiscard() {
    setPopupOpen(false);
    setSuggestion('');
  }

  return (
    <Box>
      <Button
        variant="outlined"
        size="small"
        onClick={handleClick}
        disabled={loading}
        startIcon={
          loading ? (
            <CircularProgress size={14} color="inherit" />
          ) : (
            <AutoAwesomeIcon fontSize="small" />
          )
        }
        aria-label={loading ? t('ai.generating') : t('step3.helpMeWrite')}
        aria-busy={loading}
        sx={{ mt: 1 }}
      >
        {loading ? t('ai.generating') : t('step3.helpMeWrite')}
      </Button>

      {error && (
        <Typography
          variant="caption"
          color="error"
          sx={{ display: 'block', mt: 0.5 }}
          role="alert"
          aria-live="polite"
        >
          {error}
        </Typography>
      )}

      <SuggestionPopup
        open={popupOpen}
        suggestion={suggestion}
        onAccept={handleAccept}
        onDiscard={handleDiscard}
      />
    </Box>
  );
}
