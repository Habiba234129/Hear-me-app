import { FLASH_COLORS, VIBRATION_PATTERNS } from '../data';
import type { AlertProfileErrors, AlertProfileForm } from '../types';

export const LABEL_MAX = 30;
export const THRESHOLD_MIN = 20;
export const THRESHOLD_MAX = 95;

export function validateLabel(label: string, otherLabels: string[]): string | null {
  const trimmed = label.trim();
  if (trimmed.length === 0) return 'Enter a label for the profile.';
  if (trimmed.length > LABEL_MAX) return `Use ${LABEL_MAX} characters or fewer.`;
  const sameLabel = otherLabels.find((other) => other.trim().toLowerCase() === trimmed.toLowerCase());
  if (sameLabel !== undefined) {
    return 'A profile with this label already exists.';
  }
  return null;
}

export function validateThreshold(value: string): string | null {
  const trimmed = value.trim();
  if (trimmed.length === 0) return 'Enter a threshold.';
  const notDigits = trimmed.split('').filter((char) => char < '0' || char > '9');
  if (notDigits.length > 0) return 'Use a whole number, for example 60.';
  const threshold = Number(trimmed);
  if (threshold < THRESHOLD_MIN || threshold > THRESHOLD_MAX) {
    return `Use a number from ${THRESHOLD_MIN} to ${THRESHOLD_MAX}.`;
  }
  return null;
}

export function validateAlertProfile(form: AlertProfileForm, otherLabels: string[]): AlertProfileErrors {
  const errors: AlertProfileErrors = {};
  const label = validateLabel(form.label, otherLabels);
  if (label) errors.label = label;
  const threshold = validateThreshold(form.threshold);
  if (threshold) errors.threshold = threshold;
  if (!FLASH_COLORS.find((option) => option.value === form.color)) errors.color = 'Choose a flash colour.';
  if (!VIBRATION_PATTERNS.find((option) => option.value === form.vibration)) {
    errors.vibration = 'Choose a vibration pattern.';
  }
  return errors;
}

export function hasErrors(errors: AlertProfileErrors): boolean {
  return (
    errors.label !== undefined ||
    errors.color !== undefined ||
    errors.vibration !== undefined ||
    errors.threshold !== undefined
  );
}
