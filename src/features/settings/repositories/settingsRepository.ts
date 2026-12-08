import AsyncStorage from '@react-native-async-storage/async-storage';

import { DEFAULT_SETTINGS } from '../data';
import type { AppSettings } from '../types';

const KEY_PREFIX = 'hearme.settings.';

const SETTING_KEYS: (keyof AppSettings)[] = ['textSize', 'highContrast', 'targetLanguage', 'vibrationOn', 'flashOn'];

function readValue<K extends keyof AppSettings>(key: K, raw: string | null): AppSettings[K] {
  if (raw === null) return DEFAULT_SETTINGS[key];
  try {
    const parsed = JSON.parse(raw);
    return typeof parsed === typeof DEFAULT_SETTINGS[key] ? parsed : DEFAULT_SETTINGS[key];
  } catch {
    return DEFAULT_SETTINGS[key];
  }
}

export async function loadSettings(): Promise<AppSettings> {
  let settings: AppSettings = { ...DEFAULT_SETTINGS };
  for (const key of SETTING_KEYS) {
    const raw = await AsyncStorage.getItem(KEY_PREFIX + key);
    settings = { ...settings, [key]: readValue(key, raw) };
  }
  return settings;
}

export async function saveSetting<K extends keyof AppSettings>(key: K, value: AppSettings[K]): Promise<void> {
  await AsyncStorage.setItem(KEY_PREFIX + key, JSON.stringify(value));
}
