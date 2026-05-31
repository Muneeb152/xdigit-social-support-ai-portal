import { PartialFormData } from '@/types/form';

const DRAFT_KEY = 'xdigit_draft';
const STEP_KEY = 'xdigit_step';

export function saveDraft(data: PartialFormData): void {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
  } catch {
    // Storage unavailable — ignore silently
  }
}

export function loadDraft(): PartialFormData | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? (JSON.parse(raw) as PartialFormData) : null;
  } catch {
    return null;
  }
}

export function clearDraft(): void {
  try {
    localStorage.removeItem(DRAFT_KEY);
    localStorage.removeItem(STEP_KEY);
  } catch {
    // ignore
  }
}

export function saveStep(step: number): void {
  try {
    localStorage.setItem(STEP_KEY, String(step));
  } catch {
    // ignore
  }
}

export function loadStep(): number {
  try {
    const raw = localStorage.getItem(STEP_KEY);
    const parsed = raw ? parseInt(raw, 10) : 0;
    return isNaN(parsed) ? 0 : parsed;
  } catch {
    return 0;
  }
}
