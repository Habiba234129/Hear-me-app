import { useEffect, useState } from 'react';

import { LANGUAGES } from '@/features/translation/languages';

import { DEFAULT_SETTINGS } from '../data';
import { loadSettings, saveSetting } from '../repositories/settingsRepository';
import type { AppSettings } from '../types';

export function useSettingsViewModel() {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    loadSettings()
      .then((saved) => {
        if (active) setSettings(saved);
      })
      .catch(() => {
        if (active) setMessage('Could not load your settings. Default settings are shown.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function update<K extends keyof AppSettings>(key: K, value: AppSettings[K]) {
    const previous = settings[key];
    setSettings((current) => ({ ...current, [key]: value }));
    try {
      await saveSetting(key, value);
      setMessage(null);
    } catch {
      setSettings((current) => ({ ...current, [key]: previous }));
      setMessage('Could not save this setting. Try again.');
    }
  }

  const languages = LANGUAGES.filter((language) => language.code !== 'en');
  const targetLanguageName = LANGUAGES.find((language) => language.code === settings.targetLanguage)?.name ?? 'Arabic';

  return {
    settings,
    loading,
    message,
    languages,
    targetLanguageName,
    setTextSize: (value: string) => update('textSize', value),
    toggleHighContrast: () => update('highContrast', !settings.highContrast),
    setTargetLanguage: (code: string) => update('targetLanguage', code),
    toggleVibration: () => update('vibrationOn', !settings.vibrationOn),
    toggleFlash: () => update('flashOn', !settings.flashOn),
  };
}
