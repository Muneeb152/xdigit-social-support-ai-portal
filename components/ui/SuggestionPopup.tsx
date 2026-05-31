'use client';

import { useEffect, useRef, useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CheckIcon from '@mui/icons-material/Check';
import EditIcon from '@mui/icons-material/Edit';
import CloseIcon from '@mui/icons-material/Close';
import Box from '@mui/material/Box';
import { useTranslation } from 'react-i18next';

interface Props {
  open: boolean;
  suggestion: string;
  onAccept: (text: string) => void;
  onDiscard: () => void;
}

export default function SuggestionPopup({ open, suggestion, onAccept, onDiscard }: Props) {
  const { t } = useTranslation();
  const [editMode, setEditMode] = useState(false);
  const [editText, setEditText] = useState(suggestion);
  const acceptBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setEditText(suggestion);
    setEditMode(false);
  }, [suggestion]);

  useEffect(() => {
    if (open) {
      setTimeout(() => acceptBtnRef.current?.focus(), 100);
    }
  }, [open]);

  function handleAccept() {
    onAccept(editMode ? editText : suggestion);
  }

  function handleEdit() {
    if (editMode) {
      onAccept(editText);
    } else {
      setEditMode(true);
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onDiscard}
      maxWidth="sm"
      fullWidth
      aria-labelledby="suggestion-dialog-title"
      aria-describedby="suggestion-dialog-description"
    >
      <DialogTitle id="suggestion-dialog-title" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <AutoAwesomeIcon color="primary" fontSize="small" />
        {t('ai.suggestionTitle')}
      </DialogTitle>

      <DialogContent dividers>
        <Typography
          variant="body2"
          color="text.secondary"
          id="suggestion-dialog-description"
          sx={{ mb: 2 }}
        >
          {t('ai.suggestionSubtitle')}
        </Typography>

        {editMode ? (
          <TextField
            multiline
            minRows={5}
            fullWidth
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            label={t('ai.editLabel')}
            autoFocus
            slotProps={{ htmlInput: { 'aria-label': t('ai.editLabel') } }}
          />
        ) : (
          <Box
            sx={{
              p: 2,
              bgcolor: 'grey.50',
              borderRadius: 1,
              border: '1px solid',
              borderColor: 'grey.200',
              whiteSpace: 'pre-wrap',
            }}
          >
            <Typography variant="body1">{suggestion}</Typography>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
        <Button
          onClick={onDiscard}
          color="inherit"
          startIcon={<CloseIcon />}
          aria-label={t('ai.discard')}
        >
          {t('ai.discard')}
        </Button>
        <Button
          onClick={handleEdit}
          variant="outlined"
          startIcon={<EditIcon />}
          aria-label={editMode ? t('ai.accept') : t('ai.edit')}
        >
          {editMode ? t('ai.accept') : t('ai.edit')}
        </Button>
        {!editMode && (
          <Button
            ref={acceptBtnRef}
            onClick={handleAccept}
            variant="contained"
            startIcon={<CheckIcon />}
            aria-label={t('ai.accept')}
          >
            {t('ai.accept')}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
