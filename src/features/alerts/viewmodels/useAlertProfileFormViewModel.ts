import { useEffect, useState } from 'react';

import { VIBRATION_PATTERNS, vibrationValue } from '../data';
import {
  LABEL_MAX,
  THRESHOLD_MAX,
  THRESHOLD_MIN,
  hasErrors,
  validateAlertProfile,
} from '../logic/validateAlertProfile';
import {
  addAlertProfile,
  getAlertProfileById,
  getAllAlertProfiles,
  updateAlertProfile,
} from '../repositories/alertProfileRepository';
import type { AlertProfileErrors, AlertProfileForm, SoundPattern } from '../types';

const EMPTY_FORM: AlertProfileForm = {
  label: '',
  color: 'accent',
  vibration: 'two',
  soundPattern: 'spike',
  threshold: '60',
};

export function useAlertProfileFormViewModel(profileId?: number) {
  const isEditing = profileId !== undefined;
  const [form, setForm] = useState<AlertProfileForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<AlertProfileErrors>({});
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(isEditing);
  const [unavailable, setUnavailable] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profileId === undefined) return;
    let cancelled = false;

    async function loadExisting(id: number) {
      try {
        const found = await getAlertProfileById(id);
        if (cancelled) return;
        if (!found) {
          setUnavailable(true);
          return;
        }
        setForm({
          label: found.label,
          color: found.color,
          vibration: vibrationValue(found.vibrationPattern),
          soundPattern: found.soundPattern,
          threshold: String(found.threshold),
        });
      } catch {
        if (!cancelled) setMessage('Could not load this profile. Go back and try again.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadExisting(profileId);
    return () => {
      cancelled = true;
    };
  }, [profileId]);

  function change<K extends keyof AlertProfileForm>(key: K, value: AlertProfileForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function adjustThreshold(step: number) {
    const current = Number(form.threshold);
    const base = Number.isFinite(current) ? current : 60;
    const next = Math.min(THRESHOLD_MAX, Math.max(THRESHOLD_MIN, Math.round(base + step)));
    change('threshold', String(next));
  }

  async function save(): Promise<boolean> {
    if (saving) return false;
    setSaving(true);
    try {
      const all = await getAllAlertProfiles();
      const otherLabels = all.filter((profile) => profile.id !== profileId).map((profile) => profile.label);
      const found = validateAlertProfile(form, otherLabels);
      if (hasErrors(found)) {
        setErrors(found);
        return false;
      }
      const input = {
        label: form.label,
        color: form.color,
        vibrationPattern: VIBRATION_PATTERNS.find((option) => option.value === form.vibration)?.pattern ?? [],
        soundPattern: form.soundPattern,
        threshold: Number(form.threshold),
      };
      if (profileId === undefined) {
        await addAlertProfile(input);
      } else {
        await updateAlertProfile(profileId, input);
      }
      return true;
    } catch {
      setMessage('Could not save the profile. Try again.');
      return false;
    } finally {
      setSaving(false);
    }
  }

  return {
    isEditing,
    form,
    errors,
    message,
    loading,
    unavailable,
    saving,
    labelMax: LABEL_MAX,
    thresholdMin: THRESHOLD_MIN,
    thresholdMax: THRESHOLD_MAX,
    changeLabel: (value: string) => change('label', value),
    changeColor: (value: string) => change('color', value),
    changeVibration: (value: string) => change('vibration', value),
    changeSoundPattern: (value: string) => change('soundPattern', value as SoundPattern),
    changeThreshold: (value: string) => change('threshold', value),
    adjustThreshold,
    save,
  };
}
